import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../../app/store";
import type { Product } from "./products/productSlice";

interface CartItem {
  product: Product;
  quantity: number;
}

// Definisikan state untuk cart
interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    // Menambah item atau menaikkan kuantitas jika sudah ada
    tambahItem: (state, action: PayloadAction<Product>) => {
      const productToAdd = action.payload;
      const existingItem = state.items.find((item) => item.product.id === productToAdd.id);

      if (existingItem) {
        // Jika item sudah ada, tambah kuantitasnya
        existingItem.quantity += 1;
      } else {
        // Jika item belum ada, tambahkan ke keranjang dengan kuantitas 1
        state.items.push({ product: productToAdd, quantity: 1 });
      }
    },
    // Mengurangi item atau menghapusnya jika kuantitas sisa 1
    kurangiItem: (state, action: PayloadAction<number>) => {
      const productIdToRemove = action.payload;
      const existingItemIndex = state.items.findIndex((item) => item.product.id === productIdToRemove);

      if (existingItemIndex !== -1) {
        const existingItem = state.items[existingItemIndex];
        if (existingItem.quantity === 1) {
          // Jika kuantitas hanya 1, hapus item dari keranjang
          state.items.splice(existingItemIndex, 1);
        } else {
          // Jika kuantitas lebih dari 1, kurangi saja
          existingItem.quantity -= 1;
        }
      }
    },
    // Menghapus semua item dengan product id yang sama (satu grup)
    hapusGrupItem: (state, action: PayloadAction<number>) => {
      const productIdToRemove = action.payload;
      state.items = state.items.filter((item) => item.product.id !== productIdToRemove);
    },
    // Mengosongkan keranjang
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const { tambahItem, kurangiItem, hapusGrupItem, clearCart } = cartSlice.actions;

// Selector untuk mendapatkan semua item di keranjang
export const selectCartItems = (state: RootState) => state.cart.items;

// Selector untuk menghitung total harga (harga * kuantitas)
export const selectCartTotal = (state: RootState) => state.cart.items.reduce((total, item) => total + item.product.harga * item.quantity, 0);

export default cartSlice.reducer;
