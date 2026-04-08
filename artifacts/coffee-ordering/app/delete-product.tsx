import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Platform,
  Alert,
  Modal,
} from "react-native";
import { useRouter } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import * as Haptics from "expo-haptics";
import { useApp, Product } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";

export default function DeleteProductScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { products, deleteProduct } = useApp();
  const [confirmItem, setConfirmItem] = useState<Product | null>(null);

  const webTop = Platform.OS === "web" ? 67 : 0;
  const webBottom = Platform.OS === "web" ? 34 : 0;

  function handleDeletePress(product: Product) {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setConfirmItem(product);
  }

  function confirmDelete() {
    if (confirmItem) {
      deleteProduct(confirmItem.id);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setConfirmItem(null);
    }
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
    warningBanner: {
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
      backgroundColor: "#FEE2E2",
      marginHorizontal: 16,
      marginTop: 16,
      borderRadius: 12,
      padding: 14,
    },
    warningText: {
      fontSize: 13, fontFamily: "Inter_400Regular",
      color: colors.destructive, flex: 1,
    },
    sectionTitle: {
      fontSize: 13, fontFamily: "Inter_600SemiBold", color: colors.mutedForeground,
      marginHorizontal: 16, marginTop: 16, marginBottom: 8,
      textTransform: "uppercase", letterSpacing: 0.8,
    },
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
    cardMeta: { fontSize: 12, fontFamily: "Inter_400Regular", color: colors.mutedForeground, marginTop: 2 },
    deleteBtn: {
      width: 38, height: 38, borderRadius: 19,
      backgroundColor: "#FEE2E2",
      alignItems: "center", justifyContent: "center",
    },
    emptyWrap: { flex: 1, alignItems: "center", justifyContent: "center", paddingVertical: 60 },
    emptyText: { fontSize: 15, fontFamily: "Inter_400Regular", color: colors.mutedForeground, marginTop: 10 },
    footer: { paddingBottom: insets.bottom + webBottom + 20 },
    // Modal
    overlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)", justifyContent: "center", alignItems: "center", paddingHorizontal: 24 },
    modalCard: {
      backgroundColor: colors.card,
      borderRadius: 20,
      padding: 24,
      width: "100%",
    },
    modalIcon: { alignSelf: "center", marginBottom: 16 },
    modalTitle: { fontSize: 18, fontFamily: "Inter_700Bold", color: colors.foreground, textAlign: "center", marginBottom: 6 },
    modalSub: { fontSize: 14, fontFamily: "Inter_400Regular", color: colors.mutedForeground, textAlign: "center", marginBottom: 24 },
    modalProductName: { fontFamily: "Inter_600SemiBold", color: colors.foreground },
    modalBtns: { flexDirection: "row", gap: 12 },
    cancelBtn: {
      flex: 1, height: 48, borderRadius: 12,
      backgroundColor: colors.secondary,
      alignItems: "center", justifyContent: "center",
    },
    cancelText: { fontSize: 15, fontFamily: "Inter_600SemiBold", color: colors.foreground },
    deleteConfirmBtn: {
      flex: 1, height: 48, borderRadius: 12,
      backgroundColor: colors.destructive,
      alignItems: "center", justifyContent: "center",
    },
    deleteConfirmText: { fontSize: 15, fontFamily: "Inter_600SemiBold", color: "#FFFFFF" },
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Feather name="arrow-left" size={18} color={colors.foreground} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Delete Product</Text>
      </View>

      <View style={styles.warningBanner}>
        <Feather name="alert-triangle" size={16} color={colors.destructive} />
        <Text style={styles.warningText}>Deleting a product is permanent and cannot be undone.</Text>
      </View>

      <Text style={styles.sectionTitle}>Select Product to Delete</Text>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.iconWrap}>
              <Feather name="coffee" size={20} color={colors.primary} />
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.cardName}>{item.name}</Text>
              <Text style={styles.cardMeta}>{item.category} · ${item.price.toFixed(2)}</Text>
            </View>
            <TouchableOpacity
              style={styles.deleteBtn}
              onPress={() => handleDeletePress(item)}
              activeOpacity={0.8}
            >
              <Feather name="trash-2" size={16} color={colors.destructive} />
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.emptyWrap}>
            <Feather name="package" size={40} color={colors.mutedForeground} />
            <Text style={styles.emptyText}>No products to delete</Text>
          </View>
        }
        ListFooterComponent={<View style={styles.footer} />}
      />

      <Modal visible={!!confirmItem} transparent animationType="fade">
        <View style={styles.overlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalIcon}>
              <View style={{ width: 60, height: 60, borderRadius: 30, backgroundColor: "#FEE2E2", alignItems: "center", justifyContent: "center" }}>
                <Feather name="trash-2" size={28} color={colors.destructive} />
              </View>
            </View>
            <Text style={styles.modalTitle}>Delete Product?</Text>
            <Text style={styles.modalSub}>
              Are you sure you want to delete{" "}
              <Text style={styles.modalProductName}>{confirmItem?.name}</Text>
              ? This cannot be undone.
            </Text>
            <View style={styles.modalBtns}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setConfirmItem(null)}>
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.deleteConfirmBtn} onPress={confirmDelete} activeOpacity={0.85}>
                <Text style={styles.deleteConfirmText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}
