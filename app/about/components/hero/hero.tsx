"use client";
import Image from "next/image";
import styles from "./hero.module.scss";
import gradient from "@/assets/images/home/intro/gradient.webp";
import hero from "@/assets/images/about/hero.webp";
import { motion } from "framer-motion";
import { fadeIn, fadeInLeft, fadeInRight } from "@/app/hooks/useAnimation";

const Hero = () => {
  return (
    <div className={styles["hero"]}>
      <div className={styles["hero__gradient"]}>
        <Image src={gradient} alt="illustration" />
      </div>
      <div className="auto__container">
        <div className={styles["hero__inner"]}>
          <motion.h2 {...fadeInLeft(0.2)}>
            <span>Email, finally</span> working for you
          </motion.h2>
          <motion.p {...fadeInRight(0.4)}>
            Only see the emails you want, automatically extract critical
            information, and respond in seconds—all while your AI assistant Poly
            handles the heavy lifting.
          </motion.p>
        </div>
        <motion.div {...fadeIn(0.6)} className={styles["hero__image"]}>
          <Image src={hero} alt="hero" />
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
