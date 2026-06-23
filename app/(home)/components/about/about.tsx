"use client";
import { arrowR, starIcon } from "@/app/constants/SVG";
import styles from "./about.module.scss";
import Image from "next/image";
import dash from "@/assets/images/home/about/dash.webp";
import dots from "@/assets/images/dots/square.webp";
import letter from "@/assets/images/home/letter.webp";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { fadeInLeft, fadeInRight } from "@/app/hooks/useAnimation";

const About = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const letterRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "start start"],
  });

  const letterY = useTransform(
    scrollYProgress,
    [0, 0.3, 0.7, 1],
    [100, 50, -70, -120]
  );

  const letterX = useTransform(
    scrollYProgress,
    [0, 0.3, 0.7, 1],
    [-80, -40, 0, 30]
  );

  return (
    <div className={styles["about"]} ref={containerRef}>
      <div className={styles["about__left"]}>
        <Image src={dots} alt="dots" />
      </div>
      <div className={styles["about__right"]}>
        <Image src={dots} alt="dots" />
      </div>
      <div className="auto__container">
        <div className={styles["about__head"]}>
          <div className={styles["about__head-inner"]}>
            {starIcon}
            <span>
              Mailopoly gives your inbox the intelligence it's been missing
            </span>
          </div>
        </div>
        <div className={styles["about__dash"]}>
          <Image src={dash} alt="Dashboard" />
          <motion.div
            className={styles["about__dash-letter"]}
            ref={letterRef}
            style={{
              y: letterY, // Choose which effect you prefer
              x: letterX,
            }}
          >
            <Image src={letter} alt="Letter" />
          </motion.div>
        </div>
        <div className={styles["about__inner"]}>
          <div className={styles["about__inner-title"]}>
            <motion.h2 {...fadeInLeft(0.2)}>
              Life moves fast. Your inbox should keep pace
            </motion.h2>
            <motion.p {...fadeInLeft(0.4)}>
              Your inbox carries it all — plans, projects, travel, money,
              reminders. But traditional email hasn't evolved with you.
            </motion.p>
          </div>
          <motion.div
            {...fadeInRight(0.4)}
            className={styles["about__inner-content"]}
          >
            <ul>
              <li>
                {arrowR}
                <span>Too many inboxes</span>
              </li>
              <li>
                {arrowR}
                <span>Priorities get buried</span>
              </li>
              <li>
                {arrowR}
                <span>Notifications steal attention</span>
              </li>
              <li>
                {arrowR}
                <span>Details take effort to find</span>
              </li>
              <li>
                {arrowR}
                <span>Life admin spread everywhere</span>
              </li>
            </ul>
            <p>You can run your life smarter than that!</p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default About;
