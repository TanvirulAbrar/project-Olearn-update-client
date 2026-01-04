import React, { use } from "react";
import { NavLink } from "react-router";
import { toast } from "react-toastify";
import AuthContext from "../context/AuthContext";

const ForgetPassWord = () => {
  const { forgetPassWord } = use(AuthContext);

  const handelForgetPassward = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    toast("Check email");

    forgetPassWord(email)
      .then(() => {})
      .catch((error) => console.log(error));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 to-purple-200">
      <form
        onSubmit={handelForgetPassward}
        className="w-[450px] bg-base p-8 rounded-2xl shadow-lg space-y-4"
      >
        <h2 className="text-2xl font-bold text-center">Forgot Password</h2>

        <p className="text-sm text-base-500 text-center">
          Enter your email and we’ll send you a reset link
        </p>

        {/* Email */}
        <div>
          <label className="font-semibold">Email</label>
          <div className="mt-2 border rounded-xl px-3 h-12 flex items-center focus-within:border-purple-500">
            <input
              type="email"
              name="email"
              placeholder="Enter your Email"
              className="w-full outline-none"
              required
            />
          </div>
        </div>

        {/* Submit */}
        <button className="w-full h-12 bg-primary text-base rounded-xl hover:bg-purple-800 transition">
          Get Email
        </button>

        <p className="text-center text-sm">
          Remember your password?{" "}
          <NavLink to="/login" className="text-primary font-medium">
            Login
          </NavLink>
        </p>
      </form>
    </div>
  );
};

export default ForgetPassWord;
