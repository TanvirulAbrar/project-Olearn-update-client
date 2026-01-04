import React, { use, useState } from "react";
import AuthContext from "../context/AuthContext";
import { FaRegEye } from "react-icons/fa6";
import { IoEyeOffOutline } from "react-icons/io5";
import { NavLink, useNavigate } from "react-router";
import { toast } from "react-toastify";

const Signin = () => {
  const { creatUser, updateUser, signinWthGoogle } = use(AuthContext);
  const navigate = useNavigate();

  const [eye, seteye] = useState(false);
  const [isOk, setisOk] = useState("");

  const handelValid = (e) => {
    const isValid = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/.test(e.target.value);
    isValid
      ? setisOk("")
      : setisOk(
          "Must contain at least 1 uppercase, 1 lowercase letter and be 6 characters long"
        );
  };

  const handelloginwithgoogle = (e) => {
    e.preventDefault();
    signinWthGoogle()
      .then(() => {
        toast.success("successful");
        navigate("/");
      })
      .catch(console.log);
  };

  const handelRegister = (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const photo = e.target.photo.value;
    const email = e.target.email.value;
    const password = e.target.password.value;

    const isValid = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/.test(password);
    if (!isValid) return;

    creatUser(email, password)
      .then(() => {
        updateUser({ displayName: name, photoURL: photo })
          .then(() => {
            toast.success("successful");
            setisOk("");
            navigate("/");
          })
          .catch(() => setisOk("Profile update failed"));
      })
      .catch((error) => setisOk(error.message));
  };

  return (
    <div className="min-h-screen p-5 flex items-center justify-center bg-gradient-to-br dark:from-indigo-800 dark:to-indigo-900 from-indigo-100 to-purple-200">
      <form
        onSubmit={handelRegister}
        className="w-[450px] bg-base p-8 rounded-2xl shadow-lg space-y-4"
      >
        <h2 className="text-2xl font-bold text-center text-base-800">
          Create Account
        </h2>

        {/* Name */}
        <div>
          <label className="font-semibold text-base-800">Name</label>
          <div className="mt-2 flex items-center gap-2">
            <input
              name="name"
              placeholder="Your Name"
              className="flex-1 text-sm border border-base-300 rounded-lg px-2 py-1 focus:outline-none focus:ring-2 focus:ring-violet-400"
            />
          </div>
        </div>

        {/* Photo URL */}
        <div>
          <label className="font-semibold text-base-800">Photo URL</label>
          <div className="mt-2 flex items-center gap-2">
            <input
              name="photo"
              placeholder="Photo URL"
              className="flex-1 text-sm border border-base-300 rounded-lg px-2 py-1 focus:outline-none focus:ring-2 focus:ring-violet-400"
            />
          </div>
        </div>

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
          <div className="mt-2 flex items-center gap-2 rounded-xl h-12">
            <input
              type={eye ? "text" : "password"}
              name="password"
              placeholder="Enter your Password"
              onChange={handelValid}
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

        {isOk && <p className="text-red-600 text-sm">{isOk}</p>}

        {/* Submit */}
        <button className="w-full h-12 bg-primary text-white rounded-xl hover:bg-purple-800 transition">
          Register
        </button>

        <p className="text-center text-sm">
          Already have an account?{" "}
          <NavLink to="/login" className="text-purple-600 font-medium">
            Login
          </NavLink>
        </p>

        <p className="text-center text-base-500 text-sm">Or With</p>

        {/* Google */}
        <button
          type="button"
          onClick={handelloginwithgoogle}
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

export default Signin;
