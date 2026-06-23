"use client";
import { arrowRight } from "@/app/constants/SVG";
import styles from "./intro.module.scss";
import { CustomButton } from "@/app/components/custom-button";
import Link from "next/link";
import Image from "next/image";
import intro from "@/assets/images/home/intro.png";
import mails from "@/assets/images/home/intro/mails.webp";
import gradient from "@/assets/images/home/intro/gradient.webp";
import moveLetter from "@/assets/images/home/intro/moveLetter.webp";
import { motion } from "framer-motion";
import { fadeInLeft } from "@/app/hooks/useAnimation";
const Intro = () => {
  return (
    <div className={styles["intro"]}>
      <div className={styles["intro__gradient"]}>
        <Image src={gradient} alt="illustration" />
      </div>
      <div className={styles["intro__mails"]}>
        <Image src={mails} alt="illustration" />
      </div>
      <motion.div
        animate={{
          y: [-10, 10, -10],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className={styles["intro__move"]}
      >
        <Image src={moveLetter} alt="letter" />
      </motion.div>
      <div className="auto__container">
        <div className={styles["intro__inner"]}>
          <div className={styles["intro__inner-content"]}>
            <motion.h1 {...fadeInLeft(0.2)}>
              Monopolise <br /> your life.
              <span>Your intelligent email assistant is here</span>
            </motion.h1>
            <motion.p {...fadeInLeft(0.4)}>
              Mailopoly organises your day before you even open your inbox. It
              sorts your email, surfaces what matters, hides what doesn’t,
              extracts the key details, and drafts replies in your voice —
              across all your accounts.
            </motion.p>
            <motion.p {...fadeInLeft(0.5)}>
              Be the most organised person you know.
            </motion.p>
            <motion.div
              {...fadeInLeft(0.6)}
              className={styles["intro__inner-cta"]}
            >
              <CustomButton
                styleType="primary"
                title="Get Started Free"
                icon={arrowRight}
              />
              <Link href={""}>Watch Demo</Link>
            </motion.div>
          </div>
          <motion.div
            animate={{
              y: [-2, 2, -2],
              rotate: [-1, 1, -1],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className={styles["intro__inner-image"]}
          >
            <Image
              fetchPriority="high"
              priority={true}
              src={intro}
              alt="illustration"
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Intro;
