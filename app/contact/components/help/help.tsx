"use client";
import styles from "./help.module.scss";
import Image from "next/image";
import bg from "@/assets/images/contact/help.webp";
import letter from "@/assets/images/security/commitments/letter.webp";
import { motion } from "framer-motion";
import { FormField } from "@/app/components/form-field";
import classNames from "classnames";
import { fadeInLeft, fadeInRight } from "@/app/hooks/useAnimation";
import { CustomButton } from "@/app/components/custom-button";
import { arrowRight } from "@/app/constants/SVG";
import { TextField } from "@/app/components/text-field";

const Help = () => {
  return (
    <section className={styles["help"]}>
      <div className={styles["help__bg"]}>
        <Image src={bg} alt="bg" />
      </div>
      <div className="auto__container">
        <div className={styles["help__inner"]}>
          <div className={styles["help__inner-main"]}>
            <motion.div {...fadeInLeft(0.2)} className={styles["help__icon"]}>
              <Image src={letter} alt="icon" />
            </motion.div>
            <motion.h2 {...fadeInLeft(0.3)}>
              Need help or have a question?
            </motion.h2>
            <motion.p {...fadeInLeft(0.4)}>
              We’re here to help - whether it’s feedback, support, or a quick
              question about Mailopoly.
            </motion.p>
          </div>
          <motion.div className={styles["helpForm"]} {...fadeInRight(0.5)}>
            <h3>Connect With Mailopoly</h3>
            <div className={styles["helpForm__row"]}>
              <div className={styles["helpForm__input"]}>
                <FormField
                  type="text"
                  label="What is your name?"
                  placeholder="Enter your name"
                />
              </div>
              <div className={styles["helpForm__input"]}>
                <FormField
                  type="email"
                  label="What is your email?"
                  placeholder="Enter your email address"
                />
              </div>
              <div
                className={classNames(styles["helpForm__input"], styles["big"])}
              >
                <FormField
                  type="text"
                  label="What is the name of your company? (optional)"
                  placeholder="Enter company name"
                />
              </div>
              <div
                className={classNames(styles["helpForm__input"], styles["big"])}
              >
                <TextField
                  label="Message"
                  placeholder="Enter your message"
                  row={3}
                />
              </div>
            </div>
            <div className={styles["helpForm__foot"]}>
              <CustomButton
                title="Submit"
                styleType="primary"
                icon={arrowRight}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Help;
