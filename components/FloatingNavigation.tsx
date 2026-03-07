"use client"
import { useTheme } from "@/hooks/useTheme"
import { Ionicons } from "@expo/vector-icons"
import { usePathname, useRouter } from "expo-router"
import { useState } from "react"
import { Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"

interface NavigationItem {
  name: string
  icon: string
  route: string
}

const navigationItems: NavigationItem[] = [
  { name: "Dashboard", icon: "home-outline", route: "/dashboard" },
  { name: "Inventory", icon: "cube-outline", route: "/inventory" },
  { name: "Reports", icon: "bar-chart-outline", route: "/reports" },
  { name: "Profile", icon: "person-outline", route: "/profile" },
  { name: "Settings", icon: "settings-outline", route: "/settings" },
]

export default function FloatingNavigation() {
  const { theme } = useTheme()
  const router = useRouter()
  const pathname = usePathname()
  const insets = useSafeAreaInsets()
  const [showMenu, setShowMenu] = useState(false)

  return (
    <>
      {/* Floating Toggle Button */}
      <TouchableOpacity
        style={[
          styles.floatingButton,
          { 
            backgroundColor: theme.primary,
            bottom: Math.max(insets.bottom + 20, 80),
            right: 20,
          },
        ]}
        onPress={() => setShowMenu(!showMenu)}
        activeOpacity={0.8}
      >
        <Ionicons
          name={showMenu ? "close" : "menu"}
          size={24}
          color="#fff"
        />
      </TouchableOpacity>

      {/* Navigation Menu Modal */}
      <Modal
        visible={showMenu}
        animationType="fade"
        transparent
        onRequestClose={() => setShowMenu(false)}
      >
        <TouchableOpacity
          style={styles.overlay}
          activeOpacity={1}
          onPress={() => setShowMenu(false)}
        >
          <TouchableOpacity
            activeOpacity={1}
            style={[
              styles.panel,
              { backgroundColor: theme.background },
            ]}
            onPress={(e) => e.stopPropagation()}
          >
            <View
              style={[
                styles.header,
                { borderBottomColor: theme.border },
              ]}
            >
              <Text style={[styles.title, { color: theme.text }]}>
                Navigation
              </Text>
              <TouchableOpacity
                onPress={() => setShowMenu(false)}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <Ionicons name="close" size={24} color={theme.textSecondary} />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.content}>
              {navigationItems.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.item,
                    {
                      backgroundColor:
                        pathname === item.route ? theme.primary + "20" : "transparent",
                      borderLeftColor:
                        pathname === item.route ? theme.primary : "transparent",
                    },
                  ]}
                  onPress={() => {
                    router.push(item.route as any)
                    setShowMenu(false)
                  }}
                >
                  <Ionicons
                    name={item.icon as any}
                    size={24}
                    color={
                      pathname === item.route ? theme.primary : theme.textSecondary
                    }
                  />
                  <Text
                    style={[
                      styles.itemText,
                      {
                        color:
                          pathname === item.route ? theme.primary : theme.text,
                        fontWeight:
                          pathname === item.route ? "600" : "500",
                      },
                    ]}
                  >
                    {item.name}
                  </Text>
                  {pathname === item.route && (
                    <Ionicons
                      name="checkmark-circle"
                      size={20}
                      color={theme.primary}
                      style={{ marginLeft: "auto" }}
                    />
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </>
  )
}

const styles = StyleSheet.create({
  floatingButton: {
    position: "absolute",
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    zIndex: 100,
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    justifyContent: "flex-end",
  },
  panel: {
    height: "80%",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 10,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
  },
  content: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 16,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 16,
    marginBottom: 8,
    borderRadius: 12,
    borderLeftWidth: 4,
  },
  itemText: {
    fontSize: 16,
    marginLeft: 16,
    flex: 1,
  },
})
