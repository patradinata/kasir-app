import { useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-hot-toast";
import { selectCartItems, selectCartTotal, clearCart, tambahItem, kurangiItem, hapusGrupItem } from "../features/cart/cartSlice";
import type { AppDispatch } from "../app/store";
const Cart = () => {
  const dispatch = useDispatch<AppDispatch>();
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const formattedTotal = new Intl.NumberFormat("id-ID").format(total);

  const handleCheckout = () => {
    if (items.length === 0) {
      toast.error("Keranjang Anda masih kosong!");
      return;
    }

    // Simulasi proses pembayaran
    toast.success("Pembayaran Berhasil! Terima kasih.");
    dispatch(clearCart());
  };

  const sortedItems = useMemo(() => [...items].sort((a, b) => a.product.nama.localeCompare(b.product.nama)), [items]);

  return (
    <div className="bg-white rounded-lg shadow-md p-6 sticky top-8">
      <h3 className="text-2xl font-bold mb-4 text-slate-800 border-b pb-3 font-poppins">Keranjang</h3>
      {items.length === 0 ? (
        <div className="text-center py-8">
          <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          <p className="text-slate-500 mt-2">Keranjang Anda kosong.</p>
        </div>
      ) : (
        <>
          <ul className="divide-y divide-slate-200 my-4 -mx-6 px-6">
            {sortedItems.map(({ product, quantity }) => {
              // Hitung subtotal di sini. Ini lebih aman, sederhana, dan memperbaiki bug NaN.
              const subtotal = product.harga * quantity;
              return (
                <li key={product.id} className="py-3 flex flex-col space-y-2">
                  {/* Baris Nama & Subtotal */}
                  <div className="flex justify-between items-start">
                    <span className="text-slate-800 font-semibold pr-2">{product.nama}</span>
                    <span className="font-mono text-slate-700 font-semibold text-right flex-shrink-0">
                      {/* Format subtotal yang baru dihitung */}
                      Rp{new Intl.NumberFormat("id-ID").format(subtotal)}
                    </span>
                  </div>
                  {/* Baris Kontrol Kuantitas */}
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2 bg-slate-100 rounded-full">
                      <button onClick={() => dispatch(kurangiItem(product.id))} className="w-7 h-7 flex items-center justify-center text-blue-600 rounded-full hover:bg-slate-200 transition-colors" aria-label={`Kurangi ${product.nama}`}>
                        -
                      </button>
                      <span className="text-sm font-bold font-mono w-5 text-center text-slate-800">{quantity}x</span>
                      <button onClick={() => dispatch(tambahItem(product))} className="w-7 h-7 flex items-center justify-center text-blue-600 rounded-full hover:bg-slate-200 transition-colors" aria-label={`Tambah ${product.nama}`}>
                        +
                      </button>
                    </div>
                    <button onClick={() => dispatch(hapusGrupItem(product.id))} className="text-xs text-red-500 hover:text-red-700 hover:underline" aria-label={`Hapus ${product.nama} dari keranjang`}>
                      Hapus
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="border-t pt-4 mt-4 space-y-4">
            <p className="flex justify-between text-lg font-bold text-slate-800">
              <span>Total</span>
              <span className="font-mono">Rp{formattedTotal}</span>
            </p>
            <button
              onClick={handleCheckout}
              className="w-full bg-green-500 text-white py-3 px-4 rounded-lg font-bold hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-50 transition-all duration-300 transform hover:scale-105 disabled:bg-slate-300 disabled:cursor-not-allowed"
              disabled={items.length === 0}
            >
              Lanjutkan ke Pembayaran
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
