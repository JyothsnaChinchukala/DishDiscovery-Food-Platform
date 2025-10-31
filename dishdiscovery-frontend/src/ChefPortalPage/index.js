import FooterSection from "../FooterSection";
import NavBar from "../NavBar";
import ChefWorkspace from "./ChefWorkspace";

const ChefPortal = () => (
  <div className="opacity-0 animate-fadeIn font-sans text-primary min-h-screen min-w-screen bg-gradient-to-br from-primary via-blue-200 to-login bg-cover bg-no-repeat p-10 pb-0 flex flex-col space-y-20">
    <NavBar />
    <ChefWorkspace />
    <FooterSection />
  </div>
);

export default ChefPortal;
