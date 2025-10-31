import CartContext from "../../ContextAPI/CartContext";
import CartSummary from "../CartSummary";
import { MdDelete } from "react-icons/md";
import { useState, useEffect, useContext } from "react";
import { getCartItems, editCartItem, deleteCartItem } from "../../api/cartPage";

const apiStatusVar = {
  Loading: "loading",
  success: "success",
  failure: "failure",
  initialState: "",
};

const CartDetails = () => {
  const { cartList, updateCartList } = useContext(CartContext);
  const [apiStatus, setApiStatus] = useState(apiStatusVar.initialState);

  const getAllCartItems = async () => {
    try {
      const response = await getCartItems();
      if (response.ok) {
        const data = await response.json();
        updateCartList(data);
        setApiStatus(apiStatusVar.success);
      } else {
        setApiStatus(apiStatusVar.failure);
      }
    } catch {
      setApiStatus(apiStatusVar.failure);
    }
  };

  useEffect(() => {
    setApiStatus(apiStatusVar.Loading);
    getAllCartItems();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const updateQuantity = async (id, count) => {
    if (count >= 1) {
      const response = await editCartItem(id, count);
      if (response.ok) {
        getAllCartItems();
      } else {
        console.log(response);
      }
    }
  };

  const onCartDelete = async (id) => {
    const response = await deleteCartItem(id);
    if (response.ok) {
      getAllCartItems();
    }
  };

  const fetchCartList = () => {
    if (cartList.length >= 1) {
      return (
        <>
          <div className="bg-white/60 backdrop-blur-md rounded-xl shadow-md p-6 space-y-6 w-full md:w-2/3">
            {/* Table Header */}
            <div className="hidden md:grid grid-cols-6 gap-4 font-semibold text-gray-700 border-b pb-2">
              <div className="col-span-3">Product</div>
              <div>Price</div>
              <div>Quantity</div>
              <div>Total Price</div>
            </div>

            {/* Cart Items */}
            <ul>
              {cartList.map((item) => (
                <li
                  key={item.id}
                  className="relative grid grid-cols-1 md:grid-cols-6 gap-4 items-center border-b py-6"
                >
                  {/* Product Info */}
                  <div className="flex col-span-3 items-center gap-4">
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-24 h-24 md:w-32 md:h-32 object-cover rounded-lg"
                    />
                    <div>
                      <p className="text-gray-500 text-xs md:text-sm">
                        {item.type}
                      </p>
                      <h2 className="font-bold text-sm md:text-base">
                        {item.name}
                      </h2>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="text-sm md:text-base font-medium">
                    ${item.price}
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="border px-2 py-1 rounded"
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="border px-2 py-1 rounded"
                    >
                      +
                    </button>
                  </div>

                  {/* Total Price */}
                  <div className="text-yellow-600 font-semibold">
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>
                  <button type="button" onClick={() => onCartDelete(item.id)}>
                    <MdDelete className="absolute md:right-5 top-0 right-0 cursor-pointer" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <CartSummary
            subtotal={cartList.reduce(
              (acc, i) => acc + i.price * i.quantity,
              0
            )}
          />
        </>
      );
    }
  };
  const onCartListApiFailure = () => (
    <div className="flex flex-col justify-center items-center space-y-2 p-6">
      <img
        src="/Images/HomePageImgs/AllFoodItemImgs/foodListApiFailure.jpg"
        alt="failure"
        className="w-full md:w-1/3 rounded-3xl"
      />
      <h1 className="text-md md:text-xl font-bold text-center">
        Oops! Something went wrong
      </h1>
      <p className="text-center text-xs md:text-lg">
        Please refresh the page or try again later.
      </p>
    </div>
  );

  const onCartListApiLoading = () => (
    <div className="flex flex-col justify-center items-center h-screen">
      <div className="animate-spin rounded-full h-10 w-10 border-t-4 border-green-500 border-solid"></div>
      <p className="mt-2 text-gray-600">Loading...</p>
    </div>
  );

  const getApiFetchChefList = () => {
    switch (apiStatus) {
      case "success":
        return fetchCartList();
      case "failure":
        return onCartListApiFailure();
      case "loading":
        return onCartListApiLoading();
      default:
        return null;
    }
  };

  return (
    <div className="flex-1 flex flex-col space-y-10 justify-start items-start">
      <div>
        <h1 className="text-lg md:text-left md:text-3xl font-bold text-white">
          Your Cart
        </h1>
        <p className="text-white">{cartList.length} items in your bag.</p>
      </div>
      {getApiFetchChefList()}
    </div>
  );
};

export default CartDetails;
