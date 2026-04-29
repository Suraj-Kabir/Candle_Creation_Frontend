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
import UserPage from "./app/UserPage";
import PrivateRoute from "./routes/PrivateRoute";
import AuthRoute from "./routes/AuthRoute";
import Profile from "./app/Profile";
import Order from "./app/Order";
import { useState } from "react";
import Search from "./components/Search";
import OurStory from "./components/OurStory";

export function AppContant() {
  const [SearchModalOpen, setSearchModalOpen] = useState<boolean>(false);
  const location = useLocation();
  const isHideNav =
    location.pathname.startsWith("/account/login") ||
    location.pathname.startsWith("/account/sign-in") ||
    location.pathname.startsWith("/account/verify-otp") ||
    location.pathname.startsWith("/user/order") ||
    location.pathname.startsWith("/user/profile");
  return (
    <>
      {!isHideNav && <Navbar setSearchModalOpen={setSearchModalOpen} />}

      {SearchModalOpen ? (
        <Search setSearchModalOpen={setSearchModalOpen} />
      ) : (
        <div>
          <Routes>
            <Route path="/" element={<Home />} />

            <Route path="/account" element={<Account />}>
              <Route
                path="login"
                element={
                  <AuthRoute>
                    <Login />
                  </AuthRoute>
                }
              />
              <Route
                path="sign-in"
                element={
                  <AuthRoute>
                    <Signin />
                  </AuthRoute>
                }
              />
              <Route path="verify-otp/:id" element={<OtpVerify />} />
             
            </Route>

            <Route
              path="/user"
              element={
                <PrivateRoute>
                  <UserPage />
                </PrivateRoute>
              }
            >
              <Route
                path="order"
                element={
                  <PrivateRoute>
                    <Order />
                  </PrivateRoute>
                }
              />
              <Route
                path="profile"
                element={
                  <PrivateRoute>
                    <Profile />
                  </PrivateRoute>
                }
              />
            </Route>
            <Route
              path="/products/product-name"
              element={<ProductDetailsPage />}
            />
            <Route path="/contact-us" element={<ContactUs />} />
            <Route path="/our-story" element={<OurStory />} />
            <Route path="/collection" element={<Collection />} />
            <Route path="/cart" element={<CartPage />} />
          </Routes>
          {!isHideNav && <Footer />}
        </div>
      )}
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
