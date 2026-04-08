import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Platform,
  Alert,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import * as Haptics from "expo-haptics";
import { useApp } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";

const CATEGORIES = ["Espresso", "Milk Coffee", "Cold", "Other"];

export default function AddProductScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { addProduct } = useApp();

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Espresso");
  const [saved, setSaved] = useState(false);

  const webTop = Platform.OS === "web" ? 67 : 0;
  const webBottom = Platform.OS === "web" ? 34 : 0;

  function handleSave() {
    const trimmed = name.trim();
    const parsedPrice = parseFloat(price);
    if (!trimmed) {
      Alert.alert("Missing name", "Please enter a product name.");
      return;
    }
    if (isNaN(parsedPrice) || parsedPrice <= 0) {
      Alert.alert("Invalid price", "Please enter a valid price greater than 0.");
      return;
    }
    addProduct(trimmed, parsedPrice, category);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setSaved(true);
    setName("");
    setPrice("");
    setCategory("Espresso");
    setTimeout(() => setSaved(false), 2000);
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
    scroll: { flex: 1 },
    iconSection: {
      alignItems: "center",
      paddingVertical: 32,
    },
    iconCircle: {
      width: 80, height: 80, borderRadius: 40,
      backgroundColor: "#1565C0" + "18",
      alignItems: "center", justifyContent: "center",
      marginBottom: 12,
    },
    iconTitle: { fontSize: 16, fontFamily: "Inter_600SemiBold", color: colors.foreground },
    iconSub: { fontSize: 13, fontFamily: "Inter_400Regular", color: colors.mutedForeground, marginTop: 4 },
    formCard: {
      marginHorizontal: 16,
      backgroundColor: colors.card,
      borderRadius: 16,
      padding: 20,
      borderWidth: 1,
      borderColor: colors.border,
      gap: 16,
    },
    fieldLabel: {
      fontSize: 12, fontFamily: "Inter_600SemiBold",
      color: colors.mutedForeground,
      textTransform: "uppercase", letterSpacing: 0.8,
      marginBottom: 6,
    },
    input: {
      backgroundColor: colors.background,
      borderRadius: 12,
      borderWidth: 1.5,
      borderColor: colors.border,
      paddingHorizontal: 14,
      height: 50,
      fontSize: 15,
      fontFamily: "Inter_400Regular",
      color: colors.foreground,
    },
    priceRow: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.background,
      borderRadius: 12,
      borderWidth: 1.5,
      borderColor: colors.border,
      paddingHorizontal: 14,
      height: 50,
    },
    currencySign: {
      fontSize: 16, fontFamily: "Inter_600SemiBold",
      color: colors.mutedForeground, marginRight: 6,
    },
    priceInput: {
      flex: 1, fontSize: 15,
      fontFamily: "Inter_400Regular",
      color: colors.foreground,
    },
    catRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
    catChip: {
      paddingHorizontal: 14, paddingVertical: 8,
      borderRadius: 20,
      backgroundColor: colors.secondary,
      borderWidth: 1.5,
      borderColor: "transparent",
    },
    catChipActive: {
      backgroundColor: "#1565C0" + "15",
      borderColor: "#1565C0",
    },
    catText: { fontSize: 13, fontFamily: "Inter_500Medium", color: colors.mutedForeground },
    catTextActive: { color: "#1565C0" },
    saveBtn: {
      marginHorizontal: 16, marginTop: 20,
      backgroundColor: "#1565C0",
      borderRadius: 14, height: 52,
      alignItems: "center", justifyContent: "center",
      flexDirection: "row", gap: 8,
    },
    saveBtnSuccess: { backgroundColor: colors.success },
    saveBtnText: { fontSize: 16, fontFamily: "Inter_600SemiBold", color: "#FFFFFF" },
    footer: { paddingBottom: insets.bottom + webBottom + 24 },
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Feather name="arrow-left" size={18} color={colors.foreground} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add Product</Text>
      </View>

      <ScrollView style={styles.scroll} keyboardShouldPersistTaps="handled">
        <View style={styles.iconSection}>
          <View style={styles.iconCircle}>
            <Feather name="plus-circle" size={36} color="#1565C0" />
          </View>
          <Text style={styles.iconTitle}>New Coffee Product</Text>
          <Text style={styles.iconSub}>Fill in the details below</Text>
        </View>

        <View style={styles.formCard}>
          <View>
            <Text style={styles.fieldLabel}>Product Name</Text>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="e.g. Vanilla Latte"
              placeholderTextColor={colors.mutedForeground}
            />
          </View>

          <View>
            <Text style={styles.fieldLabel}>Price</Text>
            <View style={styles.priceRow}>
              <Text style={styles.currencySign}>$</Text>
              <TextInput
                style={styles.priceInput}
                value={price}
                onChangeText={setPrice}
                placeholder="0.00"
                placeholderTextColor={colors.mutedForeground}
                keyboardType="decimal-pad"
              />
            </View>
          </View>

          <View>
            <Text style={styles.fieldLabel}>Category</Text>
            <View style={styles.catRow}>
              {CATEGORIES.map((cat) => (
                <TouchableOpacity
                  key={cat}
                  style={[styles.catChip, category === cat && styles.catChipActive]}
                  onPress={() => setCategory(cat)}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.catText, category === cat && styles.catTextActive]}>
                    {cat}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>

        <TouchableOpacity
          style={[styles.saveBtn, saved && styles.saveBtnSuccess]}
          onPress={handleSave}
          activeOpacity={0.85}
        >
          <Feather name={saved ? "check" : "save"} size={20} color="#FFFFFF" />
          <Text style={styles.saveBtnText}>{saved ? "Product Saved!" : "Save Product"}</Text>
        </TouchableOpacity>

        <View style={styles.footer} />
      </ScrollView>
    </View>
  );
}
