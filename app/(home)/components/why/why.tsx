"use client";
import { IWhyItem } from "@/app/constants/interface";
import styles from "./why.module.scss";
import Image from "next/image";
import { whyList } from "@/app/constants/modul";
import { CustomButton } from "@/app/components/custom-button";
import { arrowRight } from "@/app/constants/SVG";
import whyShadow from "@/assets/images/home/why/whyShadow.webp";
import dots from "@/assets/images/dots/square.webp";
import { motion } from "framer-motion";
import { fadeIn, fadeInUp } from "@/app/hooks/useAnimation";
const WhyItem = ({ itemData }: { itemData: IWhyItem }) => {
  return (
    <div className={styles["why__card"]}>
      <div className={styles["why__card-content"]}>
        <h3>{itemData.title}</h3>
        <p>{itemData.text}</p>
      </div>
      <div className={styles["why__card-icon"]}>
        <Image src={itemData.icon} alt="icon" />
      </div>
    </div>
  );
};
const Why = () => {
  return (
    <div className={styles["why"]}>
      <div className={styles["why__shadow"]}>
        <Image src={whyShadow} alt="dots" />
      </div>
      <div className={styles["why__left"]}>
        <Image src={dots} alt="dots" />
      </div>
      <div className={styles["why__right"]}>
        <Image src={dots} alt="dots" />
      </div>
      <div className="auto__container">
        <motion.div {...fadeInUp(0.3)} className={styles["why__head"]}>
          <h2>Why Mailopoly is different</h2>
          <p>Not just a better inbox. A smarter way to run your life.</p>
        </motion.div>
        <motion.div {...fadeIn(0.4)} className={styles["why__inner"]}>
          {whyList.map((item, index) => {
            return <WhyItem itemData={item} key={index} />;
          })}
        </motion.div>
        <motion.div {...fadeInUp(0.5)} className={styles["why__foot"]}>
          <p>Paste any email and watch Mailopoly transform it.</p>
          <CustomButton
            icon={arrowRight}
            title="Try it right now"
            styleType="primary"
          />
        </motion.div>
      </div>
    </div>
  );
};

export default Why;
