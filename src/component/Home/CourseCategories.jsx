import React from "react";
import { Link } from "react-router";
import {
  Code2,
  Database,
  Smartphone,
  Palette,
  Megaphone,
  Briefcase,
} from "lucide-react";

const CourseCategories = () => {
  const categories = [
    {
      title: "Web Development",
      description: "Build modern websites & apps",
      courseCount: 12,
      Icon: Code2,
      bgColor: "bg-blue-500",
      hoverColor: "hover:bg-blue-600",
    },
    {
      title: "Data Science & AI",
      description: "Master analytics & machine learning",
      courseCount: 8,
      Icon: Database,
      bgColor: "bg-purple-500",
      hoverColor: "hover:bg-purple-600",
    },
    {
      title: "Mobile Development",
      description: "Create apps for iOS & Android",
      courseCount: 10,
      Icon: Smartphone,
      bgColor: "bg-green-500",
      hoverColor: "hover:bg-green-600",
    },
    {
      title: "Graphic Design",
      description: "Learn UI/UX & creative tools",
      courseCount: 15,
      Icon: Palette,
      bgColor: "bg-pink-500",
      hoverColor: "hover:bg-pink-600",
    },
    {
      title: "Digital Marketing",
      description: "Grow businesses online",
      courseCount: 9,
      Icon: Megaphone,
      bgColor: "bg-yellow-500",
      hoverColor: "hover:bg-yellow-600",
    },
    {
      title: "Business & Management",
      description: "Leadership & entrepreneurship",
      courseCount: 11,
      Icon: Briefcase,
      bgColor: "bg-indigo-500",
      hoverColor: "hover:bg-indigo-600",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Explore Courses by Category
          </h2>
          <p className="text-xl text-gray-600">
            Find the perfect course to boost your skills
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <Link
              to={`/courses?category=${category.title
                .toLowerCase()
                .replace(/ & /g, "-")
                .replace(/ /g, "-")}`}
              key={index}
              className="group block"
            >
              <div
                className={`relative overflow-hidden rounded-2xl shadow-lg ${category.bgColor} ${category.hoverColor} transition-all duration-300 transform group-hover:-translate-y-2`}
              >
                <div className="p-10 text-white text-center">
                  <category.Icon
                    className="w-20 h-20 mx-auto mb-6"
                    strokeWidth={1.5}
                  />
                  <h3 className="text-2xl font-bold mb-3">{category.title}</h3>
                  <p className="text-lg opacity-90 mb-4">
                    {category.description}
                  </p>
                  <p className="text-sm font-medium">
                    {category.courseCount} Courses
                  </p>
                </div>

                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CourseCategories;
