import Cookies from "js-cookie";
import BASE_URL from "../apiConfig.js";

export const getCartItems = async () => {
  const url = `${BASE_URL}/api/cart/items`;
  const token = Cookies.get("jwttoken");
  console.info("getCartItems token:", token);
  if (!token) {
    // return a fake rejected response shape so callers can handle
    return new Response(JSON.stringify({ message: "No token" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }

  const Options = {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  try {
    const response = await fetch(url, Options);
    const respText = await response
      .clone()
      .text()
      .catch(() => "<no-body>");
    console.info("getCartItems response:", response.status, respText);
    return response;
  } catch (e) {
    console.log("Network error in getCartItems:", e);
    throw e;
  }
};

export const postCartItem = async (food_id, quantity) => {
  const token = Cookies.get("jwttoken");
  console.info("postCartItem token:", token, "payload:", { food_id, quantity });
  if (!token) {
    return new Response(JSON.stringify({ message: "No token" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }

  const userData = {
    food_id,
    quantity,
  };
  console.log(userData);
  try {
    const response = await fetch(`${BASE_URL}/api/cart/items`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });

    const respText = await response
      .clone()
      .text()
      .catch(() => "<no-body>");
    console.info("postCartItem response:", response.status, respText);
    return response;
  } catch (e) {
    console.error("Network error in postChefItem:", e);
    throw e;
  }
};

export const editCartItem = async (id, quantity) => {
  const token = Cookies.get("jwttoken");
  console.info("editCartItem token:", token, "payload:", { id, quantity });
  if (!token) {
    return new Response(JSON.stringify({ message: "No token" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }

  const userData = {
    id,
    quantity,
  };

  try {
    const response = await fetch(`${BASE_URL}/api/cart/items/${id}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });

    const respText = await response
      .clone()
      .text()
      .catch(() => "<no-body>");
    console.info("editCartItem response:", response.status, respText);
    return response;
  } catch (e) {
    console.error("Network error in postChefItem:", e);
    throw e;
  }
};

export const deleteCartItem = async (id) => {
  const token = Cookies.get("jwttoken");
  console.info("deleteCartItem token:", token, "itemId:", id);
  if (!token) {
    return new Response(JSON.stringify({ message: "No token" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }
  try {
    const response = await fetch(`${BASE_URL}/api/cart/items/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const respText = await response
      .clone()
      .text()
      .catch(() => "<no-body>");
    console.info("deleteCartItem response:", response.status, respText);
    return response;
  } catch (e) {
    console.error("Network error in postChefItem:", e);
    throw e;
  }
};
