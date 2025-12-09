import { Link } from "react-router-dom";
import Logo from "../assets/Black_Logo.png";
import { otpVerify } from "../service/auth.service";
import { useState } from "react";


const OtpVerify = () => {
  const data = localStorage.getItem("temp");
  const [oTp, setOTp] = useState({
    firstName: JSON.parse(data || "{}").firstName,
    lastName: JSON.parse(data || "{}").lastName,
    phone: JSON.parse(data || "{}").phone,
    email: JSON.parse(data || "{}").email,
    otp: "",
  });
  const sendOtp = async () => {
    console.log("data", oTp);
    const res = await otpVerify(oTp);
    console.log("res", res);
  };
  return (
    <section className=" text-white bg-gray-50 h-screen flex justify-center items-center">
      <div className="bg-white shadow-[0px_0px_5px_0px_#00000024] w-[500px] p-10 box-border rounded-lg">
        <div className="flex justify-center items-center pb-5">
          <img src={Logo} className="w-54" />
        </div>
        <div className="text-black flex flex-col gap-2">
          <h1 className="text-black text-2xl font-bold mb-4">Enter code</h1>
          <p className="mb-4">Sent to surajkabir09@gmail.com</p>

          <input
            type="text"
            name="otp"
            value={oTp.otp}
            onChange={(e) =>
              setOTp({
                ...oTp,
                otp: e.target.value,
              })
            }
            placeholder="6-digit Code"
            className="border border-gray-300 w-full box-border px-5 py-2"
          />
          <button
            onClick={() => sendOtp()}
            className="block w-full px-5 py-2 border border-gray-300 text-m font-semibold cursor-pointer
                    bg-gray-50
                 
                    
                    "
          >
            Submit
          </button>
          <Link
            to="../login"
            className="text-[14px] text-red-400 hover:underline cursor-pointer"
          >
            Sign in with a different email
          </Link>
        </div>
      </div>
    </section>
  );
};

export default OtpVerify;
