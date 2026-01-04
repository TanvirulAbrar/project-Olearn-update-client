import React from "react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      course: "Full Stack Web Development",
      photo:
        "https://media.istockphoto.com/id/1135381120/photo/portrait-of-a-young-woman-outdoors-smiling.jpg?s=612x612&w=0&k=20&c=T5dukPD1r-o0BFqeqlIap7xzw07icucetwKaEC2Ms5M=",
      text: "O-Learn transformed my career! The Full Stack Web Development course was incredibly practical, with real-world projects and clear explanations. I landed a junior developer job just 3 months after completing it. Highly recommend!",
    },
    {
      name: "Michael Chen",
      course: "AI & Machine Learning",
      photo:
        "https://www.blackheadshots.com/_next/image?url=%2Fhero2.png&w=1200&q=75",
      text: "As a working professional, the flexible pacing on O-Learn was a game-changer. The AI & Machine Learning course is top-notch—expert instructors and hands-on labs. Earned my certificate and got a promotion!",
    },
    {
      name: "Emily Rodriguez",
      course: "Graphic Design",
      photo:
        "https://media.istockphoto.com/id/1384357158/photo/portrait-of-a-beautiful-mexican-woman.jpg?s=612x612&w=0&k=20&c=OtFYs_rdWIm6JJZxAanK6f0pV-YMfMr1IXUAHUCRfss=",
      text: "I was a complete beginner in design, but O-Learn made it so easy and fun. The instructors are supportive, and the video quality is excellent. My portfolio looks professional now—thank you!",
    },
    {
      name: "Alex Thompson",
      course: "Digital Marketing",
      photo:
        "https://img.freepik.com/free-photo/selfie-portrait-videocall_23-2149186122.jpg?semt=ais_hybrid&w=740&q=80",
      text: "Best online platform I've tried! Affordable prices, lifetime access, and quizzes that actually help you learn. The Digital Marketing course helped me grow my side business significantly.",
    },
    {
      name: "Priya Patel",
      course: "React Native Mobile Development",
      photo:
        "https://img.freepik.com/premium-photo/potrait-happy-millennial-longhaired-woman-casual-outfit-looking-camera-smiling-indoors_116547-24940.jpg?semt=ais_hybrid&w=740&q=80",
      text: "O-Learn's instructors are real industry experts. The React Native course was structured perfectly, and the community support is amazing. I built my first app during the course!",
    },
    {
      name: "David Kim",
      course: "Python Programming",
      photo:
        "https://media.istockphoto.com/id/1961053928/photo/testimonial-portrait-of-a-handsome-mature-man.jpg?s=612x612&w=0&k=20&c=MJq7K4S8Hihi7p4f4-Ja4_II9X8HRsBGusOcJ7uJLbc=",
      text: "Switched from other platforms to O-Learn and never looked back. Clear, concise lessons and no fluff. Completed the Python bootcamp in weeks and feel confident coding now.",
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            What Our Students Say
          </h2>
          <p className="text-xl text-gray-600">
            Thousands of learners have advanced their careers with O-Learn
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-shadow duration-300"
            >
              <div className="flex items-center mb-6">
                <img
                  src={testimonial.photo}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover mr-4 border-4 border-indigo-100"
                />
                <div>
                  <h4 className="font-semibold text-lg text-gray-900">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-gray-500">{testimonial.course}</p>
                </div>
              </div>

              <p className="text-gray-700 mb-6 italic">"{testimonial.text}"</p>

              <div className="flex">
                <img
                  src="https://media.istockphoto.com/id/1263576329/vector/five-golden-stars-tot-quality-concept-illustration-rating-stars-icon-3d-award-stars-vector.jpg?s=612x612&w=0&k=20&c=g2tIKh-VECv1q_SLuwuAO49Ql7F8Wtfv4D8aDNMk8K0="
                  alt="5 stars"
                  className="h-6"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
