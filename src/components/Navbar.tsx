import { Search, ShoppingBag, User } from "lucide-react";
import Logo from "../assets/NewLogo.png";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
const Navbar = ({ setSearchModalOpen }:any) => {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <nav
      className={`${
        isScrolled ? "bg-black " : "bg-black/70"
      } p-4 text-white fixed w-full top-0 z-10`}
    >
      <ul className="flex flex-row justify-between items-center navbar-container">
        <li className="hidden">Hamburger</li>
        <li>
          <Link to="/">
            <img src={Logo} className="w-38" />
          </Link>
        </li>
        <li className="flex flex-row gap-8">
          <Link to="/">Home</Link>
          <Link to="/">Candles</Link>
          <Link to="/collection">Collection</Link>
          <Link to="/our-story">Our Story</Link>
          <Link to="/contact-us">Contact us</Link>
        </li>
        <li className="flex flex-row gap-3">
          <Link to="/account/login">
            <User />
          </Link> 
          <button onClick={() => setSearchModalOpen(true)}>
            <Search />
          </button>
          {/* <Link to="/cart">
            <ShoppingBag />
          </Link> */}
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
