import React, { use, useState } from "react";
import { FaRegEye } from "react-icons/fa6";
import { IoEyeOffOutline } from "react-icons/io5";
import AuthContext from "../context/AuthContext";
import { NavLink, useLocation, useNavigate } from "react-router";
import { toast } from "react-toastify";

const Login = () => {
  const { setloading, signin, signinWthGoogle } = use(AuthContext);
  const [isOk, setisOk] = useState("");
  const [eye, seteye] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const handelloginwithgoogle = (e) => {
    e.preventDefault();
    signinWthGoogle()
      .then(() => {
        toast("successful", {
          style: { backgroundColor: "#9333ea", color: "base" },
          progressStyle: { background: "#c79cff" },
        });
        navigate(location.state || "/");
      })
      .catch(console.log);
  };

  const handellogin = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    if (!email || !password) {
      toast.error("Please fill in all fields");
      setisOk("Please fill in all fields");
      return;
    }

    signin(email, password)
      .then(() => {
        e.target.reset();
        toast.success("successful");
        setisOk("");
        navigate(location.state || "/");
      })
      .catch((error) => {
        setisOk(error.message);
        setloading(false);
        toast.error("Email or password error");
      });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br dark:from-indigo-800 dark:to-indigo-900 from-indigo-100 to-purple-200">
      <form
        onSubmit={handellogin}
        className="w-[450px] bg-base p-8 rounded-2xl shadow-lg space-y-4"
      >
        {/* Email */}
        <div>
          <label className="font-semibold text-base-800">Email</label>
          <div className="mt-2 flex items-center gap-2">
            <input
              type="email"
              name="email"
              placeholder="Enter your Email"
              className="flex-1 text-sm border border-base-300 rounded-lg px-2 py-1 focus:outline-none focus:ring-2 focus:ring-violet-400"
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <label className="font-semibold text-base-800">Password</label>
          <div className="mt-2 flex items-center gap-2 rounded-xl  h-12 ">
            <input
              type={eye ? "text" : "password"}
              name="password"
              placeholder="Enter your Password"
              className="flex-1 text-sm border border-base-300 rounded-lg px-2 py-1 focus:outline-none focus:ring-2 focus:ring-violet-400"
            />
            <button
              type="button"
              onClick={() => seteye(!eye)}
              className="text-base-600"
            >
              {eye ? <IoEyeOffOutline /> : <FaRegEye />}
            </button>
          </div>
        </div>

        {/* Remember / Forgot */}
        <div className="flex justify-between items-center text-sm">
          <label className="flex items-center gap-2">
            <input type="checkbox" />
            Remember me
          </label>
          <NavLink
            to="/forgetpassword"
            className="text-purple-600 hover:underline"
          >
            Forgot password?
          </NavLink>
        </div>

        {isOk && <p className="text-red-600 text-sm">{isOk}</p>}

        {/* Submit */}
        <button className="w-full h-12 bg-primary text-white rounded-xl hover:bg-purple-800 transition">
          Sign In
        </button>

        <p className="text-center text-sm">
          Don't have an account?{" "}
          <NavLink to="/register" className="text-purple-600 font-medium">
            Sign Up
          </NavLink>
        </p>

        <p className="text-center text-base-500 text-sm">Or With</p>

        {/* Google */}
        <button
          onClick={handelloginwithgoogle}
          type="button"
          className="w-full h-12 border rounded-xl flex items-center justify-center gap-2 hover:border-purple-500 transition"
        >
          <img
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            alt="google"
            className="w-5"
          />
          Google
        </button>
      </form>
    </div>
  );
};

export default Login;
