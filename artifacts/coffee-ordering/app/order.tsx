import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Platform,
  Modal,
  ScrollView,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import * as Haptics from "expo-haptics";
import { useApp, Product, OrderItem } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";

export default function OrderScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { products, addSale } = useApp();
  const [cart, setCart] = useState<Record<string, number>>({});
  const [showReceipt, setShowReceipt] = useState(false);
  const [lastOrder, setLastOrder] = useState<{ items: OrderItem[]; total: number } | null>(null);

  const webTop = Platform.OS === "web" ? 67 : 0;
  const webBottom = Platform.OS === "web" ? 34 : 0;

  function addToCart(product: Product) {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setCart((prev) => ({ ...prev, [product.id]: (prev[product.id] || 0) + 1 }));
  }

  function removeFromCart(product: Product) {
    setCart((prev) => {
      const current = prev[product.id] || 0;
      if (current <= 1) {
        const next = { ...prev };
        delete next[product.id];
        return next;
      }
      return { ...prev, [product.id]: current - 1 };
    });
  }

  const cartItems: OrderItem[] = products
    .filter((p) => cart[p.id] > 0)
    .map((p) => ({ product: p, quantity: cart[p.id] }));

  const total = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const itemCount = Object.values(cart).reduce((s, v) => s + v, 0);

  function placeOrder() {
    if (cartItems.length === 0) return;
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    addSale(cartItems, total);
    setLastOrder({ items: cartItems, total });
    setCart({});
    setShowReceipt(true);
  }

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
    headerRight: { marginLeft: "auto" as any, flexDirection: "row", alignItems: "center", gap: 6 },
    cartBadge: {
      backgroundColor: colors.primary,
      borderRadius: 10,
      paddingHorizontal: 8, paddingVertical: 2,
    },
    cartBadgeText: { fontSize: 12, fontFamily: "Inter_600SemiBold", color: "#FFFFFF" },
    card: {
      marginHorizontal: 16, marginBottom: 10,
      backgroundColor: colors.card,
      borderRadius: 14, padding: 14,
      flexDirection: "row", alignItems: "center",
      borderWidth: 1, borderColor: colors.border,
    },
    iconWrap: {
      width: 44, height: 44, borderRadius: 12,
      backgroundColor: colors.primary + "15",
      alignItems: "center", justifyContent: "center", marginRight: 12,
    },
    cardContent: { flex: 1 },
    cardName: { fontSize: 15, fontFamily: "Inter_600SemiBold", color: colors.foreground },
    cardPrice: { fontSize: 13, fontFamily: "Inter_400Regular", color: colors.mutedForeground, marginTop: 2 },
    qtyRow: { flexDirection: "row", alignItems: "center", gap: 8 },
    qtyBtn: {
      width: 30, height: 30, borderRadius: 15,
      backgroundColor: colors.secondary,
      alignItems: "center", justifyContent: "center",
    },
    qtyBtnActive: { backgroundColor: colors.primary },
    qtyText: { fontSize: 15, fontFamily: "Inter_600SemiBold", color: colors.foreground, minWidth: 20, textAlign: "center" },
    footer: {
      backgroundColor: colors.card,
      borderTopWidth: 1, borderTopColor: colors.border,
      padding: 16, paddingBottom: insets.bottom + webBottom + 16,
    },
    footerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
    totalLabel: { fontSize: 14, fontFamily: "Inter_400Regular", color: colors.mutedForeground },
    totalValue: { fontSize: 22, fontFamily: "Inter_700Bold", color: colors.foreground },
    orderBtn: {
      backgroundColor: colors.primary,
      borderRadius: 14, height: 52,
      alignItems: "center", justifyContent: "center",
      flexDirection: "row", gap: 8,
    },
    orderBtnDisabled: { backgroundColor: colors.border },
    orderBtnText: { fontSize: 16, fontFamily: "Inter_600SemiBold", color: "#FFFFFF" },
    emptyWrap: { flex: 1, alignItems: "center", justifyContent: "center", paddingVertical: 60 },
    emptyText: { fontSize: 15, fontFamily: "Inter_400Regular", color: colors.mutedForeground, marginTop: 10 },
    sectionTitle: { fontSize: 13, fontFamily: "Inter_600SemiBold", color: colors.mutedForeground, marginHorizontal: 16, marginTop: 16, marginBottom: 8, textTransform: "uppercase", letterSpacing: 0.8 },
    // Receipt modal
    overlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)", justifyContent: "flex-end" },
    receiptCard: {
      backgroundColor: colors.card,
      borderTopLeftRadius: 24, borderTopRightRadius: 24,
      paddingHorizontal: 24, paddingTop: 24,
      paddingBottom: insets.bottom + webBottom + 24,
    },
    receiptTitle: { fontSize: 20, fontFamily: "Inter_700Bold", color: colors.foreground, textAlign: "center", marginBottom: 4 },
    receiptSub: { fontSize: 13, fontFamily: "Inter_400Regular", color: colors.mutedForeground, textAlign: "center", marginBottom: 20 },
    receiptRow: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: colors.border },
    receiptItemName: { fontSize: 14, fontFamily: "Inter_400Regular", color: colors.foreground, flex: 1 },
    receiptItemTotal: { fontSize: 14, fontFamily: "Inter_600SemiBold", color: colors.foreground },
    receiptDivider: { height: 1, backgroundColor: colors.border, marginVertical: 12 },
    receiptTotalRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 20 },
    receiptTotalLabel: { fontSize: 16, fontFamily: "Inter_600SemiBold", color: colors.foreground },
    receiptTotalValue: { fontSize: 18, fontFamily: "Inter_700Bold", color: colors.primary },
    doneBtn: {
      backgroundColor: colors.primary, borderRadius: 14, height: 52,
      alignItems: "center", justifyContent: "center",
    },
    doneBtnText: { fontSize: 16, fontFamily: "Inter_600SemiBold", color: "#FFFFFF" },
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Feather name="arrow-left" size={18} color={colors.foreground} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Order Product</Text>
        {itemCount > 0 && (
          <View style={styles.headerRight}>
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>{itemCount} items</Text>
            </View>
          </View>
        )}
      </View>

      <Text style={styles.sectionTitle}>Select Products</Text>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const qty = cart[item.id] || 0;
          return (
            <View style={styles.card}>
              <View style={styles.iconWrap}>
                <Feather name="coffee" size={20} color={colors.primary} />
              </View>
              <View style={styles.cardContent}>
                <Text style={styles.cardName}>{item.name}</Text>
                <Text style={styles.cardPrice}>${item.price.toFixed(2)} each</Text>
              </View>
              <View style={styles.qtyRow}>
                <TouchableOpacity
                  style={styles.qtyBtn}
                  onPress={() => removeFromCart(item)}
                  disabled={qty === 0}
                >
                  <Feather name="minus" size={14} color={qty === 0 ? colors.border : colors.foreground} />
                </TouchableOpacity>
                <Text style={styles.qtyText}>{qty}</Text>
                <TouchableOpacity
                  style={[styles.qtyBtn, styles.qtyBtnActive]}
                  onPress={() => addToCart(item)}
                >
                  <Feather name="plus" size={14} color="#FFFFFF" />
                </TouchableOpacity>
              </View>
            </View>
          );
        }}
        ListEmptyComponent={
          <View style={styles.emptyWrap}>
            <Feather name="package" size={40} color={colors.mutedForeground} />
            <Text style={styles.emptyText}>No products available</Text>
          </View>
        }
        contentContainerStyle={{ paddingTop: 4, paddingBottom: 8 }}
      />

      <View style={styles.footer}>
        <View style={styles.footerRow}>
          <Text style={styles.totalLabel}>Total ({itemCount} items)</Text>
          <Text style={styles.totalValue}>${total.toFixed(2)}</Text>
        </View>
        <TouchableOpacity
          style={[styles.orderBtn, itemCount === 0 && styles.orderBtnDisabled]}
          onPress={placeOrder}
          disabled={itemCount === 0}
          activeOpacity={0.85}
        >
          <Feather name="check-circle" size={20} color="#FFFFFF" />
          <Text style={styles.orderBtnText}>Place Order</Text>
        </TouchableOpacity>
      </View>

      <Modal visible={showReceipt} transparent animationType="slide">
        <View style={styles.overlay}>
          <View style={styles.receiptCard}>
            <Feather
              name="check-circle"
              size={40}
              color={colors.success}
              style={{ alignSelf: "center", marginBottom: 12 }}
            />
            <Text style={styles.receiptTitle}>Order Confirmed!</Text>
            <Text style={styles.receiptSub}>Your order has been placed successfully</Text>

            <ScrollView style={{ maxHeight: 220 }}>
              {lastOrder?.items.map((item) => (
                <View key={item.product.id} style={styles.receiptRow}>
                  <Text style={styles.receiptItemName}>
                    {item.product.name} × {item.quantity}
                  </Text>
                  <Text style={styles.receiptItemTotal}>
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </Text>
                </View>
              ))}
            </ScrollView>

            <View style={styles.receiptDivider} />
            <View style={styles.receiptTotalRow}>
              <Text style={styles.receiptTotalLabel}>Total</Text>
              <Text style={styles.receiptTotalValue}>${lastOrder?.total.toFixed(2)}</Text>
            </View>

            <TouchableOpacity
              style={styles.doneBtn}
              onPress={() => setShowReceipt(false)}
              activeOpacity={0.85}
            >
              <Text style={styles.doneBtnText}>Done</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}
