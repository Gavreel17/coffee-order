import React from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Platform,
} from "react-native";
import { useRouter } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useApp, SaleRecord } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) +
    " · " + d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
}

export default function SalesScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { sales, totalRevenue } = useApp();

  const webTop = Platform.OS === "web" ? 67 : 0;
  const webBottom = Platform.OS === "web" ? 34 : 0;

  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    header: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: 16,
      paddingTop: insets.top + (Platform.OS === "web" ? webTop : 12),
      paddingBottom: 12,
      backgroundColor: colors.background,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
      gap: 12,
    },
    backBtn: {
      width: 38, height: 38, borderRadius: 19,
      backgroundColor: colors.secondary,
      alignItems: "center", justifyContent: "center",
    },
    headerTitle: { fontSize: 18, fontFamily: "Inter_700Bold", color: colors.foreground },
    summaryCard: {
      marginHorizontal: 16, marginTop: 16,
      backgroundColor: "#2E7D52",
      borderRadius: 18, padding: 20,
      flexDirection: "row",
    },
    summaryLeft: { flex: 1 },
    summaryLabel: { fontSize: 12, fontFamily: "Inter_400Regular", color: "rgba(255,255,255,0.7)" },
    summaryValue: { fontSize: 32, fontFamily: "Inter_700Bold", color: "#FFFFFF", marginTop: 4 },
    summaryRight: { alignItems: "flex-end", justifyContent: "center" },
    orderCount: { fontSize: 12, fontFamily: "Inter_400Regular", color: "rgba(255,255,255,0.7)" },
    orderCountValue: { fontSize: 18, fontFamily: "Inter_700Bold", color: "#FFFFFF", textAlign: "right" },
    sectionTitle: {
      fontSize: 13, fontFamily: "Inter_600SemiBold", color: colors.mutedForeground,
      marginHorizontal: 16, marginTop: 20, marginBottom: 8,
      textTransform: "uppercase", letterSpacing: 0.8,
    },
    card: {
      marginHorizontal: 16, marginBottom: 10,
      backgroundColor: colors.card,
      borderRadius: 14, padding: 14,
      borderWidth: 1, borderColor: colors.border,
    },
    cardHeader: { flexDirection: "row", justifyContent: "space-between", marginBottom: 8 },
    cardDate: { fontSize: 12, fontFamily: "Inter_400Regular", color: colors.mutedForeground },
    cardTotal: { fontSize: 15, fontFamily: "Inter_700Bold", color: colors.primary },
    itemRow: { flexDirection: "row", paddingVertical: 2 },
    itemText: { fontSize: 13, fontFamily: "Inter_400Regular", color: colors.foreground, flex: 1 },
    itemPrice: { fontSize: 13, fontFamily: "Inter_500Medium", color: colors.mutedForeground },
    emptyWrap: { flex: 1, alignItems: "center", justifyContent: "center", paddingVertical: 60 },
    emptyText: { fontSize: 15, fontFamily: "Inter_400Regular", color: colors.mutedForeground, marginTop: 10 },
    emptyHint: { fontSize: 13, fontFamily: "Inter_400Regular", color: colors.mutedForeground, marginTop: 4 },
    footer: { paddingBottom: insets.bottom + webBottom + 20 },
  });

  function renderItem({ item }: { item: SaleRecord }) {
    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardDate}>{formatDate(item.date)}</Text>
          <Text style={styles.cardTotal}>${item.total.toFixed(2)}</Text>
        </View>
        {item.items.map((oi, i) => (
          <View key={i} style={styles.itemRow}>
            <Text style={styles.itemText}>
              {oi.product.name} × {oi.quantity}
            </Text>
            <Text style={styles.itemPrice}>${(oi.product.price * oi.quantity).toFixed(2)}</Text>
          </View>
        ))}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Feather name="arrow-left" size={18} color={colors.foreground} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Sales Report</Text>
      </View>

      <FlatList
        data={sales}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListHeaderComponent={
          <>
            <View style={styles.summaryCard}>
              <View style={styles.summaryLeft}>
                <Text style={styles.summaryLabel}>Total Revenue</Text>
                <Text style={styles.summaryValue}>${totalRevenue.toFixed(2)}</Text>
              </View>
              <View style={styles.summaryRight}>
                <Text style={styles.orderCount}>Orders</Text>
                <Text style={styles.orderCountValue}>{sales.length}</Text>
              </View>
            </View>
            <Text style={styles.sectionTitle}>Transaction History</Text>
          </>
        }
        ListEmptyComponent={
          <View style={styles.emptyWrap}>
            <Feather name="bar-chart-2" size={40} color={colors.mutedForeground} />
            <Text style={styles.emptyText}>No sales yet</Text>
            <Text style={styles.emptyHint}>Place an order to see it here</Text>
          </View>
        }
        ListFooterComponent={<View style={styles.footer} />}
      />
    </View>
  );
}
