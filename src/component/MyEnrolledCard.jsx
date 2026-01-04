import React, { use } from "react";
import { NavLink } from "react-router";
import { toast } from "react-toastify";
import AuthContext from "../context/AuthContext";
import Swal from "sweetalert2";
import { addressOfServer } from "./address";
import {
  BadgeCheck,
  ChevronRight,
  Crown,
  Star,
  Download,
  DollarSign,
  CircleX,
  FileSliders,
  View,
  Eye,
} from "lucide-react";

const MyEnrolledCard = ({ course, setCourses, courses, i }) => {
  const { _id, title, image, price, category } = course;
  const { user } = use(AuthContext);

  return (
    <tr>
      <th>{i + 1}</th>
      <td>
        <div className="rounded-xl items-center overflow-hidden h-[50px] w-[50px] bg-[#f4f4f4]  ">
          {" "}
          <img
            className="w-full h-full object-cover"
            src={image}
            alt="banner"
          />
        </div>
      </td>
      <td>
        <div className=" items-center  ">
          <div className="mb-0 font-semibold">{title}</div>
        </div>
      </td>
      <td>{category}</td>

      <td>
        <NavLink to={`/courses/${_id}`} className="btn btn-square">
          {/* <View className="h-4 w-4" /> */}
          <Eye />
          {/* <span className="max-sm:hidden">view</span> */}
        </NavLink>
      </td>
    </tr>
  );
};

export default MyEnrolledCard;
