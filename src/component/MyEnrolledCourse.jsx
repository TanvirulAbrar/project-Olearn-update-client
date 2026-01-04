import React, { use, useEffect, useState } from "react";

import { motion } from "motion/react";
import AuthContext from "../context/AuthContext";
import MyEnrolledCard from "./MyEnrolledCard";
import { useLoaderData } from "react-router";
import useAxios from "./useAxios";
import Loading from "./Loading";

const MyEnrolledCourse = () => {
  const { user, enroll, enrollid, setenroll } = use(AuthContext);
  //  const data = enroll.filter((a) => a == course._id);
  // const loadeddata = useLoaderData();
  const axios = useAxios();
  const [courses, setCourses] = useState([]);
  const [coursesa, setCoursesa] = useState([]);

  useEffect(() => {
    if (courses.length > 0) {
      return;
    }
    axios
      .get("/courses")
      .then((res) => {
        setCourses(res.data);
      })
      .catch((err) => console.error(err));
  }, []);
  useEffect(() => {
    if (courses && enroll) {
      setCoursesa(courses.filter((a) => enroll?.includes(a._id)));
    }
  }, [enroll, courses]);
  return (
    <div>
      <div className="flex flex-wrap w-full max-w-[1440px] mx-auto">
        <div className="overflow-x-auto w-full">
          <table className="table table-zebra">
            {/* head */}
            <thead>
              <tr>
                <th>No.</th>
                <th>Img</th>
                <th>Name</th>
                <th>Tag</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {coursesa.map((course, i) => (
                <MyEnrolledCard
                  courses={courses}
                  setCourses={setCourses}
                  key={course._id}
                  course={course}
                  i={i}
                ></MyEnrolledCard>
              ))}
            </tbody>
          </table>
        </div>
        {!courses.length > 0 && <Loading></Loading>}
      </div>
    </div>
  );
};

export default MyEnrolledCourse;
