import Cookies from "js-cookie";
import { jwtDecode } from "jwt-decode";
import ChefWelcomeBanner from "../ChefWelcomeBanner";
import ChefDashboard from "../ChefDashboard";

const ChefWorkspace = () => {
  const token = Cookies.get("jwttoken");

  const isTokenValid = (token) => {
    if (!token) return false;

    try {
      const decoded = jwtDecode(token);
      const currentTime = Date.now() / 1000; // convert ms → seconds

      // Check expiry
      if (decoded.exp && decoded.exp < currentTime) {
        Cookies.remove("jwttoken"); // remove expired token
        return false;
      }
      return true;
    } catch (err) {
      Cookies.remove("jwttoken"); // invalid token format
      return false;
    }
  };

  const valid = isTokenValid(token);

  return (
    <div className="flex-1">
      {valid ? <ChefDashboard /> : <ChefWelcomeBanner />}
    </div>
  );
};

export default ChefWorkspace;
