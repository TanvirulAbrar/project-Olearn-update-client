import React from "react";
import { motion } from "framer-motion";
import {
  Globe,
  Building2,
  Users,
  ShieldCheck,
  Landmark,
  Network,
  Star,
  Clock,
  Gamepad2,
  Shield,
  ChevronRight,
  ChartNoAxesCombined,
} from "lucide-react";
const WhyChooseUs = () => {
  return (
    <section className="py-16 bg-base-50">
      <div className="max-w-6xl mx-auto px-5 text-center">
        <h2 className="text-3xl font-bold text-base-800 mb-6">Why Choose Us</h2>

        <div className="flex flex-col md:flex-row justify-center items-center gap-5 mb-10">
          {[
            {
              icon: <Globe className="h-6 w-6 text-blue-500" />,
              text: "Trusted by 17,000+ companies worldwide",
            },
            {
              icon: <Users className="h-6 w-6 text-green-500" />,
              text: "Millions of learners",
            },
            {
              icon: <ShieldCheck className="h-6 w-6 text-yellow-500" />,
              text: "Industry-leading instructors",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              className="flex items-center gap-3 bg-base px-5 py-3 rounded-2xl shadow-sm border border-base-100 hover:shadow-md transition-all"
            >
              {item.icon}
              <p className="text-base-700 font-medium">{item.text}</p>
            </motion.div>
          ))}
        </div>

        <p className="text-base-600 mb-6">
          Trusted by leading global companies
        </p>

        <motion.div
          className="flex flex-wrap justify-center gap-10 text-base-500 text-sm font-medium"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <motion.div
            whileHover={{ scale: 1.1 }}
            className="flex flex-col items-center"
          >
            <Building2 className="h-8 w-8 text-blue-600" />
            <span>Volkswagen</span>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.1 }}
            className="flex flex-col items-center"
          >
            <Network className="h-8 w-8 text-sky-500" />
            <span>Samsung</span>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.1 }}
            className="flex flex-col items-center"
          >
            <Globe className="h-8 w-8 text-cyan-600" />
            <span>Cisco</span>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.1 }}
            className="flex flex-col items-center"
          >
            <Landmark className="h-8 w-8 text-purple-500" />
            <span>Vimeo</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
