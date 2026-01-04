import React from "react";
import Loading from "../Loading";
import CourseCard from "../CourseCard";

const PopularCourses = ({ courses }) => {
  return (
    <div>
      <div className="max-w-6xl py-16 mx-auto content-center px-5 ">
        <h2 className="text-3xl text-center font-bold text-base-800 mb-10">
          Popular Courses
        </h2>

        <div className="flex flex-wrap w-fit justify-center mx-auto gap-5">
          {courses
            .filter((a) => a.isFeatured == true)
            .map((course) => (
              <CourseCard key={course._id} course={course}></CourseCard>
            ))}
          {!courses.length > 0 && <Loading></Loading>}
        </div>
      </div>
    </div>
  );
};

export default PopularCourses;
