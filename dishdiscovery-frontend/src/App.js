import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "./LoginPage";
import HomePage from "./HomePage";
import ChefPortal from "./ChefPortalPage";
import CartContext from "./ContextAPI/CartContext";
import CartPage from "./CartPage";
import ProtectedRoute from "./ProtectedRoute";
import RedirectIfAuth from "./RedirectIfAuth";

const App = () => {
  const [filteredList, setFilteredList] = useState([]);

  const [cartList, setCartList] = useState([]);

  const updateCartList = (cart) => setCartList(cart);
  const updateFilteredList = (list) => setFilteredList(list);

  return (
    <Router>
      <CartContext.Provider
        value={{
          filteredList,
          updateFilteredList,
          cartList,
          updateCartList,
        }}
      >
        <Routes>
          <Route
            path="/login"
            element={
              <RedirectIfAuth>
                <LoginPage />
              </RedirectIfAuth>
            }
          />
          <Route path="/chefPortal" element={<ChefPortal />} />
          <Route path="/" element={<HomePage />} />
          <Route
            path="/cart"
            element={
              <ProtectedRoute>
                <CartPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </CartContext.Provider>
    </Router>
  );
};

export default App;
