import { TbHandFingerRight } from "react-icons/tb";
import { Link } from "react-router-dom";
const chefBenefits = [
  {
    id: 1,
    name: "sell dishes",
    imageUrl: "/Images/ChefPortalImgs/welcomeDisplay/sell-dishes.png",
    description:
      "Offer your unique creations directly to customers who crave your special flavors. Turn your culinary talent into real income.",
  },
  {
    id: 2,
    name: "grow brand",
    imageUrl: "/Images/ChefPortalImgs/welcomeDisplay/grow-brand.png",
    description:
      "Build your personal brand as a professional chef. Attract followers and potential clients from around the world.",
  },
  {
    id: 3,
    name: "monetize skills",
    imageUrl: "/Images/ChefPortalImgs/welcomeDisplay/monetize-skills.png",
    description:
      "Offer exclusive experiences, or personalized meals. Generate income from your culinary expertise. Make your passion a sustainable career.",
  },
];

const ChefWelcomeBanner = () => (
  <div>
    <div className="w-full flex flex-col space-y-6 md:flex-row justify-center items-center md:justify-between md:space-y-0 md:space-x-4">
      <div className="order-1 w-full mt-6 md:mt-0 md:max-w-xl xl:w-1/2 flex flex-col justify-start items-center md:items-start space-y-6 bg-white/60 backdrop-blur-md rounded-xl shadow-2xl p-4 py-6 md:p-10 xl:p-20 md:order-0">
        <h1 className="font-bold text-center md:text-left text-lg md:text-4xl">
          Level Up Your Cooking. Inspire the World.
        </h1>
        <p className="text-center text-sm md:text-md text-primary-500 md:text-left max-w-md">
          Turn your cooking skills into opportunity and reach thousands of food
          lovers. Share your flavors, grow your brand, and inspire with every
          dish.
        </p>
        <div className="flex flex-row justify-center items-center">
          <p className="underline italic decoration-yellow-400 decoration-2 md:decoration-4 text-xs md:text-md text-gray-500 text-left max-w-sm">
            Sign in and unlock all the tools to manage your dishes, and chef
            profile.
          </p>
          <TbHandFingerRight />
          <Link to="/login">
            <button
              type="button"
              className="bg-primary p-1 text-white rounded-md  hover:scale-110 transition duration-100 cursor-pointer text-sm font-bold ml-2"
            >
              Login
            </button>
          </Link>
        </div>
      </div>
      <div className="order-0 md:order-1 w-full md:max-w-xl xl:w-1/2">
        <img
          src="/Images/ChefPortalImgs/HeroSection/heroSection.png"
          alt="chefPortalHeroSecImg"
          className="w-full h-[350px] rounded-[200px] md:rounded-[400px] shadow-2xl"
        />
      </div>
    </div>
    <div className="mt-20">
      <h1 className="font-bold text-center text-lg md:text-4xl mt-10">
        Your Culinary Journey Starts Here
      </h1>
      <ul className="grid grid-cols-1 md:grid-cols-3 gap-14 md:gap-4 mt-20">
        {chefBenefits.map((each) => (
          <li
            key={each.id}
            className="relative border border-white-800 shadow-lg rounded-xl p-6 mt-20"
          >
            <img
              src={each.imageUrl}
              alt={each.name}
              className="h-40 w-40 absolute top-[-130px] left-10"
            />
            <p className="text-md font-semibold max-w-md">{each.description}</p>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

export default ChefWelcomeBanner;
