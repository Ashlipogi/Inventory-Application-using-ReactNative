import { useTheme } from "@/hooks/useTheme"
import { Ionicons } from "@expo/vector-icons"
import { router, usePathname } from "expo-router"
import React from "react"
import { StyleSheet, Text, TouchableOpacity, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"

// menu items are generated inside the component so theme colors can be applied

export default function QuickActionsFooter() {
  const { theme } = useTheme()
  const pathname = usePathname()
  const insets = useSafeAreaInsets()

  // generate menu items with current theme colors
  type QuickRoute = "/inventory" | "/reports" | "/settings" | "/profile"
  interface QuickItem {
    id: string
    title: string
    icon: string
    color: string
    route: QuickRoute
  }

  const menuItems: QuickItem[] = [
    {
      id: "inventory",
      title: "Inventory",
      icon: "cube-outline",
      color: theme.primary,
      route: "/inventory",
    },
    {
      id: "reports",
      title: "Reports",
      icon: "bar-chart-outline",
      color: theme.success,
      route: "/reports",
    },
    {
      id: "settings",
      title: "Settings",
      icon: "settings-outline",
      color: theme.textSecondary,
      route: "/settings",
    },
    {
      id: "profile",
      title: "Profile",
      icon: "person-outline",
      color: theme.accent,
      route: "/profile",
    },
  ]

  return (
    <View
      style={[
        styles.quickActionsFooter,
        { backgroundColor: theme.surface, paddingBottom: insets.bottom + 8 },
      ]}
    >
      <View style={styles.footerSideLeft}>
        {menuItems.slice(0, 2).map((item) => {
          const isActive = pathname?.includes(item.id)
          return (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.quickActionButton,
                { backgroundColor: isActive ? `${theme.primary}08` : "transparent" },
              ]}
              onPress={() => router.push(item.route)}
            >
              <View
                style={[styles.quickActionIcon, { backgroundColor: item.color + "10" }]}
              >
                <Ionicons
                  name={item.icon as any}
                  size={20}
                  color={isActive ? theme.primary : item.color}
                />
              </View>
              <Text
                numberOfLines={1}
                ellipsizeMode="tail"
                style={[
                  styles.quickActionLabel,
                  { color: isActive ? theme.primary : theme.text },
                ]}
              >
                {item.title}
              </Text>
            </TouchableOpacity>
          )
        })}
      </View>

      <View style={styles.centerQuickActionWrapper} pointerEvents="box-none">
        <TouchableOpacity
          style={[styles.centerQuickAction, { backgroundColor: theme.primary }]}
          onPress={() => router.push("/dashboard")}
        >
          <Ionicons name="home-outline" size={28} color={theme.surface} />
        </TouchableOpacity>
      </View>

      <View style={styles.footerSideRight}>
        {menuItems.slice(2).map((item) => {
          const isActive = pathname?.includes(item.id)
          return (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.quickActionButton,
                { backgroundColor: isActive ? `${theme.primary}08` : "transparent" },
              ]}
              onPress={() => router.push(item.route)}
            >
              <View
                style={[styles.quickActionIcon, { backgroundColor: item.color + "10" }]}
              >
                <Ionicons
                  name={item.icon as any}
                  size={20}
                  color={isActive ? theme.primary : item.color}
                />
              </View>
              <Text
                numberOfLines={1}
                ellipsizeMode="tail"
                style={[
                  styles.quickActionLabel,
                  { color: isActive ? theme.primary : theme.text },
                ]}
              >
                {item.title}
              </Text>
            </TouchableOpacity>
          )
        })}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  quickActionsFooter: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    height: 100,
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    backgroundColor: "#FFFFFF",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -10 },
    shadowOpacity: 0.6,
    shadowRadius: 12,
    elevation: 10,
    borderTopWidth: 1,
    borderTopColor: '#ddd',
    zIndex: 20,
  },
  quickActionButton: {
    flex: 0,
    minWidth: 64,
    marginHorizontal: 6,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 4,
    paddingHorizontal: 6,
    borderRadius: 12,
    flexDirection: "column",
  },
  quickActionIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  quickActionLabel: {
    marginTop: 6,
    fontSize: 12,
    fontWeight: "600",
    textAlign: "center",
  },
  centerQuickActionWrapper: {
    position: "absolute",
    left: 0,
    right: 0,
    alignItems: "center",
    justifyContent: "center",
    bottom: 50,
    zIndex: 50,
  },
  centerQuickAction: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 3,
    borderColor: "#FFFFFF",
    marginTop: -28,
    zIndex: 60,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 6,
  },
  footerSideLeft: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    paddingLeft: 0,
    paddingRight: 84,
  },
  footerSideRight: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    paddingRight: 0,
    paddingLeft: 84,
  },
});