import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useCart } from '../context/CartContext';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    axios.get(`https://fakestoreapi.com/products/${id}`).then(res => setProduct(res.data));
  }, [id]);

  if (!product) return <div className="text-center py-20 text-2xl">Loading...</div>;

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 flex flex-col md:flex-row gap-12">
      <img src={product.image} alt={product.title} className="w-full md:w-1/2 object-contain" />
      <div>
        <h1 className="text-4xl font-bold mb-4">{product.title}</h1>
        <p className="text-4xl font-bold text-indigo-600 mb-6">${product.price}</p>
        <p className="text-gray-700 mb-8 leading-relaxed">{product.description}</p>
        <button
          onClick={() => addToCart(product)}
          className="bg-indigo-600 text-white px-12 py-4 rounded-lg text-xl font-semibold hover:bg-indigo-700 transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
