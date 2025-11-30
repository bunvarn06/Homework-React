import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-2xl transition-all overflow-hidden">
      <Link to={`/product/${product.id}`}>
        <img src={product.image} alt={product.title} className="w-full h-64 object-contain p-6" />
        <div className="p-4">
          <h3 className="font-semibold text-lg line-clamp-2 h-14">{product.title}</h3>
          <p className="text-2xl font-bold text-indigo-600 mt-3">${product.price}</p>
        </div>
      </Link>
      <button
        onClick={() => addToCart(product)}
        className="w-full bg-indigo-600 text-white py-3 font-medium hover:bg-indigo-700 transition"
      >
        Add to Cart
      </button>
    </div>
  );
}
