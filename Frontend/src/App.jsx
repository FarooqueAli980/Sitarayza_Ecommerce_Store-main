import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Shop from './components/Shop';
import ProductDetail from './components/ProductDetail';
import Footer from './components/Footer';
import CartDrawer from './features/cart/CartDrawer';
import Checkout from './components/Checkout';
import OrderDashboard from './components/OrderDashboard';
import Signup from './components/Signup';
import Login from './components/Login';
import ContactForm from './components/ContactForm';
import AnnouncementBar from './components/AnnouncementBar';
import CategoryPage from './components/CategoryPage';
import SearchResults from './components/SearchResults';
import AdminPanel from './components/AdminPanel';

function App() {
  return (
    <>
      <AnnouncementBar/>
      <Navbar
        isAuthenticated={false}
        isAdmin={true}
        onSearch={(q) => console.log("search:", q)}
      />
      <CartDrawer />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/men" element={<CategoryPage category="men" />} />
        <Route path="/women" element={<CategoryPage category="women" />} />
        <Route path="/kids" element={<CategoryPage category="child" />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/checkout" element={<Checkout/>} />
        <Route path="/admin" element={<AdminPanel/>} />
        <Route path="/dashboard" element={<OrderDashboard/>} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path='/contact' element ={<ContactForm/>}/>
      </Routes>
      <Footer />
    </>
  );
}

export default App;
