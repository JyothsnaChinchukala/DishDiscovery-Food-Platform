import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import Cookies from "js-cookie";
import { jwtDecode } from "jwt-decode";

const NavBar = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const safeDecode = (token) => {
    if (typeof token !== "string" || token.trim() === "") return null;
    try {
      return jwtDecode(token);
    } catch (err) {
      console.warn("Invalid token, removing cookie:", err);
      Cookies.remove("jwttoken");
      return null;
    }
  };

  const handleLogout = () => {
    Cookies.remove("jwttoken");
    navigate("/login");
  };

  const token = Cookies.get("jwttoken");
  const decoded = safeDecode(token);
  const username = decoded?.name || "";

  return (
    <nav className="fixed top-0 left-0 opacity-0 animate-fadeIn w-full bg-white/70 backdrop-blur-md shadow-md z-50 flex flex-row justify-between items-center p-5">
      <Link to="/">
        <h1 className="text-primary font-montserrat font-bold text-2xl cursor-pointer transform transition duration-100 hover:scale-110 hover:z-20">
          DishDiscovery
        </h1>
      </Link>
      {/* Desktop Nav */}
      <div className="text-md flex-row justify-end items-center space-x-20 hidden xl:flex">
        <Link to="/">
          <h1 className="hover:border-b hover:border-primary hover:scale-110 transition duration-100 cursor-pointer text-lg font-bold">
            Home
          </h1>
        </Link>
        <Link to="/chefPortal">
          <h1 className="hover:border-b hover:border-primary hover:scale-110 transition duration-100 cursor-pointer text-lg font-bold">
            Chef Portal
          </h1>
        </Link>
        <Link to="/cart">
          <h1 className="hover:border-b hover:border-primary hover:scale-110 transition duration-100 cursor-pointer text-lg font-bold">
            Cart
          </h1>
        </Link>
        {username ? (
          <div className="flex items-center space-x-4">
            <h1 className="text-primary font-bold text-lg">
              {`Hello, ${username}`}
            </h1>
            <button
              onClick={handleLogout}
              className="bg-primary p-2 text-white rounded-lg hover:scale-110 transition duration-100 cursor-pointer text-sm font-bold"
            >
              Logout
            </button>
          </div>
        ) : (
          <Link to="/login">
            <button className="bg-primary p-3 text-white rounded-md hover:border-b hover:border-primary hover:scale-110 transition duration-100 cursor-pointer text-lg font-bold">
              Login/SignUp
            </button>
          </Link>
        )}
      </div>
      {/* Hamburger Icon for Mobile */}
      <div
        className={`xl:hidden flex flex-col justify-center items-center w-10 h-10 cursor-pointer transition-transform duration-300 z-50 ${
          open ? "rotate-90" : ""
        }`}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span
          className={`block h-1 w-8 bg-primary rounded transition-all duration-300 mb-1 ${
            open ? "rotate-45 translate-y-2" : ""
          }`}
        ></span>
        <span
          className={`block h-1 w-8 bg-primary rounded transition-all duration-300 mb-1 ${
            open ? "opacity-0" : ""
          }`}
        ></span>
        <span
          className={`block h-1 w-8 bg-primary rounded transition-all duration-300 ${
            open ? "-rotate-45 -translate-y-2" : ""
          }`}
        ></span>
      </div>
      {/* Mobile View Nav Items*/}
      <div
        className={`${
          open ? "absolute" : "hidden"
        } top-0 left-0 right-0 h-auto flex flex-col justify-center items-center bg-white space-y-8 p-6 pt-10 z-10`}
      >
        <Link to="/">
          <h1 className="hover:border-b hover:border-primary hover:scale-110 transition duration-100 cursor-pointer text-lg font-bold">
            Home
          </h1>
        </Link>
        <Link to="/chefPortal">
          <h1 className="hover:border-b hover:border-primary hover:scale-110 transition duration-100 cursor-pointer text-lg font-bold">
            Chef Portal
          </h1>
        </Link>
        <Link to="/cart">
          <h1 className="hover:border-b hover:border-primary hover:scale-110 transition duration-100 cursor-pointer text-lg font-bold">
            Cart
          </h1>
        </Link>
        {username ? (
          <div className="flex flex-col items-center space-y-4">
            <h1 className="text-primary font-bold text-lg">
              {`Hello, ${username}`}
            </h1>
            <button
              onClick={handleLogout}
              className="bg-primary p-2 text-white rounded-md hover:scale-110 transition duration-100 cursor-pointer text-lg font-bold"
            >
              Logout
            </button>
          </div>
        ) : (
          <Link to="/login">
            <h1 className="bg-primary p-3 text-white rounded-md hover:border-b hover:border-primary hover:scale-110 transition duration-100 cursor-pointer text-lg font-bold ">
              Login/SignUp
            </h1>
          </Link>
        )}
      </div>
    </nav>
  );
};

export default NavBar;
