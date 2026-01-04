import React, { use } from "react";
import { NavLink } from "react-router";
import { toast } from "react-toastify";
import AuthContext from "../context/AuthContext";
import Swal from "sweetalert2";
import { addressOfServer } from "./address";
import { FaEdit } from "react-icons/fa";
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
  SquarePen,
  Eye,
  Trash2,
} from "lucide-react";
import axios from "axios";
const MyCourseCard = ({ course, setCourses, courses, i }) => {
  const { _id, title, image, price, category } = course;
  const { user } = use(AuthContext);
  const handeldelete = (event) => {
    event.preventDefault();
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          title: "Deleted!",
          text: "Your file has been deleted.",
          icon: "success",
        });
        axios
          .delete(`${addressOfServer}/courses/${_id}`)
          .then(() => {
            toast.success("Course deleted successfully!");
            setCourses(courses.filter((a) => a._id != course._id));
          })
          .catch((error) => {
            console.error(error);
            toast.error("Server error — please try again later!");
          });
      }
    });
  };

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
        <div className="flex gap-2">
          <NavLink to={`/courses/${_id}`} className="btn btn-square">
            {/* <View className="h-4 w-4" /> */}
            <Eye />
            {/* <span className="max-sm:hidden">view</span> */}
          </NavLink>
          <NavLink to={`/updateCourse/${_id}`} className="btn btn-square">
            <SquarePen />
            {/* <span className="max-sm:hidden">update</span> */}
          </NavLink>
          <div onClick={handeldelete} className="btn btn-square">
            <Trash2 />
            {/* <span className="max-sm:hidden">delete</span> */}
          </div>
        </div>
      </td>
    </tr>
  );
};

export default MyCourseCard;
