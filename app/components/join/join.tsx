"use client";
import Image from "next/image";
import styles from "./join.module.scss";
import letter from "@/assets/images/home/letter.webp";
import { CustomButton } from "../custom-button";
import { appIcon, apple, arrowRight, googlePlay } from "@/app/constants/SVG";
import shadowRight from "@/assets/images/join/shadowRight.webp";
import shadowLeft from "@/assets/images/join/shadowLeft.webp";
import { motion } from "framer-motion";
import dots from "@/assets/images/join/dots.webp";
import { fadeInRight, fadeInUp } from "@/app/hooks/useAnimation";
import classNames from "classnames";
const Join = ({ type }: { type?: string }) => {
  return (
    <div className={classNames(styles["join"], type && styles[type])}>
      <div className={styles["join__dots"]}>
        <Image src={dots} alt="dots" />
      </div>
      <div className={styles["join__right"]}>
        <Image src={shadowRight} alt="shadow" />
      </div>
      <div className={styles["join__left"]}>
        <Image src={shadowLeft} alt="shadow" />
      </div>

      <motion.div {...fadeInRight(0.6)} className={styles["join__letter"]}>
        <Image src={letter} alt="letter" />
      </motion.div>
      <div className="auto__container">
        {type === "secondary" && (
          <div className={styles["join__inner"]}>
            <motion.h2 {...fadeInUp(0.2)} className="big">
              <span>One inbox. </span> Every device.
            </motion.h2>
            <motion.p {...fadeInUp(0.3)}>
              Mailopoly is live on iOS, Android, and web.
            </motion.p>
            <div className={styles["join__inner-socials"]}>
              <a href="">
                <span>Google Play</span> <i>{googlePlay}</i>
              </a>
              <a href="">
                <span>App Store</span> <i>{apple}</i>
              </a>
              <a href="">
                <span>Web App</span> <i>{appIcon}</i>
              </a>
            </div>
          </div>
        )}

        {type === "primary" && (
          <div className={styles["join__inner"]}>
            <motion.h2 {...fadeInUp(0.2)} className="big">
              <span>Take back your inbox.</span> Take back your time
            </motion.h2>
            <motion.p {...fadeInUp(0.3)}>
              Try Mailopoly free and feel more organised by tomorrow.{" "}
              <span>Connect your inbox in 60 seconds</span>
            </motion.p>
            <CustomButton
              styleType="primary"
              icon={arrowRight}
              title="Get Started for Free"
            />
          </div>
        )}

        {type === "security" && (
          <div className={styles["join__inner"]}>
            <motion.h2 {...fadeInUp(0.2)} className="big">
              <span>Your data.</span> Protected by design.
            </motion.h2>
            <motion.p {...fadeInUp(0.3)}>
              Mailopoly is built with security and privacy at its core — from
              infrastructure to daily use.
            </motion.p>
            <CustomButton
              styleType="primary"
              icon={arrowRight}
              title="Get Started"
            />
          </div>
        )}
        {type === "contact" && (
          <div className={classNames(styles["join__inner"], styles["big"])}>
            <motion.h2 {...fadeInUp(0.2)} className="big">
              Stay connected
              <span>with Mailopoly</span>
            </motion.h2>
            <motion.p {...fadeInUp(0.3)}>
              Follow us for product updates, tips, and a closer look at how
              Mailopoly is evolving.
            </motion.p>
            <div className={styles["join__inner-row"]}>
              <motion.a {...fadeInUp(0.4)} href="">
                <span>{googlePlay}</span>
                <p>Connect with us on LinkedIn.</p>
              </motion.a>
              <motion.a {...fadeInUp(0.5)} href="">
                <span>{googlePlay}</span>
                <p>Follow us on Facebook.</p>
              </motion.a>
              <motion.a {...fadeInUp(0.6)} href="">
                <span>{googlePlay}</span>
                <p>Follow us on Instagram</p>
              </motion.a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export { Join };
