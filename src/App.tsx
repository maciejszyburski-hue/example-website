import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Order from './pages/Order';
import Promotions from './pages/Promotions';
import Locator from './pages/Locator';
import About from './pages/About';
import Reservation from './pages/Reservation';
import { CartProvider } from './context/CartContext';
import CartDrawer from './components/CartDrawer';

export default function App() {
  return (
    <CartProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/order" element={<Order />} />
            <Route path="/promotions" element={<Promotions />} />
            <Route path="/locator" element={<Locator />} />
            <Route path="/about" element={<About />} />
            <Route path="/reservation" element={<Reservation />} />
          </Routes>
          <CartDrawer />
        </Layout>
      </Router>
    </CartProvider>
  );
}
