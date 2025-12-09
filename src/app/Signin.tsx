import { Link, useNavigate } from "react-router-dom";
import Logo from "../assets/Black_Logo.png";
import { useState } from "react";
import { userRegister } from "../service/auth.service";

const Signin = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [regitser, setRegitser] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
  });

  const handleInputChange = (e: any) => {
    const { name, value } = e.target;
    setRegitser({
      ...regitser,
      [name]: value,
    });
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const res = await userRegister(regitser);

      if(res?.success === false){
        alert(res?.message || "Registration failed");
        return;
      }
      console.log("user regitser data", res);
      localStorage.setItem("temp", JSON.stringify(res));
      navigate("../verify-otp");
    } catch (error) {
      console.error("Registration error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className=" text-white bg-gray-50 h-screen flex justify-center items-center">
      <div className="bg-white shadow-[0px_0px_5px_0px_#00000024] w-[500px] p-10 box-border rounded-lg">
        <div className="flex justify-center items-center pb-5">
          <img src={Logo} className="w-54" />
        </div>
        <div className="text-black flex flex-col gap-2">
          <h1 className="text-black text-2xl font-bold mb-4">Sign in</h1>
          <p className="mb-4">Choose how you'd like to sign in</p>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              name="firstName"
              onChange={handleInputChange}
              placeholder="First Name"
              className="border border-gray-300 w-full box-border px-5 py-2"
            />
            <input
              type="text"
              name="lastName"
              onChange={handleInputChange}
              placeholder="Last Name"
              className="border border-gray-300 w-full box-border px-5 py-2"
            />
          </div>
          <input
            type="text"
            name="phone"
            onChange={handleInputChange}
            placeholder="Phone Number"
            className="border border-gray-300 w-full box-border px-5 py-2"
          />
          <input
            type="text"
            name="email"
            onChange={handleInputChange}
            placeholder="Email"
            className="border border-gray-300 w-full box-border px-5 py-2"
          />
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="block w-full px-5 py-2 border border-gray-300 text-m font-semibold cursor-pointer
            text-center
                    bg-gray-50"
          >
            {loading ? "Processing..." : "Continue"}
          </button>

          <div className="flex flex-row justify-center items-center gap-2 w-full">
            <div className="flex-1 h-px bg-gray-300"></div>
            or
            <div className="flex-1 h-px bg-gray-300"></div>
          </div>
          <Link
            to="../login"
            className="block w-full px-5 py-2 border border-gray-300 text-m font-semibold cursor-pointer
                    bg-black text-white text-center
                 
                    
                    "
          >
            Login
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Signin;
