import { useState, useEffect, useContext } from "react";
import getAllItems from "../../api/homeList";
import { postCartItem } from "../../api/cartPage.js";
import { CiCircleMinus, CiCirclePlus } from "react-icons/ci";
import { FaSearch } from "react-icons/fa";
import CartContext from "../../ContextAPI/CartContext";

const apiStatusVar = {
  Loading: "loading",
  success: "success",
  failure: "failure",
  initialState: "",
};

const HomePageItems = () => {
  const [searchFood, setSearchFood] = useState("");
  const [allFoodItems, setAllFoodItems] = useState([]);
  const [showFull, setShowFull] = useState(false);
  const [selected, setSelected] = useState("");
  const [apiStatus, setApiStatus] = useState(apiStatusVar.initialState);
  const { filteredList, updateFilteredList } = useContext(CartContext);

  const displayAllItems = async (search = "") => {
    try {
      const response = await getAllItems({ search });
      if (response.ok) {
        const data = await response.json();
        setAllFoodItems(data);
        updateFilteredList(data);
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
    displayAllItems();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const searchFoodItem = (e) => {
    const searchValue = e.target.value;
    setSearchFood(searchValue);
  };

  const onPressEnter = (e) => {
    if (e.key === "Enter") {
      onClickSearch();
    }
  };

  const onClickMinus = (id) => {
    const updatedCountList = filteredList.map((each) => {
      if (each.id === id) {
        if (each.quantity > 1) {
          return { ...each, quantity: each.quantity - 1 };
        }
      }
      return each;
    });
    updateFilteredList(updatedCountList);
  };

  const onClickAdd = (id) => {
    const updatedCountList = filteredList.map((each) => {
      if (each.id === id) {
        return { ...each, quantity: each.quantity + 1 };
      }
      return each;
    });
    updateFilteredList(updatedCountList);
  };

  const onClickSearch = () => {
    //New Code
    displayAllItems(searchFood.toLowerCase());
    setSearchFood("");
  };

  const handleFilter = (value) => {
    // toggle filter off when clicking the same value
    if (selected === value) {
      setSelected("");
      updateFilteredList(allFoodItems);
      return;
    }
    setSelected(value);
    // normalize type values stored as boolean, number or string
    const isVeg = (t) =>
      t === true ||
      t === 1 ||
      t === "1" ||
      t === "true" ||
      String(t).toLowerCase() === "true";

    const filteredItems =
      value === "veg"
        ? allFoodItems.filter((item) => isVeg(item.type))
        : allFoodItems.filter((item) => !isVeg(item.type));

    updateFilteredList(filteredItems);
  };

  const onClickAddCart = async (item) => {
    const response = await postCartItem(item.id, item.quantity);
    if (response.ok) {
      await response.json();
    }
  };

  const onFoodListApiSuccess = () => {
    if (filteredList.length >= 1) {
      return (
        <ul className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-3 mt-10">
          {filteredList.map((item) => (
            <li
              key={item.id}
              className="ml-0 bg-white/50 rounded-md p-3 flex flex-col justify-center items-center shadow-md transition transform duration-110 hover:scale-105"
            >
              <div>
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="w-48 h-48 rounded-md object-cover"
                />
              </div>
              <h1 className="text-xs text-center md:text-lg font-bold p-3">
                {item.name}
              </h1>
              <p className="w-full text-xs text-right md:text-lg">
                - By {item.username}
              </p>
              <p className="text-green-800 font-bold pt-0 text-xs md:text-lg">
                ${item.price}{" "}
                <span className="text-primary font-normal">CAD</span>
              </p>
              <p
                className={`text-xs mt-2 text-left md:text-sm text-gray-500 md:text-center max-w-sm ${
                  showFull ? "" : "line-clamp-2"
                }`}
              >
                {item.description}
              </p>
              <button
                className="text-green-800 text-sm mt-1 underline self-end"
                onClick={() => setShowFull(!showFull)}
              >
                {showFull ? "Show less" : "Read more"}
              </button>
              <div className="w-full flex flex-row justify-between items-center md:flex-col md:items-center md:justify-center">
                <div className="w-1/3 md:w-2/3 flex flex-row justify-between items-center space-x-2 mt-1 md:mt-4">
                  <button type="button" onClick={() => onClickMinus(item.id)}>
                    <CiCircleMinus className="w-5 h-5" />
                  </button>
                  <p className="text-sm md:text-lg font-bold">
                    {item.quantity}
                  </p>
                  <button type="button" onClick={() => onClickAdd(item.id)}>
                    <CiCirclePlus className="w-5 h-5" />
                  </button>
                </div>
                <button
                  type="button"
                  className="w-1/3 md:w-2/3 p-2 rounded-md mt-2 cursor-pointer text-sm md:text-lg transition bg-green-800 text-white hover:bg-blue-800"
                  onClick={() => {
                    onClickAddCart(item);
                  }}
                >
                  Add to Cart
                </button>
              </div>
            </li>
          ))}
        </ul>
      );
    }
    return (
      <div className="flex flex-col justify-center items-center">
        <h1 className="text-md md:text-xl font-bold text-center">
          Oops! We couldn’t find any matching dishes.
        </h1>
        <p className="text-center text-xs md:text-lg">Try another food name.</p>
      </div>
    );
  };

  const onFoodListApiFailure = () => (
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

  const onFoodListApiLoading = () => (
    <div className="flex flex-col justify-center items-center h-screen">
      <div className="animate-spin rounded-full h-10 w-10 border-t-4 border-green-500 border-solid"></div>
      <p className="mt-2 text-gray-600">Loading...</p>
    </div>
  );

  const getApiFetchFoodList = () => {
    switch (apiStatus) {
      case "success":
        return onFoodListApiSuccess();
      case "failure":
        return onFoodListApiFailure();
      case "loading":
        return onFoodListApiLoading();
      default:
        return null;
    }
  };

  return (
    <div className="flex-1 bg-transparent">
      <div id="food-section" className="md:mt-80 xl:mt-40">
        <h1 className="text-xl text-center md:text-left md:text-3xl font-bold">
          What Would You Like to Eat Today?
        </h1>
        <div className="flex flex-col md:flex-row justify-between items-center my-4">
          <div className="relative flex flex-row justify-center items-center w-full md:w-1/2 xl:w-1/3">
            <input
              type="text"
              value={searchFood}
              onChange={searchFoodItem}
              onKeyDown={onPressEnter}
              className="w-full p-2 md:p-3 border border-grey-400 placeholder:text-gray-800 placeholder:italic focus:outline-none rounded-md bg-white/50 backdrop-blur-md shadow-lg"
              placeholder="Search your food"
            />
            <button
              type="button"
              onClick={onClickSearch}
              className="absolute right-5"
            >
              <FaSearch />
            </button>
          </div>
          <div className="flex flex-row mt-2 md:mt-0 items-center space-x-2 self-end md:self-center">
            <input
              type="checkbox"
              id="veg"
              className={`accent-green-500 
                ${selected === "veg" || selected === "" ? "cursor-pointer" : ""}
              `}
              checked={selected === "veg"}
              onChange={() => handleFilter("veg")}
            />
            <label htmlFor="veg" className="text-md">
              Veg
            </label>
            <input
              type="checkbox"
              id="nonVeg"
              checked={selected === "nonVeg"}
              onChange={() => handleFilter("nonVeg")}
              className={`accent-red-500 
                ${
                  selected === "nonVeg" || selected === ""
                    ? "cursor-pointer"
                    : ""
                }
              `}
            />
            <label htmlFor="nonVeg" className="text-md">
              NonVeg
            </label>
          </div>
        </div>
        {getApiFetchFoodList()}
      </div>
    </div>
  );
};

export default HomePageItems;
