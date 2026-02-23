import { Ionicons } from "@expo/vector-icons"
import { ScrollView, StyleSheet, Text, View } from "react-native"

export default function AboutScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <Ionicons name="cube" size={60} color="#007AFF" />
        </View>
        <Text style={styles.title}>About StockBox</Text>
        <Text style={styles.subtitle}>Smart Inventory Management System</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionMission}>Our Mission</Text>
          <Text style={styles.sectionContent}>
            Help small businesses keep track of their stock easily. StockBox gives you simple tools, clear information,
            and smart alerts so you always know what you have on hand.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>What You Can Do</Text>
          <View style={styles.featureList}>
            <View style={styles.featureItem}>
              <Ionicons name="analytics" size={20} color="#007AFF" />
              <Text style={styles.featureText}>See your stock levels update instantly as you work</Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="trending-up" size={20} color="#34C759" />
              <Text style={styles.featureText}>View simple charts of sales and how much you’re earning</Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="warning" size={20} color="#FF9500" />
              <Text style={styles.featureText}>Get alerts when items are running low so you can restock</Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="bar-chart" size={20} color="#AF52DE" />
              <Text style={styles.featureText}>Check your reports all in one place</Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="swap-horizontal" size={20} color="#FF3B30" />
              <Text style={styles.featureText}>Quickly add or remove items from your inventory</Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="cash" size={20} color="#34C759" />
              <Text style={styles.featureText}>Record sales directly in the app as they happen</Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="filter" size={20} color="#8E8E93" />
              <Text style={styles.featureText}>Filter information by day, week, or month</Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="pie-chart" size={20} color="#FF9500" />
              <Text style={styles.featureText}>See how different product groups are doing</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Insights & Reports</Text>
          <View style={styles.featureList}>
            <View style={styles.featureItem}>
              <Ionicons name="stats-chart" size={20} color="#007AFF" />
              <Text style={styles.featureText}>Know how much money you make on each item</Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="calendar" size={20} color="#34C759" />
              <Text style={styles.featureText}>Compare performance over different time periods</Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="archive" size={20} color="#8E8E93" />
              <Text style={styles.featureText}>Track when items were added or removed</Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="receipt" size={20} color="#AF52DE" />
              <Text style={styles.featureText}>View details of every stock change</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Easy to Use</Text>
          <View style={styles.featureList}>
            <View style={styles.featureItem}>
              <Ionicons name="phone-portrait" size={20} color="#007AFF" />
              <Text style={styles.featureText}>Works smoothly on your phone</Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="eye" size={20} color="#34C759" />
              <Text style={styles.featureText}>Understand icons and colors at a glance</Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="search" size={20} color="#8E8E93" />
              <Text style={styles.featureText}>Find products quickly with search</Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="share" size={20} color="#FF9500" />
              <Text style={styles.featureText}>Save and send reports with a tap</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>How It Works</Text>
          <View style={styles.techSpecs}>
            <View style={styles.specItem}>
              <Text style={styles.specLabel}>Runs on:</Text>
              <Text style={styles.specValue}>Your phone or tablet</Text>
            </View>
            <View style={styles.specItem}>
              <Text style={styles.specLabel}>Data stored:</Text>
              <Text style={styles.specValue}>
                Saved directly on your device,
                {'\n'}no cloud needed
              </Text>
            </View>
            <View style={styles.specItem}>
              <Text style={styles.specLabel}>Offline:</Text>
              <Text style={styles.specValue}>Works even without internet</Text>
            </View>
            <View style={styles.specItem}>
              <Text style={styles.specLabel}>Version:</Text>
              <Text style={styles.specValue}>1.0.0 (Beta)</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Why Choose StockBox?</Text>
          <View style={styles.benefitsList}>
            <View style={styles.benefitItem}>
              <View style={styles.benefitIcon}>
                <Ionicons name="flash" size={16} color="#FFFFFF" />
              </View>
              <Text style={styles.benefitText}>Lightning-fast performance with offline capability</Text>
            </View>
            <View style={styles.benefitItem}>
              <View style={styles.benefitIcon}>
                <Ionicons name="shield-checkmark" size={16} color="#FFFFFF" />
              </View>
              <Text style={styles.benefitText}>Secure local data storage with no cloud dependency</Text>
            </View>
            <View style={styles.benefitItem}>
              <View style={styles.benefitIcon}>
                <Ionicons name="rocket" size={16} color="#FFFFFF" />
              </View>
              <Text style={styles.benefitText}>Easy setup with no complex configuration required</Text>
            </View>
            <View style={styles.benefitItem}>
              <View style={styles.benefitIcon}>
                <Ionicons name="trending-up" size={16} color="#FFFFFF" />
              </View>
              <Text style={styles.benefitText}>Proven to increase inventory efficiency by 40%</Text>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  header: {
    alignItems: "center",
    paddingTop: 60,
    paddingBottom: 40,
    paddingHorizontal: 24,
    backgroundColor: "#F8F9FA",
  },
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#E3F2FD",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
    shadowColor: "#007AFF",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#1C1C1E",
    textAlign: "center",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#8E8E93",
    textAlign: "center",
    fontWeight: "500",
  },
  content: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  section: {
    marginBottom: 32,
  },
  sectionMission: {
       fontSize: 20,
    fontWeight: "600",
    color: "#1C1C1E",
    marginTop: 15,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#1C1C1E",
    marginTop: 15,
    marginBottom: 16,
  },
  sectionContent: {
    fontSize: 16,
    color: "#8E8E93",
    lineHeight: 24,
  },
  featureList: {
    gap: 16,
  },
  featureItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 4,
  },
  featureText: {
    fontSize: 16,
    color: "#1C1C1E",
    flex: 1,
    lineHeight: 22,
  },
  techSpecs: {
    backgroundColor: "#F2F2F7",
    borderRadius: 12,
    padding: 16,
  },
  specItem: {
    flexDirection: "column",
    alignItems: "flex-start",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E5EA",
  },
  specLabel: {
    fontSize: 16,
    fontWeight: "500",
    color: "#8E8E93",
    marginBottom: 2,
  },
  specValue: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1C1C1E",
    flexWrap: "wrap",
  },
  benefitsList: {
    gap: 12,
  },
  benefitItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#F2F2F7",
    borderRadius: 12,
    padding: 16,
  },
  benefitIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#007AFF",
    alignItems: "center",
    justifyContent: "center",
  },
  benefitText: {
    fontSize: 15,
    color: "#1C1C1E",
    flex: 1,
    lineHeight: 20,
    fontWeight: "500",
  },
})
