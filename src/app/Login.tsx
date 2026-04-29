import { Link } from "react-router-dom";
import Logo from "../assets/Black_Logo.png";
import { userLogin } from "../service/auth.service";
import { useState } from "react";
const Login = () => {
  const [loginData, setLoginData] = useState({
    email: "",
  });

  const Login = async () => {
    console.log(loginData);
    const res = await userLogin(loginData);
    console.log("data", res);
  };
  return (
    <section className=" text-white bg-gray-50 h-screen flex justify-center items-center">
      <div className="bg-white shadow-[0px_0px_5px_0px_#00000024] w-[500px] p-10 box-border rounded-lg">
        <div className="flex justify-center items-center pb-5">
          <img src={Logo} className="w-54" />
        </div>
        <div className="text-black flex flex-col gap-2">
          <h1 className="text-black text-2xl font-bold mb-4">Login</h1>
          <p className="mb-4">Choose how you'd like to logwin</p>
          <input
            onChange={(e) => setLoginData({ email: e.target.value })}
            type="text"
            placeholder="Email"
            className="border border-gray-300 w-full box-border px-5 py-2"
          />
          <Link
            to={`../verify-otp/${loginData.email}`}
            onClick={Login}
            className="block w-full px-5 py-2 border border-gray-300 text-m font-semibold cursor-pointer
            text-center
                    bg-gray-50"
          >
            Continue
          </Link>

          <div className="flex flex-row justify-center items-center gap-2 w-full">
            <div className="flex-1 h-px bg-gray-300"></div>
            or
            <div className="flex-1 h-px bg-gray-300"></div>
          </div>
          <Link
            to="../sign-in"
            className="block w-full px-5 py-2 border border-gray-300 text-m font-semibold cursor-pointer
                    bg-black text-white text-center
                 
                    
                    "
          >
            Sign in
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Login;
