import React from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { ChartNoAxesCombined, ChevronRight } from "lucide-react";
const Banner = () => {
  const navigate = useNavigate();
  return (
    <Carousel
      autoPlay={true}
      showStatus={false}
      showThumbs={false}
      infiniteLoop={true}
    >
      <div className="">
        <section className="relative bg-center bg-[url('https://www.shutterstock.com/image-vector/abstract-colorful-background-fluid-shapes-600nw-2395398271.jpg')] bg-cover  bg-no-repeat overflow-hidden  min-md:h-[60vh] dark:bg-[url('https://img.freepik.com/free-vector/gradient-abstract-with-diagonal-lines-background_23-2150527328.jpg?semt=ais_hybrid&w=740&q=80')] max-md:pt-10 py-5 flex w-full    rounded-xl shadow-lg p-5 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative  z-10  mx-auto px-8 text-white flex flex-col md:flex-row gap-12"
          >
            <div className=" flex flex-col text-left justify-center gap-6">
              <h1 className="text-5xl font-extrabold drop-shadow-lg">
                Unlock Your Potential with Premium Courses
              </h1>
              <p className="text-lg drop-shadow-md">
                Join thousands of learners mastering in-demand skills with
                expert-led classes.
              </p>

              <div className="flex gap-6">
                <button
                  onClick={() => navigate("/courses")}
                  className="btn   btn-primary"
                >
                  Get Started <ChevronRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() => navigate("/courses")}
                  className="btn   btn-primary"
                >
                  Browse Courses <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* <div className="flex flex-wrap gap-4 mt-8">
                <div className="flex items-center gap-2 bg-yellow-200 text-yellow-800 rounded-full px-4 py-2 font-semibold">
                  <Star className="w-5 h-5" />
                  4.8 (500K+ ratings)
                </div>
                <div className="flex items-center gap-2 bg-blue-200 text-blue-800 rounded-full px-4 py-2 font-semibold">
                  <Clock className="w-5 h-5" />
                  1500+ Hours of Content
                </div>
                <div className="flex items-center gap-2 bg-purple-200 text-purple-800 rounded-full px-4 py-2 font-semibold">
                  <Crown className="w-5 h-5" />
                  Premium Quality
                </div>
              </div> */}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className=" relative w-full h-full max-[700px]:hidden "
          >
            {" "}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <ChartNoAxesCombined className="backdrop-blur-md text-[#a3daff] translate-x-full -rotate-10 size-70" />
            </motion.div>
            <img
              src="https://frontends.udemycdn.com/staticx/udemy/images/career-accelerators/careers/machine-learning-engineer/machine-learning-engineer-person.png"
              alt=""
              className="absolute bottom-0 right-0 object-contain translate-x-10 size-150 translate-y-60"
            />
          </motion.div>
        </section>
      </div>
      <div className="">
        <section className="relative bg-center bg-cover  bg-no-repeat overflow-hidden  min-md:h-[60vh] bg-[url('https://img.freepik.com/free-vector/gradient-abstract-with-diagonal-lines-background_23-2150527328.jpg?semt=ais_hybrid&w=740&q=80')] max-md:pt-10 py-5 flex w-full    rounded-xl shadow-lg p-5 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative  z-10  mx-auto px-8 text-white flex flex-col md:flex-row gap-12"
          >
            <div className=" flex flex-col text-left justify-center gap-6">
              <h1 className="text-5xl  font-extrabold drop-shadow-lg">
                Unlock Your Potential with Premium Courses
              </h1>
              <p className="text-lg drop-shadow-md">
                Join thousands of learners mastering in-demand skills with
                expert-led classes.
              </p>

              <div className="flex gap-6">
                <button
                  onClick={() => navigate("/courses")}
                  className="btn   btn-primary"
                >
                  Get Started <ChevronRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() => navigate("/courses")}
                  className="btn   btn-primary"
                >
                  Browse Courses <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* <div className="flex flex-wrap gap-4 mt-8">
                <div className="flex items-center gap-2 bg-yellow-200 text-yellow-800 rounded-full px-4 py-2 font-semibold">
                  <Star className="w-5 h-5" />
                  4.8 (500K+ ratings)
                </div>
                <div className="flex items-center gap-2 bg-blue-200 text-blue-800 rounded-full px-4 py-2 font-semibold">
                  <Clock className="w-5 h-5" />
                  1500+ Hours of Content
                </div>
                <div className="flex items-center gap-2 bg-purple-200 text-purple-800 rounded-full px-4 py-2 font-semibold">
                  <Crown className="w-5 h-5" />
                  Premium Quality
                </div>
              </div> */}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className=" relative w-full h-full max-[700px]:hidden "
          >
            {" "}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <ChartNoAxesCombined className="backdrop-blur-md text-[#a3daff] translate-x-full -rotate-10 size-70" />
            </motion.div>
            <img
              src="https://frontends.udemycdn.com/staticx/udemy/images/career-accelerators/careers/machine-learning-engineer/machine-learning-engineer-person.png"
              alt=""
              className="absolute bottom-0 right-0 object-contain translate-x-10 size-150 translate-y-60"
            />
          </motion.div>
        </section>
      </div>
    </Carousel>
  );
};

export default Banner;
