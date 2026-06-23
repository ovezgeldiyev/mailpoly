"use client";
import styles from "./commitments.module.scss";
import bg from "@/assets/images/security/commitments/bg.webp";
import letter from "@/assets/images/security/commitments/letter.webp";
import Image from "next/image";
import { wealwaysList, weneverList } from "@/app/constants/modul";
import { ICommitItem } from "@/app/constants/interface";
import { motion } from "framer-motion";
import { fadeIn, fadeInLeft, fadeInUp } from "@/app/hooks/useAnimation";
import { starBig } from "@/app/constants/SVG";
const CommitmentsItem = ({ itemData }: { itemData: ICommitItem }) => {
  return (
    <div className={styles["commitsItem"]}>
      {starBig}
      <p>{itemData.title}</p>
    </div>
  );
};
const Commitments = () => {
  return (
    <section className={styles["commits"]}>
      <div className={styles["commits__bg"]}>
        <Image src={bg} alt="bg" />
      </div>
      <div className="auto__container">
        <div className={styles["commits__inner"]}>
          <div className={styles["commits__inner-main"]}>
            <motion.div {...fadeIn(0.2)} className={styles["commits__icon"]}>
              <Image src={letter} alt="icon" />
            </motion.div>
            <motion.h2 {...fadeInLeft(0.3)}>
              Our Data Privacy Commitments
            </motion.h2>
          </div>
          <div className={styles["commits__inner-col"]}>
            <motion.div {...fadeInUp(0.4)} className={styles["commitsContent"]}>
              <h6>We NEVER</h6>
              <div className={styles["commitsContent__items"]}>
                {weneverList.map((item, index) => {
                  return <CommitmentsItem key={index} itemData={item} />;
                })}
              </div>
            </motion.div>
            <motion.div {...fadeInUp(0.5)} className={styles["commitsContent"]}>
              <h6>We ALWAYS</h6>
              <div className={styles["commitsContent__items"]}>
                {wealwaysList.map((item, index) => {
                  return <CommitmentsItem key={index} itemData={item} />;
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Commitments;
