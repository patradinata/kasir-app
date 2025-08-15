import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Toaster } from "react-hot-toast";
import ProductCard from "./components/ProductCard";
import { selectedAllProducts, selectProductStatus, fetchProducts } from "./features/cart/products/productSlice";
import type { AppDispatch } from "./app/store";
import Cart from "./components/Cart";

const App = () => {
  const dispatch = useDispatch<AppDispatch>();
  const products = useSelector(selectedAllProducts);
  const productStatus = useSelector(selectProductStatus);

  useEffect(() => {
    // ambil data produk hanya jika statusnya masih 'idle
    if (productStatus === "idle") {
      dispatch(fetchProducts());
    }
  }, [productStatus, dispatch]);

  let productListContent;

  if (productStatus === "loading") {
    productListContent = <div className="col-span-full flex justify-center items-center h-64">{/* SVG nya masukkan */}</div>;
  } else if (productStatus === "succeeded") {
    productListContent = products.map((p) => <ProductCard key={p.id} product={p} />);
  } else if (productStatus === "failed") {
    productListContent = <p className="col-span-full text-center text-red-500 bg-red-100 p-4 rounded-lg">Gagal memuat produk, Silakan coba lagi nanti!</p>;
  }

  return (
    <main className="bg-slate-50 min-h-screen">
      <Toaster position="top-center" reverseOrder={false} />;
      <div className="container mx-auto p-4 lg:p-8">
        <h1 className="text-3xl font-bold text-indigo-700 capitalize pb-3 border-b text-center lg:text-left selection:text-teal-600 selection:bg-sky-200 font-poppins">toko sederhana</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-9">
          <div className="lg:col-span-2">
            <h2 className="text-xl lg:text-2xl font-bold mb-4 text-slate-700 font-poppins">Pilih Produk</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">{productListContent}</div>
          </div>
          <div className="lg:col-span-1">
            <Cart />
          </div>
        </div>
      </div>
    </main>
  );
};

export default App;
