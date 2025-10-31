import { useState } from "react";
import { CognitoUser } from "amazon-cognito-identity-js";
import CognitoUserPool from "../../cognito";

const ConfirmSignUp = ({ email, onSuccess }) => {
  const [code, setCode] = useState("");
  const [apiError, setApiError] = useState("");

  const handleConfirm = (e) => {
    e.preventDefault();

    const user = new CognitoUser({
      Username: email,
      Pool: CognitoUserPool,
    });

    user.confirmRegistration(code, true, (err, result) => {
      if (err) {
        setApiError(err.message || JSON.stringify(err));
      } else {
        onSuccess(); // switch to login form after confirmation
      }
    });
  };

  return (
    <form onSubmit={handleConfirm} className="flex flex-col space-y-4">
      <input
        type="text"
        placeholder="Enter Verification Code"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        className="p-2 focus:outline-none rounded-md"
        required
      />
      <button type="submit" className="text-primary text-md font-semibold">
        Confirm Sign Up
      </button>
      {apiError && <p className="text-red-500">{apiError}</p>}
    </form>
  );
};

export default ConfirmSignUp;
