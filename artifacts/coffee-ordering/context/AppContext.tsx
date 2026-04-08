import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
}

export interface OrderItem {
  product: Product;
  quantity: number;
}

export interface SaleRecord {
  id: string;
  items: OrderItem[];
  total: number;
  date: string;
}

interface AppContextType {
  isLoggedIn: boolean;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  products: Product[];
  addProduct: (name: string, price: number, category: string) => void;
  deleteProduct: (id: string) => void;
  sales: SaleRecord[];
  addSale: (items: OrderItem[], total: number) => void;
  totalRevenue: number;
}

const AppContext = createContext<AppContextType | null>(null);

const STORAGE_KEYS = {
  PRODUCTS: "@coffee_products",
  SALES: "@coffee_sales",
};

const DEFAULT_PRODUCTS: Product[] = [
  { id: "1", name: "Espresso", price: 2.5, category: "Espresso" },
  { id: "2", name: "Americano", price: 3.0, category: "Espresso" },
  { id: "3", name: "Cappuccino", price: 3.5, category: "Espresso" },
  { id: "4", name: "Latte", price: 4.0, category: "Milk Coffee" },
  { id: "5", name: "Flat White", price: 3.8, category: "Milk Coffee" },
  { id: "6", name: "Cold Brew", price: 4.5, category: "Cold" },
  { id: "7", name: "Iced Latte", price: 4.2, category: "Cold" },
  { id: "8", name: "Mocha", price: 4.5, category: "Milk Coffee" },
];

export function AppProvider({ children }: { children: ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [products, setProducts] = useState<Product[]>(DEFAULT_PRODUCTS);
  const [sales, setSales] = useState<SaleRecord[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      const storedProducts = await AsyncStorage.getItem(STORAGE_KEYS.PRODUCTS);
      if (storedProducts) {
        setProducts(JSON.parse(storedProducts));
      }
      const storedSales = await AsyncStorage.getItem(STORAGE_KEYS.SALES);
      if (storedSales) {
        setSales(JSON.parse(storedSales));
      }
    } catch (error) {
      console.warn("Failed to load data:", error);
    }
  }

  async function saveProducts(newProducts: Product[]) {
    await AsyncStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(newProducts));
  }

  async function saveSales(newSales: SaleRecord[]) {
    await AsyncStorage.setItem(STORAGE_KEYS.SALES, JSON.stringify(newSales));
  }

  function login(username: string, password: string): boolean {
    if (username === "admin" && password === "1234") {
      setIsLoggedIn(true);
      return true;
    }
    return false;
  }

  function logout() {
    setIsLoggedIn(false);
  }

  function addProduct(name: string, price: number, category: string) {
    const newProduct: Product = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      name,
      price,
      category,
    };
    const updated = [...products, newProduct];
    setProducts(updated);
    saveProducts(updated);
  }

  function deleteProduct(id: string) {
    const updated = products.filter((p) => p.id !== id);
    setProducts(updated);
    saveProducts(updated);
  }

  function addSale(items: OrderItem[], total: number) {
    const sale: SaleRecord = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      items,
      total,
      date: new Date().toISOString(),
    };
    const updated = [sale, ...sales];
    setSales(updated);
    saveSales(updated);
  }

  const totalRevenue = sales.reduce((sum, s) => sum + s.total, 0);

  return (
    <AppContext.Provider
      value={{
        isLoggedIn,
        login,
        logout,
        products,
        addProduct,
        deleteProduct,
        sales,
        addSale,
        totalRevenue,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
