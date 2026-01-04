import React, { useEffect, useState } from "react";
import useAxios from "./useAxios";
import Banner from "./Banner/Banner";
import PopularCourses from "./Popular Courses/PopularCourses";
import TopInstructor from "./Home/TopInstructor";
import WhyChooseUs from "./Home/WhyChooseUs";
const Home = () => {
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
    <div className="">
      <Banner></Banner>
      <PopularCourses courses={courses}></PopularCourses>
      <WhyChooseUs></WhyChooseUs>
      <TopInstructor></TopInstructor>
    </div>
  );
};

export default Home;
