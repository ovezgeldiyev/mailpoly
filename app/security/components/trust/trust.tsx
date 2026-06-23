"use client";
import styles from "./trust.module.scss";
import Image from "next/image";
import bg from "@/assets/images/security/trust/bg.webp";
import letter from "@/assets/images/security/trust/letter.webp";
import { trustList } from "@/app/constants/modul";
import { ITrustItem } from "@/app/constants/interface";
import { motion } from "framer-motion";
import { fadeInLeft, fadeInRight } from "@/app/hooks/useAnimation";

const TrustItem = ({ itemData }: { itemData: ITrustItem }) => {
  return (
    <div className={styles["trustItem"]}>
      <div className={styles["trustItem__icon"]}>{itemData.icon}</div>
      <div className={styles["trustItem__content"]}>
        <h3>{itemData.title}</h3>
        <p>{itemData.text}</p>
      </div>
    </div>
  );
};
const Trust = () => {
  return (
    <section className={styles["trust"]}>
      <div className={styles["trust__bg"]}>
        <Image src={bg} alt="bg" />
      </div>
      <div className="auto__container">
        <div className={styles["trust__inner"]}>
          <div className={styles["trust__inner-title"]}>
            <motion.h6 {...fadeInLeft(0.2)}>Your privacy come first</motion.h6>
            <motion.h1 {...fadeInLeft(0.3)}>
              <span>Security</span> you can trust
            </motion.h1>
            <motion.p {...fadeInLeft(0.4)}>
              We’re SOC 2 Type II certified — one of the highest security
              standards in the industry.This means your data is protected
              through independent audits, strong encryption, strict access
              controls, and ongoing security reviews.
            </motion.p>
          </div>
          <motion.div className={styles["trust__inner-main"]} {...fadeInRight(0.4)}>
            <div className={styles["trust__inner-row"]}>
              {trustList.map((item, index) => {
                return <TrustItem key={index} itemData={item} />;
              })}
            </div>
            <div className={styles["trust__icon"]}>
              <Image src={letter} alt="Letter" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Trust;
