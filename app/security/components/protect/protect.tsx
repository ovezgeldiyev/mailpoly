"use client";
import styles from "./protect.module.scss";
import bg from "@/assets/images/security/protect/bg.webp";
import Image from "next/image";
import { protectList, protectList2 } from "@/app/constants/modul";
import { IProtectItem } from "@/app/constants/interface";
import { motion } from "framer-motion";
import { fadeIn, fadeInRight } from "@/app/hooks/useAnimation";
const ProtectItem = ({ itemData }: { itemData: IProtectItem }) => {
  return (
    <div className={styles["protectItem"]}>
      <div className={styles["protectItem__content"]}>
        <p>{itemData.title}</p>
      </div>
      <div className={styles["protectItem__icon"]}>
        <Image src={itemData.icon} alt="icon" />
      </div>
    </div>
  );
};
const Protect = () => {
  return (
    <section className={styles["protect"]}>
      <div className={styles["protect__bg"]}>
        <Image src={bg} alt="bg" />
      </div>
      <div className="auto__container">
        <div className={styles["protect__inner"]}>
          <motion.div
            className={styles["protect__inner-main"]}
            {...fadeIn(0.2)}
          >
            <div className={styles["protect__inner-col"]}>
              <div className={styles["protectPlace"]}></div>
              {protectList.map((item, index) => {
                return <ProtectItem key={index} itemData={item} />;
              })}
              <div className={styles["protectPlace"]}></div>
            </div>
            <div className={styles["protect__inner-col"]}>
              <div className={styles["protectPlace"]}></div>
              {protectList2.map((item, index) => {
                return <ProtectItem key={index} itemData={item} />;
              })}
              <div className={styles["protectPlace"]}></div>
            </div>
          </motion.div>
          <div className={styles["protect__inner-title"]}>
            <motion.h2 {...fadeInRight(0.3)}>
              How we protect your data
            </motion.h2>
            <motion.p {...fadeInRight(0.4)}>
              We protect your data through independent audits, strong
              encryption, secure access controls, and regular security reviews.
              Every process is designed to keep your information safe — from how
              it’s accessed to how it’s handled and stored.
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Protect;
