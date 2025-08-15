import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { RootState } from "../../../app/store";

// definisikan tipe data untuk sebuah product
export interface Product {
  id: number;
  nama: string;
  harga: number;
  image: string;
}

interface ProductData {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
}

// definisikan tipe untuk state slice ini
interface ProductsState {
  items: Product[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

// buat state awal
const initialState: ProductsState = {
  items: [],
  status: "idle",
  error: null,
};

// URL API
const PRODUCTS_URL = "https://dummyjson.com/products";
export const fetchProducts = createAsyncThunk("products/fetchProducts", async () => {
  const response = await fetch(PRODUCTS_URL);
  if (!response.ok) {
    throw new Error("Gagal mengambil data dari server");
  }
  const data = await response.json();
  const productsData = data.products || [];
  const sanitizedData = productsData.map((product: ProductData) => ({
    id: product.id,
    nama: product.title || "Nama Produk tidak diketahui",
    harga: Number(product.price) || 0,
    image: product.thumbnail || "placeholder.jpg",
  }));

  return sanitizedData as Product[];
});
// slice untuk produk
const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
        // simpan data yang sudah bersih
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? "Terjadi kesalahan yang tidak diketahui";
      });
  },
});

// ekspor selector untuk digunakan di komponen
export const selectedAllProducts = (state: RootState) => state.products.items;
export const selectProductStatus = (state: RootState) => state.products.status;

export default productsSlice.reducer;
