import { useState } from "react";
import CognitoUserPool from "../../cognito";
import { CognitoUserAttribute } from "amazon-cognito-identity-js";
//import signUpUser from "../../api/signUp.js";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import ConfirmSignUp from "./ConfirmSignUp";

const RegisterForm = (props) => {
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userPassword, setUserPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [existsError, setExistsError] = useState(false);
  const [apiError, setApiError] = useState("");
  const [showConfirm, setShowConfirm] = useState(false);
  const { setShowLoginForm } = props;

  const validateSignUpForm = () => {
    if (!userEmail || !userPassword || !userName) {
      setExistsError((prev) => !prev);
      return;
    }
    setExistsError(false);
    return;
  };

  const onSubmitSignUp = async (e) => {
    e.preventDefault();
    validateSignUpForm();

    if (!userName || !userEmail || !userPassword) return;

    const attributeList = [
      new CognitoUserAttribute({ Name: "email", Value: userEmail }),
      new CognitoUserAttribute({ Name: "name", Value: userName }),
    ];

    CognitoUserPool.signUp(
      userEmail,
      userPassword,
      attributeList,
      null,
      (err, result) => {
        if (err) {
          setApiError(err.message || JSON.stringify(err));
        } else {
          setShowConfirm(true);
        }
      }
    );
  };

  if (showConfirm) {
    return (
      <ConfirmSignUp
        email={userEmail}
        onSuccess={() => setShowLoginForm(true)}
      />
    );
  }
  return (
    <form onSubmit={onSubmitSignUp} className="w-full flex flex-col space-y-4">
      <div>
        <label htmlFor="userName" className="text-primary">
          Full Name<span className="text-red-500">*</span>
        </label>
        <input
          id="userName"
          type="text"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          placeholder="Enter your Full Name"
          className="py-2 w-full border-b border-primary bg-transparent placeholder:text-grey placeholder:text-xs placeholder:italic focus:outline-none"
        />
      </div>
      <div>
        <label htmlFor="userEmail" className="text-primary">
          EMAIL<span className="text-red-500">*</span>
        </label>
        <input
          id="userEmail"
          type="email"
          value={userEmail}
          onChange={(e) => setUserEmail(e.target.value)}
          placeholder="Enter your Email"
          className="py-2 w-full border-b border-primary bg-transparent placeholder:text-grey placeholder:text-xs placeholder:italic focus:outline-none"
        />
      </div>
      <div>
        <label htmlFor="userPassword" className="text-primary">
          PASSWORD<span className="text-red-500">*</span>
        </label>
        <div className="flex flex-row relative">
          <input
            id="userPassword"
            type={showPassword ? "text" : "password"}
            value={userPassword}
            onChange={(e) => setUserPassword(e.target.value)}
            placeholder="Enter your Password"
            className="py-2 w-full border-b border-primary bg-transparent placeholder:text-grey placeholder:text-xs placeholder:italic focus:outline-none"
          />
          <span
            className="absolute right-3 top-3 cursor-pointer"
            onClick={() => setShowPassword((prev) => !prev)}
          >
            {showPassword ? (
              <AiOutlineEyeInvisible className="h-5 w-5 text-primary" />
            ) : (
              <AiOutlineEye className="h-5 w-5 text-primary" />
            )}
          </span>
        </div>
      </div>
      <div>
        <button
          type="submit"
          className="bg-white mt-6 rounded-md p-2 text-primary w-full transition duration-100 cursor-pointer transform hover:scale-105 hover:bg-primary hover:text-white hover:z-10"
        >
          Sign Up
        </button>
        {/* Error message from api call too*/}
        <p
          className={`${existsError ? "text-red-800" : "hidden"} p-1 text-sm `}
        >
          Enter all mandatory fields
        </p>
        <p className="text-red-800 p-1 text-sm">{apiError}</p>
      </div>
    </form>
  );
};

export default RegisterForm;
