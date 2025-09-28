import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Dashboard from "./pages/frontpages/Dashboard";
import ProductDetail from "./pages/frontpages/ProductDetail";
import Cart from "./pages/frontpages/Cart";
import Checkout from "./pages/frontpages/Checkout";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout/>}>
        <Route index element={<Dashboard/>}/>
        <Route path="product/:id" index element={<ProductDetail/>}/> 
        <Route path="cart" index element={<Cart/>}/>
        <Route path="checkout" index element={<Checkout/>}/>   
      </Route>
    </Routes>
  );
}