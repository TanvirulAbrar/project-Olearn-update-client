import React from "react";
import { motion } from "framer-motion";
import { NavLink } from "react-router";
import { FaXTwitter } from "react-icons/fa6";
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Send,
} from "lucide-react";
import LogoButton from "./LogoButton";
import { toast } from "react-toastify";

const Footer = () => {
  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    if (email) {
      toast.success("Thank you for subscribing! 🎉");
      e.target.reset();
    } else {
      toast.error("Please enter a valid email.");
    }
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <motion.footer
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
      className="relative bg-gradient-to-t from-gray-900 to-gray-800 text-gray-300 overflow-hidden"
    >
      {/* Subtle glass overlay pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 via-purple-600/20 to-pink-600/20"></div>
      </div>

      <div className="relative bg-white/5 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-16 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
            {/* Logo & Description */}
            <motion.div variants={fadeUp} className="lg:col-span-1">
              <LogoButton />
              <p className="mt-4 text-gray-400 max-w-xs">
                O-Learn: Your gateway to mastering in-demand skills with
                expert-led online courses.
              </p>

              {/* Contact Info */}
              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-indigo-400" />
                  <a
                    href="mailto:support@o-learn.com"
                    className="hover:text-white transition"
                  >
                    support@o-learn.com
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-indigo-400" />
                  <a
                    href="tel:+1234567890"
                    className="hover:text-white transition"
                  >
                    +1 (234) 567-890
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-indigo-400" />
                  <span>Dhaka, Bangladesh</span>
                </div>
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.nav variants={fadeUp}>
              <h6 className="footer-title text-white mb-4">Quick Links</h6>
              <NavLink to="/" className="link link-hover block mb-2">
                Home
              </NavLink>
              <NavLink to="/courses" className="link link-hover block mb-2">
                All Courses
              </NavLink>
              <NavLink to="/instructors" className="link link-hover block mb-2">
                Instructors
              </NavLink>
              <NavLink to="/dashboard" className="link link-hover block mb-2">
                Dashboard
              </NavLink>
            </motion.nav>

            {/* Company */}
            <motion.nav variants={fadeUp}>
              <h6 className="footer-title text-white mb-4">Company</h6>
              <NavLink
                to="/company/about"
                className="link link-hover block mb-2"
              >
                About Us
              </NavLink>
              <NavLink
                to="/company/contact"
                className="link link-hover block mb-2"
              >
                Contact
              </NavLink>
              <NavLink
                to="/company/careers"
                className="link link-hover block mb-2"
              >
                Careers
              </NavLink>
              <NavLink
                to="/company/blog"
                className="link link-hover block mb-2"
              >
                Blog
              </NavLink>
            </motion.nav>

            {/* Legal */}
            <motion.nav variants={fadeUp}>
              <h6 className="footer-title text-white mb-4">Legal</h6>
              <NavLink to="/legal/terms" className="link link-hover block mb-2">
                Terms of Use
              </NavLink>
              <NavLink
                to="/legal/privacy"
                className="link link-hover block mb-2"
              >
                Privacy Policy
              </NavLink>
              <NavLink
                to="/legal/cookies"
                className="link link-hover block mb-2"
              >
                Cookie Policy
              </NavLink>
              <NavLink
                to="/legal/refund"
                className="link link-hover block mb-2"
              >
                Refund Policy
              </NavLink>
            </motion.nav>

            {/* Newsletter & Social */}
            <motion.div variants={fadeUp}>
              <h6 className="footer-title text-white mb-4">Stay Updated</h6>
              <p className="text-gray-400 mb-6">
                Get new course alerts, free resources & exclusive offers.
              </p>

              <form onSubmit={handleNewsletterSubmit} className="space-y-4">
                <div className="join w-full">
                  <input
                    type="email"
                    name="email"
                    placeholder="your@email.com"
                    className="input input-bordered join-item w-full bg-white/10 border-white/20 placeholder-gray-500 focus:border-indigo-400"
                    required
                  />
                  <button type="submit" className="btn btn-primary join-item">
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </form>

              <div className="flex gap-6 mt-8">
                <a
                  href="https://facebook.com/o-learn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition"
                >
                  <Facebook className="w-6 h-6" />
                </a>
                <a
                  href="https://twitter.com/o_learn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition"
                >
                  <FaXTwitter className="w-6 h-6" />
                </a>
                <a
                  href="https://instagram.com/o.learn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition"
                >
                  <Instagram className="w-6 h-6" />
                </a>
                <a
                  href="https://linkedin.com/company/o-learn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition"
                >
                  <Linkedin className="w-6 h-6" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 py-6 text-center">
          <p className="text-gray-500 text-sm">
            Copyright © {new Date().getFullYear()} O-Learn. All rights reserved.
          </p>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
