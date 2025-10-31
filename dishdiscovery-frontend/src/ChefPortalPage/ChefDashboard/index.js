// import { v4 as uuidv4 } from "uuid";
import {
  // getUserName,
  getChefItems,
  postChefItem,
  editChefItem,
  deleteChefItem,
} from "../../api/chefPortal.js";
import { useState, useEffect, useRef } from "react";
import Cookies from "js-cookie";
import { jwtDecode } from "jwt-decode";

const initialFormState = {
  name: "",
  price: "",
  type: "veg",
  description: "",
  imageUrl: null,
};

const apiStatusVar = {
  Loading: "loading",
  success: "success",
  failure: "failure",
  initialState: "",
};

const ChefDashboard = () => {
  const [apiStatus, setApiStatus] = useState(apiStatusVar.initialState);
  const [form, setForm] = useState(initialFormState);
  const photoInputRef = useRef(null);
  const detailsForm = useRef(null);
  const chefBoard = useRef(null);
  const [editId, setEditId] = useState("");
  const [allDishes, setAllDishes] = useState([]);
  const [showFull, setShowFull] = useState(false);
  const token = Cookies.get("jwttoken");
  const decoded = jwtDecode(token);
  const username = decoded.name;

  const getAllItems = async () => {
    try {
      const response = await getChefItems();
      if (response.ok) {
        const data = await response.json();
        setAllDishes(data);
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
    getAllItems();
  }, []);

  const validateUserInput = async () => {
    const { name, price, type, description, imageUrl } = form;
    let response;

    if (!name || !price || !type || !description || !imageUrl) {
      alert("Please enter all the mandatory fields!");
      return;
    } else {
      if (editId) {
        //Edit Mode
        response = await editChefItem(form, editId);
      } else {
        // Add Mode
        response = await postChefItem(form);
      }
      if (response.ok) {
        await response.json();
        getAllItems(); //refresh ui with latest data
        setForm(initialFormState);
        setEditId(null);
        if (photoInputRef.current) photoInputRef.current.value = null;
        if (chefBoard.current) {
          chefBoard.current.scrollIntoView({ behavior: "smooth" });
        }
      } else {
        console.error("Add item failed:", response.status);
      }
    }
  };

  const onSubmitDish = async (e) => {
    e.preventDefault();
    validateUserInput();
  };

  const onClickDelete = async (id) => {
    const filteredAllDishes = allDishes.filter((each) => each.id !== id);
    const response = await deleteChefItem(id);
    if (response.ok) {
      setAllDishes(filteredAllDishes);
      setForm(initialFormState);
    } else {
      console.error("Add item failed:", response.status);
    }
  };

  const onClickEdit = (id) => {
    const dishToEdit = allDishes.find((each) => each.id === id);
    setForm({ ...dishToEdit });
    setEditId(id);
    if (detailsForm.current) {
      detailsForm.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  const displayAllDishes = () => {
    if (allDishes.length >= 1) {
      return (
        <ul
          ref={chefBoard}
          className="w-full grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-3"
        >
          {allDishes.map((item) => (
            <li
              key={item.id}
              className="ml-0 bg-white/50 rounded-md p-3 flex flex-col justify-center items-center shadow-md transition transform duration-110 hover:scale-105"
            >
              <div>
                <img
                  src={`${item.imageUrl}`}
                  alt={item.name}
                  className="w-48 h-48 rounded-md object-cover"
                />
              </div>
              <h1 className="text-xs text-center md:text-lg font-bold p-3">
                {item.name}
              </h1>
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
              <div className="flex flex-col space-y-2 md:space-y-0 md:flex-row w-full mt-2 justify-center items-center md:justify-between md:space-x-4">
                <button
                  type="button"
                  className="bg-primary p-3 w-full md:w-[100px] text-white rounded-md  text-lg font-bold px-5"
                  onClick={() => onClickEdit(item.id)}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="bg-primary p-3 w-full md:w-[100px] text-white rounded-md cursor-pointer text-lg font-bold"
                  onClick={() => onClickDelete(item.id)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      );
    }
  };

  const onChefListApiFailure = () => (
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

  const onChefListApiLoading = () => (
    <div className="flex flex-col justify-center items-center h-screen">
      <div className="animate-spin rounded-full h-10 w-10 border-t-4 border-green-500 border-solid"></div>
      <p className="mt-2 text-gray-600">Loading...</p>
    </div>
  );

  const getApiFetchChefList = () => {
    switch (apiStatus) {
      case "success":
        return displayAllDishes();
      case "failure":
        return onChefListApiFailure();
      case "loading":
        return onChefListApiLoading();
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col items-start justify-center">
      <h1 className="text-xl text-white font-semibold">Welcome {username}!</h1>
      <form
        id="detailsForm"
        ref={detailsForm}
        onSubmit={onSubmitDish}
        className="w-full md:w-2/3 mt-6 flex flex-col justify-start items-center md:items-start space-y-4 bg-white/60 backdrop-blur-md rounded-xl shadow-2xl p-4 md:p-10 xl:p-15"
      >
        <h1 className="text-2xl font-semibold">Add New Dish</h1>
        <div className="w-full flex flex-col">
          <label htmlFor="dishName" className="text-md">
            Dish Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="dishName"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            value={form.name}
            className="cursor-pointer border-b border-gray-800 bg-transparent py-1 w-full md:w-2/3 placeholder:italic placeholder:text-gray-400 focus:outline-none"
            placeholder="Enter dish name"
          />
        </div>
        <div className="w-full flex flex-col">
          <label htmlFor="price" className="text-md">
            Enter Price <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            id="price"
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            value={form.price}
            className="cursor-pointer border-b border-gray-800 bg-transparent py-1 w-full md:w-2/3 placeholder:italic placeholder:text-gray-400 focus:outline-none"
            placeholder="Enter price"
          />
        </div>
        <div className="w-full flex flex-col">
          <label htmlFor="type" className="text-md">
            Select Type <span className="text-red-500">*</span>
          </label>
          <select
            id="type"
            onChange={(e) => setForm({ ...form, type: e.target.value })}
            value={form.type}
            className="cursor-pointer border-b border-gray-800 bg-transparent py-1 w-full md:w-2/3 placeholder:italic placeholder:text-gray-400 focus:outline-none"
            placeholder="Select Veg/Non-Veg"
          >
            <option
              className="text-md text-gray-400 focus:outline-none"
              value="veg"
            >
              Veg
            </option>
            <option
              className="text-md text-gray-400 focus:outline-none"
              value="nonVeg"
            >
              Non-Veg
            </option>
          </select>
        </div>
        <div className="w-full flex flex-col">
          <label htmlFor="description" className="text-md">
            Enter Description <span className="text-red-500">*</span>
          </label>
          <textarea
            type="text"
            id="description"
            maxLength="100"
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            value={form.description}
            className="cursor-pointer border-b border-gray-800 bg-transparent py-1 w-full md:w-2/3 placeholder:italic placeholder:text-gray-400 focus:outline-none"
            placeholder="Enter description"
          />
          <p className="text-sm text-gray-500">
            {form.description.length}/100 characters
          </p>
        </div>
        <div className="w-full flex flex-col">
          <label htmlFor="photo" className="text-md">
            Upload Photo <span className="text-red-500">*</span>
          </label>
          <input
            type="file"
            accept="image/*"
            id="photo"
            onChange={(e) => setForm({ ...form, imageUrl: e.target.files[0] })}
            ref={photoInputRef}
            className="cursor-pointer border-b border-gray-800 bg-transparent py-1 w-full md:w-2/3 focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="bg-primary p-3 text-white rounded-md hover:border-b hover:border-primary hover:scale-110 transition duration-100 cursor-pointer text-lg font-bold"
        >
          {editId ? "Update" : "Submit"}
        </button>
      </form>
      <div className="mb-6">
        <h2 className="text-2xl xl:text-3xl text-center md:text-left font-bold text-gray-800 mt-10">
          Your Kitchen Dashboard
        </h2>
        <p className="text-gray-600 text-md text-center md:text-left">
          Add new items to your list of creations and manage your dishes here.
        </p>
      </div>
      {getApiFetchChefList()}
    </div>
  );
};

export default ChefDashboard;
