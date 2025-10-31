import { useState } from "react";
import { IoArrowBackCircle } from "react-icons/io5";
import LoginForm from "../LoginForm";
import RegisterForm from "../RegisterForm";

const LoginFormDetails = () => {
  const [showLoginForm, setShowLoginForm] = useState(true);

  const onClickSignUp = () => {
    setShowLoginForm((prev) => !prev);
  };

  const onClickBack = () => {
    setShowLoginForm((prev) => !prev);
  };

  return (
    <div className="relative p-6 flex flex-col space-y-8 justify-start items-center md:items-start max-w-sm">
      <h1 className="font-bold text-3xl text-primary max-w-sm text-center md:text-left">
        Welcome To DishDiscovery!
      </h1>
      {showLoginForm ? (
        <LoginForm />
      ) : (
        <RegisterForm setShowLoginForm={setShowLoginForm} />
      )}
      {showLoginForm ? (
        <p className="text-xs text-gray-700 text-center mt-6">
          Don't have an account?{" "}
          <span
            className="text-blue-700 cursor-pointer"
            onClick={onClickSignUp}
          >
            Create here
          </span>
        </p>
      ) : (
        <button type="button" onClick={() => onClickBack()}>
          <IoArrowBackCircle className="absolute top-0 right-0 w-10 h-10 hover:cursor-pointer" />
        </button>
      )}
    </div>
  );
};

export default LoginFormDetails;
