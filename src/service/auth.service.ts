export const userRegister = async (data: any) => {
  console.log("email", data);
  try {
    const res = await fetch("http://localhost:3000/api/auth/register?", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const responeData = await res.json();
    return responeData;
  } catch (error) {
    console.log("error", error);
  }
};

export const userLogin = async (data: any) => {
  console.log("email", data);
  try {
    const res = await fetch("http://localhost:3000/api/auth/login?", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const responeData = await res.json();
    return responeData;
  } catch (error) {
    console.log("error", error);
  }
};

export const registerOtpVerify = async (data: any) => {
  try {
    const res = await fetch("http://localhost:3000/api/auth/otp-verify", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    const resData = res.json();
    return resData;
  } catch (error) {
    console.log("error", error);
  }
};

export const loginOtpVerify = async (data: any) => {
  try {
    const res = await fetch("http://localhost:3000/api/login-otp-verify", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    const resData = res.json();
    return resData;
  } catch (error) {
    console.log("error", error);
  }
};

const tokenn = localStorage.getItem("token");

export const getUserData = async () => {
  try {
    const res = await fetch("http://localhost:3000/api/user-data", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${tokenn}`,
        "X-Login-Source": "web",
      },
    });
    const resData = res.json();

    console.log(resData);
    return resData;
  } catch (error) {
    console.log("error", error);
  }
};
