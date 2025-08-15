import { useDispatch } from "react-redux";
import { tambahItem } from "../features/cart/cartSlice";
import type { AppDispatch } from "../app/store";
import type { Product } from "../features/cart/products/productSlice";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const dispatch = useDispatch<AppDispatch>();
  const formattedHarga = new Intl.NumberFormat("id-ID").format(product.harga);

  return (
    <div className="bg-white border border-slate-200 rounded-lg shadow-md flex flex-col overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <img src={product.image} alt={product.nama} className="h-48 w-full object-cover" loading="lazy" />
      <div className="p-4 flex flex-col flex-grow">
        <h2 className="text-lg font-bold text-slate-800">{product.nama}</h2>
        <p className="text-slate-600 mb-4 mt-1 font-poppins">Rp{formattedHarga}</p>
        <button
          className="mt-auto w-full bg-blue-500 text-white py-2 px-4 rounded-lg font-semibold hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 transition-colors"
          onClick={() => dispatch(tambahItem(product))}
        >
          Tambah ke keranjang
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
