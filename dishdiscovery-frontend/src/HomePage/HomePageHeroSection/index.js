import { Link } from "react-router-dom";

const HomePageHeroSection = () => {
  const onFindFood = () => {
    const foodSectionEl = document.getElementById("food-section");
    if (foodSectionEl) {
      foodSectionEl.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <div className="flex flex-col justify-center items-center space-y-4 md:flex-row md:justify-between mt-20">
      <div className="relative ">
        <video
          className="w-full md:w-2/3 object-cover rounded-lg"
          src="/Images/HomePageImgs/HeroSection/heroSection-bg-video.mp4"
          autoPlay
          loop
          muted
        />
        <div className="order-0 w-full mt-6 md:mt-0 md:absolute md:top-40 md:right-10 md:max-w-xl xl:w-1/2 mx-auto flex flex-col justify-start items-center md:items-start space-y-4 bg-white/60 backdrop-blur-md rounded-xl shadow-lg p-4 md:p-10 md:order-1 ">
          <p className="text-center md:text-left text-sm md:text-md">
            A Platform Where Home Cooks Shine
          </p>
          <h1 className="font-bold text-center md:text-left text-lg md:text-4xl">
            Discover Fresh Home-Cooked Meals
          </h1>
          <p className="text-center text-sm md:text-md text-gray-500 md:text-left max-w-md">
            DishDiscovery is a platform where home cooks can share their dishes
            and food lovers can explore and enjoy unique, homemade meals.
          </p>
          <div>
            <button
              type="button"
              onClick={onFindFood}
              className="bg-primary p-3 text-white rounded-md hover:border-b hover:border-primary hover:scale-110 transition duration-100 cursor-pointer text-sm md:text-md font-bold mt-10"
            >
              Find Food
            </button>
          </div>

          <Link to="/chefPortal">
            <button
              type="button"
              className="bg-primary p-3 text-white rounded-md hover:border-b hover:border-primary hover:scale-110 transition duration-100 cursor-pointer text-sm md:text-md font-bold "
            >
              Become a Cook
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};
export default HomePageHeroSection;
