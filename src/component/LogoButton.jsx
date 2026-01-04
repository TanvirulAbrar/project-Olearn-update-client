import React from "react";
import { useNavigate } from "react-router";

const LogoButton = () => {
  const navigate = useNavigate();
  return (
    <div
      onClick={() => navigate("/")}
      className="text-3xl font-bold text-purple-600 hover:text-purple-700 transition"
    >
      Olearn
    </div>
  );
};

export default LogoButton;
