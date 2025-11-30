import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

export default function Cart() {
  const { cart } = useCart();
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0).toFixed(2);

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">Your Cart</h1>
      {cart.length === 0 ? (
        <p className="text-center text-xl">Your cart is empty. <Link to="/" className="text-indigo-600 underline">Continue shopping</Link></p>
      ) : (
        <>
          {cart.map(item => (
            <div key={item.id} className="flex gap-6 border-b py-6">
              <img src={item.image} alt="" className="w-24 h-24 object-contain" />
              <div className="flex-1">
                <h3 className="font-semibold text-lg">{item.title}</h3>
                <p className="text-gray-600">${item.price} × {item.qty}</p>
              </div>
              <p className="font-bold">${(item.price * item.qty).toFixed(2)}</p>
            </div>
          ))}
          <div className="text-right mt-10">
            <p className="text-3xl font-bold">Total: ${total}</p>
          </div>
        </>
      )}
    </div>
  );
}
