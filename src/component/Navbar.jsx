import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router";
import {
  Search,
  ShoppingCart,
  Heart,
  Bell,
  Menu,
  ChevronDown,
  Globe,
  Home,
  BookOpen,
  LayoutDashboard,
} from "lucide-react";
import LogoButton from "./LogoButton";
import useAuth from "../hooks/useAuth";
import ThemeSwitch from "../themes/ThemeSwitch";
import ThemeButton from "../themes/ThemeButton";

const Navbar = () => {
  const navigate = useNavigate();
  const { user, signoutUser } = useAuth();
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const handelsignoutUser = (e) => {
    e.preventDefault();
    console.log("ok");

    signoutUser()
      .then(() => {})
      .catch((error) => console.log(error));
  };
  return (
    <>
      <nav className="fixed top-0 left-0 right-0 bg-base-200 shadow-md z-50">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <LogoButton></LogoButton>

              {/*  */}
              <div className="hidden md:block ml-8 relative">
                <ThemeSwitch></ThemeSwitch>

                {isCategoriesOpen && (
                  <div
                    onMouseEnter={() => setIsCategoriesOpen(true)}
                    onMouseLeave={() => setIsCategoriesOpen(false)}
                    className="absolute top-full left-0 mt-2 w-64 bg-base rounded-md shadow-lg py-2 border"
                  >
                    <div className="px-4 py-2 text-sm text-base-500">
                      Explore categories...
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Search Bar - Desktop */}
            <div className="hidden md:flex flex-1 max-w-xl mx-8">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Search for anything"
                  className="w-full pl-12 pr-4 py-3 bg-base-100 rounded-full border border-base-300 focus:outline-none focus:border-purple-600 focus:bg-base transition"
                />
                <Search className="absolute left-4 top-3.5 h-5 w-5 text-base-500" />
              </div>
            </div>

            <div className="flex items-center space-x-6">
              <ul className="hidden lg:flex items-center space-x-6 list-none">
                <li>
                  <NavLink
                    to="/"
                    className={({ isActive }) =>
                      `nav-item flex items-center space-x-2 font-semibold transition ${
                        isActive
                          ? "text-purple-600"
                          : "text-base-900  hover:text-purple-600"
                      }`
                    }
                  >
                    <Home size={18} />
                    <span>Home</span>
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/courses"
                    className={({ isActive }) =>
                      `nav-item flex items-center space-x-2 font-semibold transition ${
                        isActive
                          ? "text-purple-600"
                          : "text-base-900 hover:text-purple-600"
                      }`
                    }
                  >
                    <BookOpen size={18} />
                    <span>Courses</span>
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/dashboard"
                    className={({ isActive }) =>
                      `nav-item flex items-center space-x-2 font-semibold transition ${
                        isActive
                          ? "text-purple-600"
                          : "text-base-900 hover:text-purple-600"
                      }`
                    }
                  >
                    <LayoutDashboard size={18} />
                    <span>Dashboard</span>
                  </NavLink>
                </li>
              </ul>

              {/* Icons */}
              <div className="hidden md:flex items-center space-x-4">
                <NavLink to="/cart" className="p-2 hover:bg-base-100 rounded">
                  <ShoppingCart className="h-6 w-6" />
                </NavLink>
                <NavLink
                  to="/wishlist"
                  className="p-2 hover:bg-base-100 rounded"
                >
                  <Heart className="h-6 w-6" />
                </NavLink>
                <NavLink
                  to="/notifications"
                  className="p-2 hover:bg-base-100 rounded relative"
                >
                  <Bell className="h-6 w-6" />
                  <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
                </NavLink>
              </div>

              <div className="hidden md:flex items-center space-x-3">
                {!user && (
                  <div
                    onClick={() => navigate("/login")}
                    className="px-4 py-2 bg-purple-600 text-white font-medium rounded hover:bg-purple-700 transition"
                  >
                    Log in
                  </div>
                )}
              </div>

              {
                <button
                  className={`w-fit ${!user && "hidden"} `}
                  popoverTarget="popover-1"
                  style={{ anchorName: "--anchor-1" }}
                >
                  <div
                    tabIndex={0}
                    role="button"
                    className="btn btn-ghost btn-circle avatar"
                  >
                    <div className="w-10 rounded-full">
                      {user && (
                        <img
                          alt="Tailwind CSS Navbar component"
                          src={user.photoURL}
                        />
                      )}
                      {user && !user.photoURL && (
                        <img
                          alt="Tailwind CSS Navbar component"
                          src={"/profile.png"}
                        />
                      )}
                    </div>
                  </div>
                </button>
              }
              {user && (
                <ul
                  className={`w-fit ${
                    !user && "hidden"
                  } translate-x-[-50%] dropdown menu  rounded-box bg-base-100 shadow-sm`}
                  popover="auto"
                  id="popover-1"
                  style={{ positionAnchor: "--anchor-1" }}
                >
                  {user && (
                    <li>
                      <a>{user.displayName}</a>
                    </li>
                  )}
                  <li>
                    {user ? (
                      <a onClick={handelsignoutUser} className="">
                        Logout{" "}
                      </a>
                    ) : (
                      <NavLink to={"/login"} className={"text-white"}>
                        login
                      </NavLink>
                    )}
                  </li>

                  {!user && (
                    <li>
                      <NavLink to={"/register"} className={"text-white"}>
                        signin
                      </NavLink>
                    </li>
                  )}
                </ul>
              )}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2"
              >
                <Menu className="h-7 w-7" />
              </button>
            </div>
          </div>

          <div className="md:hidden pb-3 px-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search"
                className="w-full pl-10 pr-4 py-2 bg-base-100 rounded-full border border-base-300"
              />
              <Search className="absolute left-3 top-2.5 h-5 w-5 text-base-500" />
            </div>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden bg-base border-t relative">
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute top-2 right-4 text-xl font-bold p-1 rounded hover:bg-gray-200"
              aria-label="Close menu"
            >
              &times;
            </button>
            <div className="px-4 pt-4 space-y-4">
              <ThemeButton></ThemeButton>
            </div>
            <div className="px-4 py-4 space-y-4">
              <NavLink
                to="/"
                className="flex items-center space-x-3 font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Home size={18} />
                <span>Home</span>
              </NavLink>
              <NavLink
                to="/courses"
                className="flex items-center space-x-3 font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <BookOpen size={18} />
                <span>Courses</span>
              </NavLink>
              <NavLink
                to="/dashboard"
                className="flex items-center space-x-3 font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <LayoutDashboard size={18} />
                <span>Dashboard</span>
              </NavLink>

              <div className="flex space-x-4 pt-4">
                {!user && (
                  <NavLink
                    to="/login"
                    className="flex-1 py-2 text-center border border-base-900 rounded font-medium"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Log in
                  </NavLink>
                )}
                <NavLink
                  to="/signup"
                  className="flex-1 py-2 text-center bg-purple-600 text-base rounded font-medium"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Sign up
                </NavLink>
              </div>
            </div>
          </div>
        )}
      </nav>

      <div className="h-20 md:h-16"></div>
    </>
  );
};

export default Navbar;
