import { User } from "lucide-react";
import Logo from "../assets/Black_Logo.png";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { GoPencil } from "react-icons/go";
import { FaAngleDown, FaPlus } from "react-icons/fa";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setApiUserData } from "../store/Reducers/UserSlice";

const UserPage = () => {
  const token = localStorage.getItem("token");
  const dispatch = useDispatch();
  const location = useLocation();
  const isHideNav = location.pathname.startsWith("/user/order");

  useEffect(() => {
    const getUser = async () => {
      try {
        const res = await fetch(`http://localhost:3000/api/user-data`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await res.json();
        dispatch(setApiUserData(data?.user));

        return data;
      } catch (error) {
        throw error;
      }
    };

    getUser();
  }, []);

  const [modal, setModal] = useState(false);

  const menuRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const handleClickOutside = (event: any) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setModal(false);
      }
    };

    const handleScroll = () => {
      setModal(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("scroll", handleScroll, true);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);

      window.removeEventListener("scroll", handleScroll, true);
    };
  }, []);

  const navigate = useNavigate();

  const handlelogout = () => {
    localStorage.removeItem("token");
    navigate("/account/login", { replace: true });
  };

  const userData = useSelector((state: any) => state?.user?.userData ?? null);

  return (
    <div className="bg-gray-50 h-screen">
      <div className="">
        <nav
          className={`bg-white py-6 px-30 text-white sticky w-full top-0 z-10`}
        >
          <ul className="flex flex-row justify-between items-center navbar-container">
            <li className="hidden">Hamburger</li>
            <li className="flex flex-row items-center gap-10">
              <Link to="/">
                <img src={Logo} className="w-38" />
              </Link>
              <div className="flex flex-row items-center gap-4 text-black">
                <Link to="/" className="hover:bg-gray-100 px-3 py-2 rounded-xl">
                  <p>Shop</p>
                </Link>
                <Link
                  to="/user/order"
                  className={`hover:bg-gray-100 px-3 py-2 hover:rounded-xl ${
                    isHideNav && "underline "
                  }`}
                >
                  <p>Order</p>
                </Link>
              </div>
            </li>

            <button
              onClick={() => setModal(!modal)}
              className="flex flex-row items-centera text-black gap-2 hover:bg-gray-100 cursor-pointer rounded-md pl-2 pr-4 py-1"
            >
              <div className="w-8 h-8 overflow-hidden rounded-full object-cover border border-gray-100 flex ">
                <img
                  className="object-cover w-8 h-8 aspect-square"
                  src={userData?.photo}
                  alt="photo"
                />
              </div>

              <div className="flex items-center">
                <FaAngleDown />
              </div>
            </button>
          </ul>
        </nav>

        {modal && (
          <div
            ref={menuRef}
            className="bg-white right-10 w-62 absolute top-24 rounded-md border border-gray-200 p-3 z-10 box-border"
          >
            <div className="flex flex-row items-center gap-3 border-b p-2 border-gray-200">
              <div className="w-8 h-8 overflow-hidden rounded-full object-cover border border-gray-100 flex ">
                <img
                  className="object-cover w-8 h-8 aspect-square"
                  src={userData?.photo}
                  alt="photo"
                />
              </div>

              <div className="flex flex-col justify-start items-start ">
                <p className="text-gray-500">
                  {userData?.firstName} {userData?.lastName}
                </p>
                <p className="text-gray-500 text-sm">{userData?.email}</p>
              </div>
            </div>
            <div className="mt-2 p-2 space-y-1 w-full">
              <div className="p-2 text-gray-700 text-sm hover:bg-gray-100 w-full flex-1 text-start rounded-md cursor-pointer">
                <Link to={"/user/profile"}>Profile</Link>
              </div>

              <button
                onClick={handlelogout}
                className="p-2 text-gray-700 text-sm hover:bg-gray-100 w-full text-start rounded-md cursor-pointer"
              >
                Sign out
              </button>
            </div>
          </div>
        )}
      </div>
      <Outlet />
    </div>
  );
};

export default UserPage;
