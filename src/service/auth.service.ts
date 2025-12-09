export const userRegister = async (data: any) => {
  console.log("email", data);
  try {
    const res = await fetch("http://localhost:3000/api/register?", {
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

export const otpVerify = async (data: any) => {

  try {
    const res = await fetch("http://localhost:3000/api/otp-verify", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    const resData = res.json()
    return resData
  } catch (error) {
    console.log("error", error);
  }
};
