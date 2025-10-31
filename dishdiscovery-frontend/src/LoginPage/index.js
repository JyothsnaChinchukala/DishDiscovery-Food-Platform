import LoginPageImage from "./LoginPageImage";
import LoginFormDetails from "./LoginIntroPage";

const LoginPage = () => {
  return (
    <div className="opacity-0 animate-fadeIn min-h-screen min-w-screen flex justify-center items-center p-4 bg-gradient-to-br from-primary via-blue-200 to-login bg-cover bg-no-repeat">
      <div className="max-w-6xl h-auto mx-auto bg-white/30 backdrop-blur-md rounded-2xl flex flex-col space-y-4 md:flex-row justify-center items-center xl:space-x-4 md:space-y-0 p-4 lg:p-10 shadow-2xl">
        <LoginPageImage />
        <LoginFormDetails />
      </div>
    </div>
  );
};

export default LoginPage;
