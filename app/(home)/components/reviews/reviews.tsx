"use client";
import Image from "next/image";
import styles from "./reviews.module.scss";
import letter from "@/assets/images/home/letter.webp";
import { quoteIcon } from "@/app/constants/SVG";
import reviews from "@/assets/images/groups/reviews.webp";
import { motion } from "framer-motion";
import { fadeIn, fadeInLeft } from "@/app/hooks/useAnimation";

const Reviews = () => {
  return (
    <div className={styles["reviews"]}>
      <div className={styles["reviews__shadow"]}>
        <Image src={reviews} alt="shadow" />
      </div>
      <div className="auto__container">
        <div className={styles["reviews__inner"]}>
          <div className={styles["reviews__inner-title"]}>
            <motion.div
              {...fadeInLeft(0.3)}
              className={styles["reviews__inner-icon"]}
            >
              <Image src={letter} alt="letter" />
            </motion.div>
            <motion.h2 {...fadeInLeft(0.5)}>
              Built for real people who want life to feel easier
            </motion.h2>
          </div>
          <motion.div
            {...fadeIn(0.5)}
            className={styles["reviews__inner-grid"]}
          >
            <div className={styles["reviews__inner-col"]}>
              <div className={styles["reviews__card"]}>
                {quoteIcon}
                <p className={styles["reviews__card-text"]}>
                  For the first time in my life, I feel confident I’m not going
                  to miss something important. I’m getting reminders about
                  RSVPs, bills and unanswered emails.
                </p>
                <p>Parent & Busy Professional</p>
              </div>
              <div className={styles["reviews__card"]}>
                {quoteIcon}
                <p className={styles["reviews__card-text"]}>
                  Mailopoly took me from 200+ unread emails to a clean inbox in
                  two days. I can’t go back.
                </p>
                <p>Busy Professional</p>
              </div>
            </div>
            <div className={styles["reviews__inner-col"]}>
              <div className={styles["reviews__card"]}>
                {quoteIcon}
                <p className={styles["reviews__card-text"]}>
                  Who needs an EA when Mailopoly organises my life for me!
                </p>
              </div>
              <div className={styles["reviews__card"]}>
                {quoteIcon}
                <p className={styles["reviews__card-text"]}>
                  The automatic extraction is insane. My life admin is basically
                  on autopilot.
                </p>
                <p>Parent & Freelancer</p>
              </div>
              <div className={styles["reviews__card"]}>
                {quoteIcon}
                <p className={styles["reviews__card-text"]}>
                  Poly is the first AI I use every day without even thinking.
                  It’s that good.
                </p>
                <p>Early Adopter</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Reviews;
