import CognitoUserPool from "../../cognito";
import { CognitoUser, AuthenticationDetails } from "amazon-cognito-identity-js";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import { HiOutlineMail } from "react-icons/hi";
import { RiLockPasswordFill } from "react-icons/ri";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

const LoginForm = () => {
  const [userEmail, setUserEmail] = useState("");
  const [userPassword, setUserPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [existsError, setExistsError] = useState(false);
  const [apiError, setApiError] = useState("");

  const navigate = useNavigate();

  const validateLoginForm = () => {
    if (!userEmail || !userPassword) {
      setExistsError((prev) => !prev);
      return;
    }
    setExistsError(false);
    return;
  };

  const onSubmitLogin = async (e) => {
    e.preventDefault();
    validateLoginForm();

    if (!userEmail || !userPassword) return;

    const user = new CognitoUser({
      Username: userEmail,
      Pool: CognitoUserPool,
    });

    const authDetails = new AuthenticationDetails({
      Username: userEmail,
      Password: userPassword,
    });

    user.authenticateUser(authDetails, {
      onSuccess: (result) => {
        // Tokens
        const idToken = result.getIdToken().getJwtToken();
        const accessToken = result.getAccessToken().getJwtToken();
        const refreshToken = result.getRefreshToken().getToken();

        // save tokens in cookies/localStorage
        Cookies.set("jwttoken", idToken);
        Cookies.set("accessToken", accessToken);
        Cookies.set("refreshToken", refreshToken);

        navigate("/");
      },
      onFailure: (err) => {
        setApiError(err.message || JSON.stringify(err));
      },
    });
  };

  return (
    <form onSubmit={onSubmitLogin} className="w-full flex flex-col space-y-4">
      <div>
        <label htmlFor="userEmail" className="text-primary">
          Email<span className="text-red-500">*</span>
        </label>
        <div className="flex flex-row relative mt-0">
          <HiOutlineMail className="absolute left-3 top-3" />
          <input
            id="userEmail"
            type="email"
            value={userEmail}
            onChange={(e) => setUserEmail(e.target.value)}
            placeholder="Enter your Email"
            className="pl-10 pr-4 py-2 w-full rounded-md shadow-md bg-white placeholder:text-primary placeholder:text-xs placeholder:italic focus:outline-none"
          />
        </div>
      </div>
      <div>
        <label htmlFor="userPassword" className="text-primary">
          Password<span className="text-red-500">*</span>
        </label>
        <div className="flex flex-row relative">
          <RiLockPasswordFill className="absolute left-3 top-3" />
          <input
            id="userPassword"
            type={showPassword ? "text" : "password"}
            value={userPassword}
            onChange={(e) => setUserPassword(e.target.value)}
            placeholder="Enter your Password"
            className="pl-10 pr-10 py-2 w-full rounded-md shadow-md bg-white placeholder:text-primary placeholder:text-xs placeholder:italic focus:outline-none"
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
          onClick={onSubmitLogin}
        >
          Login
        </button>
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

export default LoginForm;
