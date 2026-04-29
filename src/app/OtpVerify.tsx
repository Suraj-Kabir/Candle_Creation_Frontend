import { Link, useParams } from "react-router-dom";
import Logo from "../assets/Black_Logo.png";
import { registerOtpVerify, userRegister } from "../service/auth.service";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

const OtpVerify = () => {
  const registerState = useSelector(
    (tempData: any) => tempData?.user
  );

  const { id } = useParams()
  const [oTp, setOTp] = useState({
    otp: "",
    email: id
  });

  const [time, setTime] = useState(120);

  useEffect(() => {
    if (time === 0) return;

    const timer = setInterval(() => {
      setTime((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [time]);

  const minutes = Math.floor(time / 60);
  const seconds = time % 60;

  const sendOtp = async () => {
    console.log("data", oTp);
    const res = await registerOtpVerify(oTp);
    console.log("res", res);
  };

  const reSendOtp = async () => {
    try {
      const res = await userRegister(registerState);
      if (res?.success === false) {
        alert(res?.message || "Registration failed");
        return;
      }
      setTime(120);
      alert(res?.message);
    } catch (error) {
      console.error("Registration error:", error);
    }
  };

  return (
    <section className=" text-white bg-gray-50 h-screen flex justify-center items-center">
      <div className="bg-white shadow-[0px_0px_5px_0px_#00000024] w-[500px] p-10 box-border rounded-lg">
        <div className="flex justify-center items-center pb-5">
          <img src={Logo} className="w-54" />
        </div>
        <div className="text-black flex flex-col gap-2">
          <h1
            className="text-black text-2xl font-bold mb-4"
            onClick={() => console.log(registerState)}
          >
            Enter code
          </h1>
          <p className="mb-4">Sent to {registerState.email}</p>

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
          <div>
            {time === 0 ? (
              <button onClick={reSendOtp}>resend otp</button>
            ) : (
              <p>
                {" "}
                {minutes}:{seconds < 10 ? `0${seconds}` : seconds}
              </p>
            )}
          </div>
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
