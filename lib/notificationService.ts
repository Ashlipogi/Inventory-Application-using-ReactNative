import BackupService from '@/lib/backupService';
import DatabaseService from '@/lib/database';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as BackgroundFetch from 'expo-background-fetch';
import * as Notifications from 'expo-notifications';
import * as TaskManager from 'expo-task-manager';
import { Platform } from 'react-native';

export interface NotificationData {
  id: string;
  type: 'low_stock' | 'daily_report' | 'sales';
  title: string;
  body: string;
  data?: any;
  timestamp: string;
  read: boolean;
}

export interface NotificationSettings {
  lowStockAlerts: boolean;
  dailyReports: boolean;
  salesNotifications: boolean;
  checkInterval: number; // minutes
  dailyReportTime: string; // HH:MM format
}

const BACKGROUND_NOTIFICATION_TASK = 'background-notification-check';

// Configure how notifications are handled when the app is in the foreground
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

// Define background task for notifications
TaskManager.defineTask(BACKGROUND_NOTIFICATION_TASK, async () => {
  try {
    console.log('🔄 Running background notification check...');
    const notificationService = NotificationService.getInstance();
    await notificationService.performBackgroundCheck();
    return BackgroundFetch.BackgroundFetchResult.NewData;
  } catch (error) {
    console.error('Background notification check failed:', error);
    return BackgroundFetch.BackgroundFetchResult.Failed;
  }
});

class NotificationService {
  private static instance: NotificationService;
  private notifications: NotificationData[] = [];
  private listeners: ((notifications: NotificationData[]) => void)[] = [];
  private isInitialized = false;
  private hasNotificationPermissions = false;
  private backgroundCheckInterval: ReturnType<typeof setInterval> | null = null;

  private constructor() {}

  static getInstance(): NotificationService {
    if (!NotificationService.instance) {
      NotificationService.instance = new NotificationService();
    }
    return NotificationService.instance;
  }

  async initialize(): Promise<void> {
    if (this.isInitialized) return;

    try {
      console.log('🔔 Initializing notification service...');
      
      // Initialize database first
      await DatabaseService.initializeDatabase();
      
      // Request permissions for local notifications
      await this.requestPermissions();
      
      // Load stored notifications
      await this.loadStoredNotifications();
      
      // Set up notification listeners
      this.setupNotificationListeners();
      
      // Set up background tasks
      await this.setupBackgroundTasks();
      
      // Start periodic checks
      await this.startPeriodicChecks();
      
      // Set as initialized
      this.isInitialized = true;
      
      console.log('✅ Notification service initialized successfully');
      
      // Perform initial check
      setTimeout(() => this.performBackgroundCheck(), 2000);
    } catch (error) {
      console.warn('⚠️ Notification initialization failed:', error);
    }
  }

  // Request notification permissions for local notifications
  async requestPermissions(): Promise<boolean> {
    try {
      if (Platform.OS === 'android') {
        await Notifications.setNotificationChannelAsync('default', {
          name: 'StockBox Notifications',
          importance: Notifications.AndroidImportance.MAX,
          vibrationPattern: [0, 250, 250, 250],
          lightColor: '#FF231F7C',
        });

        await Notifications.setNotificationChannelAsync('low_stock', {
          name: 'Low Stock Alerts',
          importance: Notifications.AndroidImportance.HIGH,
          vibrationPattern: [0, 250, 250, 250],
          lightColor: '#FF6B35',
        });

        await Notifications.setNotificationChannelAsync('daily_report', {
          name: 'Daily Reports',
          importance: Notifications.AndroidImportance.DEFAULT,
        });
      }

      const { status: existingStatus } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;
      
      if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }
      
      if (finalStatus !== 'granted') {
        console.warn('Notification permissions not granted');
        this.hasNotificationPermissions = false;
        return false;
      }
      
      this.hasNotificationPermissions = true;
      console.log('✅ Local notification permissions granted');
      return true;
    } catch (error) {
      console.warn('Failed to request notification permissions:', error);
      this.hasNotificationPermissions = false;
      return false;
    }
  }

  // Set up background tasks for notifications
  private async setupBackgroundTasks() {
    try {
      // Register background fetch task
      if (Platform.OS !== 'web') {
        await BackgroundFetch.registerTaskAsync(BACKGROUND_NOTIFICATION_TASK, {
          minimumInterval: 15 * 60, // 15 minutes
          stopOnTerminate: false,
          startOnBoot: true,
        });
        console.log('✅ Background task registered');
      }
    } catch (error) {
      console.warn('Failed to setup background tasks:', error);
    }
  }

  // Start periodic notification checks
  private async startPeriodicChecks() {
    const settings = await this.getNotificationSettings();
    const intervalMs = settings.checkInterval * 60 * 1000; // Convert minutes to ms
    
    if (this.backgroundCheckInterval) {
      clearInterval(this.backgroundCheckInterval);
    }
    
    this.backgroundCheckInterval = setInterval(() => {
      this.performBackgroundCheck();
    }, intervalMs);
    
    console.log(`⏰ Started periodic checks every ${settings.checkInterval} minutes`);
  }

  // Perform background notification checks
  async performBackgroundCheck(): Promise<void> {
    try {
      console.log('🔄 Performing notification background check...');
      
      const settings = await this.getNotificationSettings();
      
      // Check low stock alerts
      if (settings.lowStockAlerts) {
        await this.checkLowStockAlerts();
      }
      
      // Check if it's time for daily report
      if (settings.dailyReports) {
        await this.checkDailyReport();
      }
      
      console.log('✅ Background check completed');
    } catch (error) {
      console.error('Background check failed:', error);
    }
  }

  // Set up notification event listeners
  private setupNotificationListeners() {
    // Handle notification received while app is in foreground
    Notifications.addNotificationReceivedListener(notification => {
      console.log('🔔 Notification received in foreground:', notification);
    });

    // Handle notification tapped/clicked
    Notifications.addNotificationResponseReceivedListener(response => {
      console.log('🔔 Notification tapped:', response);
      
      // Handle different notification types
      const notificationData = response.notification.request.content.data;
      if (notificationData?.type) {
        this.handleNotificationTap(notificationData);
      }
    });
  }

  // Handle notification tap actions
  private handleNotificationTap(data: any) {
    console.log('📱 Handling notification tap:', data.type);
    // Could implement navigation logic here
  }

  // Add notification listener
  addListener(callback: (notifications: NotificationData[]) => void) {
    this.listeners.push(callback);
    callback(this.notifications);
  }

  // Remove notification listener
  removeListener(callback: (notifications: NotificationData[]) => void) {
    this.listeners = this.listeners.filter(listener => listener !== callback);
  }

  // Notify all listeners
  private notifyListeners() {
    this.listeners.forEach(callback => callback(this.notifications));
  }

  // Get current notifications
  getNotifications(): NotificationData[] {
    return [...this.notifications];
  }

  // Get unread notifications
  getUnreadNotifications(): NotificationData[] {
    return this.notifications.filter(notification => !notification.read);
  }

  // Mark notification as read
  async markAsRead(notificationId: string) {
    const notification = this.notifications.find(n => n.id === notificationId);
    if (notification) {
      notification.read = true;
      await this.saveNotifications();
      this.notifyListeners();
    }
  }

  // Mark all notifications as read
  async markAllAsRead() {
    this.notifications.forEach(notification => {
      notification.read = true;
    });
    await this.saveNotifications();
    this.notifyListeners();
  }

  // Clear all notifications
  async clearAllNotifications() {
    this.notifications = [];
    await this.saveNotifications();
    this.notifyListeners();
    
    // Clear system notifications
    await Notifications.dismissAllNotificationsAsync();
  }

  // Remove specific notification
  async removeNotification(notificationId: string) {
    this.notifications = this.notifications.filter(n => n.id !== notificationId);
    await this.saveNotifications();
    this.notifyListeners();
  }

  // Add internal notification
  private async addNotification(notification: Omit<NotificationData, 'id' | 'timestamp' | 'read'>) {
    const newNotification: NotificationData = {
      ...notification,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString(),
      read: false,
    };

    this.notifications.unshift(newNotification);
    
    // Keep only last 50 notifications
    if (this.notifications.length > 50) {
      this.notifications = this.notifications.slice(0, 50);
    }

    await this.saveNotifications();
    this.notifyListeners();

    console.log(`🔔 Added notification: ${notification.title}`);
    return newNotification;
  }

  // Send local mobile notification
  private async sendLocalNotification(title: string, body: string, data?: any, channelId?: string) {
    if (!this.hasNotificationPermissions) {
      console.warn('No notification permissions, skipping local notification');
      return;
    }

    try {
      // Schedule local notification that appears in notification tray
      await Notifications.scheduleNotificationAsync({
        content: {
          title,
          body,
          data: data || {},
          sound: 'default',
          priority: Notifications.AndroidNotificationPriority.HIGH,
          vibrate: [0, 250, 250, 250],
          categoryIdentifier: channelId || 'default',
        },
        trigger: null, // Show immediately
      });

      console.log(`📱 Local notification sent: ${title}`);
    } catch (error) {
      console.warn('Failed to send local notification:', error);
    }
  }

  // Check for low stock alerts - now independent
  async checkLowStockAlerts(): Promise<void> {
    const settings = await this.getNotificationSettings();
    if (!settings.lowStockAlerts) return;

    try {
      const lowStockItems = await DatabaseService.getLowStockItems();

      if (lowStockItems.length > 0) {
        // Check if we've already sent a low stock alert recently
        const lastAlert = await AsyncStorage.getItem('last_low_stock_alert');
        const now = new Date();
        const hoursSinceLastAlert = lastAlert 
          ? (now.getTime() - new Date(lastAlert).getTime()) / (1000 * 60 * 60)
          : 24;

        // Only send alert if it's been more than 2 hours since last alert
        if (hoursSinceLastAlert >= 2) {
          const title = 'Low Stock Alert! ⚠️';
          const body = lowStockItems.length === 1 
            ? `${lowStockItems[0].name} is running low (${lowStockItems[0].quantity} left)`
            : `${lowStockItems.length} items are running low in stock`;

          // Add to internal notifications
          await this.addNotification({
            type: 'low_stock',
            title,
            body,
            data: { items: lowStockItems },
          });

          // Send mobile notification
          await this.sendLocalNotification(title, body, { 
            type: 'low_stock', 
            items: lowStockItems 
          }, 'low_stock');

          await AsyncStorage.setItem('last_low_stock_alert', now.toISOString());
          
          console.log(`🔔 Low stock alert sent for ${lowStockItems.length} items`);
        }
      }
    } catch (error) {
      console.error('Error checking low stock alerts:', error);
    }
  }

  // Check if it's time for daily report
  async checkDailyReport(): Promise<void> {
    const settings = await this.getNotificationSettings();
    if (!settings.dailyReports) return;

    try {
      const now = new Date();
      const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
      
      // Check if we've already sent today's report
      const lastReportDate = await AsyncStorage.getItem('last_daily_report_date');
      const today = now.toDateString();
      
      // Check if it's the right time and we haven't sent today's report
      const isReportTime = Math.abs(this.timeToMinutes(currentTime) - this.timeToMinutes(settings.dailyReportTime)) <= 5;
      const shouldSendReport = isReportTime && lastReportDate !== today;
      
      if (shouldSendReport) {
        await this.sendDailyReport();
        await AsyncStorage.setItem('last_daily_report_date', today);
        // Attempt to run auto-backup when daily report is sent; BackupService will
        // internally check whether an auto backup is needed based on settings.
        try {
          const backupService = BackupService.getInstance();
          await backupService.performAutoBackup();
        } catch (backupErr) {
          console.warn('Auto-backup failed during daily report:', backupErr);
        }
      }
    } catch (error) {
      console.error('Error checking daily report time:', error);
    }
  }

  // Helper function to convert time string to minutes
  private timeToMinutes(timeString: string): number {
    const [hours, minutes] = timeString.split(':').map(Number);
    return hours * 60 + minutes;
  }

  // Generate and send daily report - now independent
  async sendDailyReport(): Promise<void> {
    try {
      // Get today's data
      const today = new Date();
      const startOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate());
      const endOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 23, 59, 59);

      const salesData = await DatabaseService.getSalesDataByDateRange(startOfDay, endOfDay);
      const allItems = await DatabaseService.getAllInventoryItems();
      const lowStockItems = await DatabaseService.getLowStockItems();

      const title = '📊 Daily Inventory Report';
      const body = `Revenue: ₱${salesData.totalRevenue.toFixed(0)} | Units Sold: ${salesData.totalSold} | Low Stock: ${lowStockItems.length}`;

      // Add to internal notifications
      await this.addNotification({
        type: 'daily_report',
        title,
        body,
        data: { 
          salesData, 
          totalItems: allItems.length, 
          lowStockCount: lowStockItems.length 
        },
      });

      // Send mobile notification
      await this.sendLocalNotification(title, body, { 
        type: 'daily_report', 
        salesData 
      }, 'daily_report');

      console.log('📊 Daily report generated and sent');

    } catch (error) {
      console.error('Error generating daily report:', error);
    }
  }

  // Send sales notification
  async sendSalesNotification(itemName: string, quantity: number, revenue: number): Promise<void> {
    const settings = await this.getNotificationSettings();
    if (!settings.salesNotifications) return;

    const title = '💰 Sale Recorded!';
    const body = `Sold ${quantity}x ${itemName} for ₱${revenue.toFixed(2)}`;

    // Add to internal notifications
    await this.addNotification({
      type: 'sales',
      title,
      body,
      data: { itemName, quantity, revenue },
    });

    // Send mobile notification
    await this.sendLocalNotification(title, body, { 
      type: 'sales', 
      itemName, 
      quantity, 
      revenue 
    });

    console.log(`💰 Sales notification sent: ${quantity}x ${itemName}`);
  }

  // Get notification settings with improved defaults
  private async getNotificationSettings(): Promise<NotificationSettings> {
    try {
      const settingsJson = await AsyncStorage.getItem('app_settings');
      if (settingsJson) {
        const settings = JSON.parse(settingsJson);
        return {
          lowStockAlerts: settings.notifications?.lowStockAlerts ?? true,
          dailyReports: settings.notifications?.dailyReports ?? true,
          salesNotifications: settings.notifications?.salesNotifications ?? true,
          checkInterval: settings.notifications?.checkInterval ?? 30, // 30 minutes
          dailyReportTime: settings.notifications?.dailyReportTime ?? '18:00', // 6 PM
        };
      }
    } catch (error) {
      console.error('Error loading notification settings:', error);
    }

    return {
      lowStockAlerts: true,
      dailyReports: true,
      salesNotifications: true,
      checkInterval: 30, // 30 minutes
      dailyReportTime: '18:00', // 6 PM
    };
  }

  // Update notification settings
  async updateNotificationSettings(newSettings: Partial<NotificationSettings>): Promise<void> {
    try {
      const currentSettings = await this.getNotificationSettings();
      const updatedSettings = { ...currentSettings, ...newSettings };
      
      const appSettings = await AsyncStorage.getItem('app_settings');
      const settings = appSettings ? JSON.parse(appSettings) : {};
      
      settings.notifications = updatedSettings;
      
      await AsyncStorage.setItem('app_settings', JSON.stringify(settings));
      
      // Restart periodic checks with new interval if changed
      if (newSettings.checkInterval) {
        await this.startPeriodicChecks();
      }
      
      console.log('✅ Notification settings updated');
    } catch (error) {
      console.error('Error updating notification settings:', error);
    }
  }

  // Method to manually trigger low stock check
  async triggerLowStockCheck(): Promise<NotificationData[]> {
    await this.checkLowStockAlerts();
    return this.getUnreadNotifications().filter(n => n.type === 'low_stock');
  }

  // Method to manually trigger daily report
  async triggerDailyReport(): Promise<NotificationData | null> {
    await this.sendDailyReport();
    const dailyReports = this.getUnreadNotifications().filter(n => n.type === 'daily_report');
    return dailyReports.length > 0 ? dailyReports[0] : null;
  }

  // Test notification method
  async sendTestNotification(): Promise<void> {
    const title = '🧪 Test Notification';
    const body = 'This is a test notification from your inventory app!';

    // Add to internal notifications
    await this.addNotification({
      type: 'sales', // Use sales type for test
      title,
      body,
      data: { test: true },
    });

    // Send mobile notification
    await this.sendLocalNotification(title, body, { 
      type: 'test',
      timestamp: new Date().toISOString()
    });

    console.log('🧪 Test notification sent');
  }

  // Save notifications to storage
  private async saveNotifications() {
    try {
      await AsyncStorage.setItem('stored_notifications', JSON.stringify(this.notifications));
    } catch (error) {
      console.error('Error saving notifications:', error);
    }
  }

  // Load notifications from storage
  private async loadStoredNotifications() {
    try {
      const stored = await AsyncStorage.getItem('stored_notifications');
      if (stored) {
        this.notifications = JSON.parse(stored);
        this.notifyListeners();
      }
    } catch (error) {
      console.error('Error loading stored notifications:', error);
    }
  }

  // Get service status for debugging
  getServiceStatus() {
    return {
      isInitialized: this.isInitialized,
      hasNotificationPermissions: this.hasNotificationPermissions,
      notificationCount: this.notifications.length,
      unreadCount: this.getUnreadNotifications().length,
      backgroundTaskRunning: !!this.backgroundCheckInterval,
    };
  }

  // Clear notification badge
  async clearBadge() {
    try {
      await Notifications.setBadgeCountAsync(0);
    } catch (error) {
      console.warn('Failed to clear badge:', error);
    }
  }

  // Set notification badge count
  async setBadgeCount(count: number) {
    try {
      await Notifications.setBadgeCountAsync(count);
    } catch (error) {
      console.warn('Failed to set badge count:', error);
    }
  }

  // Cleanup method
  destroy() {
    if (this.backgroundCheckInterval) {
      clearInterval(this.backgroundCheckInterval);
      this.backgroundCheckInterval = null;
    }
    this.listeners = [];
    this.isInitialized = false;
  }
}

export default NotificationService;