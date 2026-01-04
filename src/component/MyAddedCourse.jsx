import React, { use, useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import AuthContext from "../context/AuthContext";
import MyCourseCard from "./MyCourseCard";
import useAxios from "./useAxios";
import Loading from "./Loading";

const MyAddedCourse = () => {
  const { user } = use(AuthContext);
  // const loadeddata = useLoaderData();
  // const [courses, setCourses] = useState([]);
  const axios = useAxios();
  const [courses, setCourses] = useState([]);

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
              {courses
                .filter((a) => a.instructor.email == user.email)
                .map((course, i) => (
                  <MyCourseCard
                    courses={courses}
                    setCourses={setCourses}
                    key={course._id}
                    course={course}
                    i={i}
                  ></MyCourseCard>
                ))}
            </tbody>
          </table>
        </div>
        {!courses.length > 0 && <Loading></Loading>}
      </div>
    </div>
  );
};

export default MyAddedCourse;
