import { motion } from "framer-motion";
import { NavLink, useNavigate } from "react-router";
import { Facebook, Twitter, Instagram, Linkedin, X } from "lucide-react";
import logo from "../assets/logo.png";
import { FaXTwitter } from "react-icons/fa6";
import LogoButton from "./LogoButton";
const Footer = () => {
  const navigate = useNavigate();
  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };
  return (
    <motion.footer
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={{
        visible: { transition: { staggerChildren: 0.1 } },
      }}
    >
      <motion.footer
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          visible: { transition: { staggerChildren: 0.1 } },
        }}
        className="footer md:footer-horizontal bg-base-200 text-base-content p-10"
      >
        <motion.nav
          variants={fadeUp}
          className="max-w-[200px]  flex flex-col gap-2.5"
        >
          <LogoButton></LogoButton>
          <p>an online learning platform</p>
        </motion.nav>
        <motion.nav variants={fadeUp}>
          <h6 className="footer-title font-bold">Services</h6>
          <a className="link link-hover">Branding</a>
          <a className="link link-hover">Design</a>
          <a className="link link-hover">Marketing</a>
          <a className="link link-hover">Advertisement</a>
        </motion.nav>
        <motion.nav variants={fadeUp}>
          <h6 className="footer-title font-bold">Company</h6>
          <a className="link link-hover">About us</a>
          <a className="link link-hover">Contact</a>
          <a className="link link-hover">Jobs</a>
          <a className="link link-hover">Press kit</a>
        </motion.nav>
        <motion.nav variants={fadeUp}>
          <h6 className="footer-title font-bold">Legal</h6>
          <a className="link link-hover">Terms of use</a>
          <a className="link link-hover">Privacy policy</a>
          <a className="link link-hover">Cookie policy</a>
        </motion.nav>
        <motion.form variants={fadeUp}>
          <h6 className="footer-title  font-bold">Newsletter</h6>
          <fieldset className="max-w-80">
            <label>Enter your email address</label>
            <div className="join">
              <input
                type="text"
                placeholder="username@site.com"
                className="input input-bordered join-item"
              />
              <button className="btn btn-primary join-item">Subscribe</button>
            </div>
          </fieldset>
          <div className="flex gap-3">
            <Facebook className="h-5 w-5 hover:text-[#169750] transition-colors" />
            <FaXTwitter className="h-5 w-5 hover:text-[#169750] transition-colors" />
            <Instagram className="h-5 w-5 hover:text-[#169750] transition-colors" />
            <Linkedin className="h-5 w-5 hover:text-[#169750] transition-colors" />
          </div>
        </motion.form>
      </motion.footer>
      <footer className="footer sm:footer-horizontal footer-center bg-base-300 text-base-content p-4">
        <aside>
          <p>Copyright © {new Date().getFullYear()} - All right reserved</p>
        </aside>
      </footer>
    </motion.footer>
  );
};

export default Footer;
