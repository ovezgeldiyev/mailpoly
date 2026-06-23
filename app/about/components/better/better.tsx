"use client";
import Image from "next/image";
import styles from "./better.module.scss";
import letter from "@/assets/images/home/letter.webp";
import { IBetterItem } from "@/app/constants/interface";
import dots from "@/assets/images/dots/square.webp";
import { betterList } from "@/app/constants/modul";
import { motion } from "framer-motion";
import { fadeInUp } from "@/app/hooks/useAnimation";
const Item = ({
  itemData,
  index,
}: {
  itemData: IBetterItem;
  index: number;
}) => {
  return (
    <motion.div {...fadeInUp(0.2 * index)} className={styles["item"]}>
      <div className={styles["item__icon"]}>
        <Image src={itemData.image} alt="icon" />
      </div>
      <h3>{itemData.title}</h3>
      <p>{itemData.text}</p>
    </motion.div>
  );
};
const Better = () => {
  return (
    <div className={styles["better"]}>
      <div className={styles["better__left"]}>
        <Image src={dots} alt="dots" />
      </div>
      <div className={styles["better__right"]}>
        <Image src={dots} alt="dots" />
      </div>
      <div className="auto__container">
        <motion.div {...fadeInUp(0.2)} className={styles["better__title"]}>
          <h2>
            Designed <Image src={letter} alt="letter" /> to be better
          </h2>
        </motion.div>
        <div className={styles["better__inner"]}>
          {betterList.map((item, index) => {
            return <Item index={index} itemData={item} key={index} />;
          })}
        </div>
      </div>
    </div>
  );
};

export default Better;
