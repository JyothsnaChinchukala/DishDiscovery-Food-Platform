import React from "react";

const CartContext = React.createContext({
  filteredList: [],
  updateFilteredList: () => {},
  cartList: [],
  updateCartList: () => {},
});

export default CartContext;
