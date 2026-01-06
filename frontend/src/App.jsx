import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Contact from './pages/Contact';
import Cart from './pages/Cart';
import './App.css';
import Login from './pages/Login';
import Register from './pages/Register';
import { useAuth } from './contexts/AuthContext';
import { readCart, writeCart } from './utils/cart';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    const handleCartChange = () => {
      const stored = readCart(user);
      setCartItems(stored);
    };

    window.addEventListener('cart:changed', handleCartChange);

    
    const stored = readCart(user);
    setCartItems(stored);

    return () => {
      window.removeEventListener('cart:changed', handleCartChange);
    };
  }, [user]);

  const updateCart = (items) => {
    setCartItems(items);
    writeCart(user, items);

    
    if (typeof window !== 'undefined' && window.dispatchEvent) {
      window.dispatchEvent(new Event('cart:changed'));
    }
  };

  const addToCart = (product) => {
    const cart = readCart(user);
    const idx = cart.findIndex((it) => it.productId === product._id);
    if (idx === -1) {
      cart.push({
        id: `${product._id}-${Date.now()}`,
        productId: product._id,
        name: product.prname,
        price: product.prprice,
        image: product.image,
        quantity: 1,
      });
    } else {
      cart[idx].quantity = (cart[idx].quantity || 0) + 1;
    }
    updateCart(cart);
  };

  return (
    <>
      {}
      <Header
        cartCount={cartItems.length}
        onToggleCart={() => setCartOpen(true)}
      />

      {}
      <Routes>
        <Route
          path="/"
          element={<Home updateCart={updateCart} addToCart={addToCart} />}
        />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>

      {}
      {cartOpen && (
        <Cart
          cartItems={cartItems}
          updateCart={updateCart}
          onClose={() => setCartOpen(false)}
        />
      )}

      {}
      <Footer />
    </>
  );
}

export default App;
