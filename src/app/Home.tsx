import Herosection from "../components/Herosection";
import Bestseller from "../components/Bestseller";
import SocialPage from "../components/SocialPage";
import NewSection from "../components/NewSection";

const Home = () => {
  return (
    <div>
      <Herosection />

      <div className="flex flex-col justify-center items-center p-10 gap-3">
        <h1 className="text-2xl ">
          Welcome to Candles Creations, a celebration of "Selfless Service"
        </h1>
        <p className="max-w-6xl text-center  text-lg">
          Discover Candles Creations’s luxury candles; hand-poured with natural
          soy wax and clean, long-lasting fragrances. Each candle is designed to
          fill your space with peace, warmth, and the essence of mindful living.
        </p>
      </div>
      <Bestseller />
      {/* <NewSection /> */}
      <SocialPage />
    </div>
  );
};

export default Home;
