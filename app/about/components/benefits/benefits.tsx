"use client";
import { IBenefitsItem } from "@/app/constants/interface";
import styles from "./benefits.module.scss";
import Image from "next/image";
import letter from "@/assets/images/home/letter.webp";
import { benefitsList } from "@/app/constants/modul";
import { motion } from "framer-motion";
import bg from "@/assets/images/about/benefits.webp";
import { fadeIn, fadeInUp } from "@/app/hooks/useAnimation";
const Item = ({
  itemData,
  index,
}: {
  itemData: IBenefitsItem;
  index: number;
}) => {
  return (
    <motion.div {...fadeIn(0.2 * index)} className={styles["item"]}>
      <h3>{itemData.title}</h3>
      <p>{itemData.text}</p>
    </motion.div>
  );
};
const Benefits = () => {
  return (
    <div className={styles["benefits"]}>
      <div className={styles["benefits__bg"]}>
        <Image src={bg} alt="bg" />
      </div>
      <div className="auto__container">
        <div className={styles["benefits__inner"]}>
          <div className={styles["benefits__head"]}>
            <motion.div
              {...fadeInUp(0.2)}
              className={styles["benefits__head-image"]}
            >
              <Image src={letter} alt="letter" />
            </motion.div>
            <h2>
              Real <br /> benefits
            </h2>
            <p>not just features</p>
          </div>
          <div className={styles["benefits__row"]}>
            {benefitsList.map((item, index) => {
              return (
                <div className={styles["benefits__col"]} key={index}>
                  <Item index={index} itemData={item} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Benefits;
