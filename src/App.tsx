import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar";
import Home from "./app/Home";
import Footer from "./components/Footer";
import Login from "./app/Login";
import Signin from "./app/Signin";
import Account from "./app/Account";
import OtpVerify from "./app/OtpVerify";
import ProductDetailsPage from "./components/ProductDetailsPage";
import ContactUs from "./components/ContactUs";
import Collection from "./components/Collection";
import CartPage from "./app/CartPage";

export function AppContant() {
  const location = useLocation();
  const isHideNav =
    location.pathname.startsWith("/account/login") ||
    location.pathname.startsWith("/account/sign-in") ||
    location.pathname.startsWith("/account/verify-otp");
  return (
    <>
      {!isHideNav && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/account" element={<Account />}>
          <Route path="login" element={<Login />} />
          <Route path="sign-in" element={<Signin />} />
              <Route path="verify-otp" element={<OtpVerify />} />
        </Route>
        <Route path="/products/product-name" element={<ProductDetailsPage />} />
          <Route path="/contact-us" element={<ContactUs />} />
           <Route path="/collection" element={<Collection />} />
                 <Route path="/cart" element={<CartPage />} />
      </Routes>
      {!isHideNav && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContant />
    </BrowserRouter>
  );
}
