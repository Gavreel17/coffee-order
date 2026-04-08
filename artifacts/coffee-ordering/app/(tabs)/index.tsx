import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Platform,
} from "react-native";
import { useRouter } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import * as Haptics from "expo-haptics";
import { useApp } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";

interface MenuTile {
  id: string;
  title: string;
  subtitle: string;
  icon: keyof typeof Feather.glyphMap;
  route: string;
  accent: string;
}

const MENU_TILES: MenuTile[] = [
  {
    id: "menu",
    title: "Coffee Menu",
    subtitle: "Browse available drinks",
    icon: "coffee",
    route: "/menu",
    accent: "#6B3A2A",
  },
  {
    id: "order",
    title: "Order Product",
    subtitle: "Place a new order",
    icon: "shopping-cart",
    route: "/order",
    accent: "#D4956A",
  },
  {
    id: "sales",
    title: "Sales Report",
    subtitle: "View revenue & history",
    icon: "bar-chart-2",
    route: "/sales",
    accent: "#2E7D52",
  },
  {
    id: "add",
    title: "Add Product",
    subtitle: "Add a new coffee item",
    icon: "plus-circle",
    route: "/add-product",
    accent: "#1565C0",
  },
  {
    id: "delete",
    title: "Delete Product",
    subtitle: "Remove a coffee item",
    icon: "trash-2",
    route: "/delete-product",
    accent: "#C62828",
  },
];

export default function HomeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { products, sales, totalRevenue, logout } = useApp();

  const webTop = Platform.OS === "web" ? 67 : 0;
  const webBottom = Platform.OS === "web" ? 34 : 0;

  function handleTile(route: string) {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push(route as any);
  }

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      backgroundColor: colors.primary,
      paddingHorizontal: 24,
      paddingTop: insets.top + (Platform.OS === "web" ? webTop : 16),
      paddingBottom: 24,
      borderBottomLeftRadius: 28,
      borderBottomRightRadius: 28,
    },
    headerTop: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 20,
    },
    greeting: {
      fontSize: 13,
      fontFamily: "Inter_400Regular",
      color: "rgba(255,255,255,0.7)",
    },
    headerTitle: {
      fontSize: 22,
      fontFamily: "Inter_700Bold",
      color: "#FFFFFF",
    },
    logoutBtn: {
      width: 38,
      height: 38,
      borderRadius: 19,
      backgroundColor: "rgba(255,255,255,0.2)",
      alignItems: "center",
      justifyContent: "center",
    },
    statsRow: {
      flexDirection: "row",
      gap: 12,
    },
    statCard: {
      flex: 1,
      backgroundColor: "rgba(255,255,255,0.15)",
      borderRadius: 14,
      padding: 14,
    },
    statValue: {
      fontSize: 22,
      fontFamily: "Inter_700Bold",
      color: "#FFFFFF",
    },
    statLabel: {
      fontSize: 11,
      fontFamily: "Inter_400Regular",
      color: "rgba(255,255,255,0.7)",
      marginTop: 2,
    },
    scroll: {
      flex: 1,
    },
    sectionTitle: {
      fontSize: 16,
      fontFamily: "Inter_600SemiBold",
      color: colors.foreground,
      marginHorizontal: 20,
      marginTop: 24,
      marginBottom: 12,
    },
    tilesGrid: {
      paddingHorizontal: 16,
      gap: 12,
    },
    tile: {
      backgroundColor: colors.card,
      borderRadius: 16,
      padding: 18,
      flexDirection: "row",
      alignItems: "center",
      gap: 14,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.06,
      shadowRadius: 8,
      elevation: 2,
      borderWidth: 1,
      borderColor: colors.border,
    },
    tileIcon: {
      width: 50,
      height: 50,
      borderRadius: 14,
      alignItems: "center",
      justifyContent: "center",
    },
    tileContent: {
      flex: 1,
    },
    tileTitle: {
      fontSize: 15,
      fontFamily: "Inter_600SemiBold",
      color: colors.foreground,
    },
    tileSubtitle: {
      fontSize: 12,
      fontFamily: "Inter_400Regular",
      color: colors.mutedForeground,
      marginTop: 2,
    },
    tileChevron: {
      opacity: 0.4,
    },
    footer: {
      paddingBottom: insets.bottom + webBottom + 100,
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.greeting}>Good day,</Text>
            <Text style={styles.headerTitle}>BrewPoint Admin</Text>
          </View>
          <TouchableOpacity
            style={styles.logoutBtn}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
              logout();
              router.replace("/login");
            }}
          >
            <Feather name="log-out" size={18} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{products.length}</Text>
            <Text style={styles.statLabel}>Products</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{sales.length}</Text>
            <Text style={styles.statLabel}>Orders</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>${totalRevenue.toFixed(0)}</Text>
            <Text style={styles.statLabel}>Revenue</Text>
          </View>
        </View>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.tilesGrid}>
          {MENU_TILES.map((tile) => (
            <TouchableOpacity
              key={tile.id}
              style={styles.tile}
              onPress={() => handleTile(tile.route)}
              activeOpacity={0.8}
            >
              <View style={[styles.tileIcon, { backgroundColor: tile.accent + "18" }]}>
                <Feather name={tile.icon} size={24} color={tile.accent} />
              </View>
              <View style={styles.tileContent}>
                <Text style={styles.tileTitle}>{tile.title}</Text>
                <Text style={styles.tileSubtitle}>{tile.subtitle}</Text>
              </View>
              <Feather
                name="chevron-right"
                size={18}
                color={colors.foreground}
                style={styles.tileChevron}
              />
            </TouchableOpacity>
          ))}
        </View>
        <View style={styles.footer} />
      </ScrollView>
    </View>
  );
}
