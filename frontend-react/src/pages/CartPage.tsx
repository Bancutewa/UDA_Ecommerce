import { useEffect, useState } from "react";
import { getCart, removeFromCart, clearCart } from "../services/cartService";

interface Product {
  id: string;
  name: string;
  // Thêm các trường khác nếu cần
}

const CartPage = () => {
  const [cart, setCart] = useState<Product[]>([]);

  useEffect(() => {
    setCart(getCart());
  }, []);

  const handleRemove = (id: string) => {
    removeFromCart(id);
    setCart(getCart());
  };

  const handleClear = () => {
    clearCart();
    setCart([]);
  };

  if (cart.length === 0) return <div>Your cart is empty.</div>;

  return (
    <div>
      <h1>Your Cart</h1>
      <ul>
        {cart.map((item) => (
          <li key={item.id}>
            {item.name}
            <button onClick={() => handleRemove(item.id)}>Remove</button>
          </li>
        ))}
      </ul>
      <button onClick={handleClear}>Clear Cart</button>
    </div>
  );
};

export default CartPage;
