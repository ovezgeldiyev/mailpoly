"use client";
import styles from "./practices.module.scss";
import { motion } from "framer-motion";
import { fadeInUp } from "@/app/hooks/useAnimation";
import { practicesList } from "@/app/constants/modul";
import bg from "@/assets/images/security/practices/bg.webp";
import dotsLeft from "@/assets/images/security/practices/left.webp";
import dotsRight from "@/assets/images/security/practices/right.webp";
import Image from "next/image";
import { IPracticesItem } from "@/app/constants/interface";
const PracticesItem = ({
  itemData,
  index,
}: {
  itemData: IPracticesItem;
  index: number;
}) => {
  return (
    <motion.div
      {...fadeInUp(0.3 + index * 0.2)}
      className={styles["practicesItem"]}
    >
      <div className={styles["practicesItem__content"]}>
        <h3>{itemData.title}</h3>
        <p>{itemData.text}</p>
      </div>
      <div className={styles["practicesItem__icon"]}>
        <Image src={itemData.icon} alt="icon" />
      </div>
    </motion.div>
  );
};
const Practices = () => {
  return (
    <section className={styles["practices"]}>
      <div className={styles["practices__left"]}>
        <Image src={dotsLeft} alt="dotsLeft" />
      </div>
      <div className={styles["practices__right"]}>
        <Image src={dotsRight} alt="dotsRight" />
      </div>
      <div className={styles["practices__bg"]}>
        <Image src={bg} alt="bg" />
      </div>
      <div className="auto__container">
        <div className={styles["practices__inner"]}>
          <div className={styles["practices__inner-title"]}>
            <motion.h2 {...fadeInUp(0.2)}>
              Transparent data <br /> practices
            </motion.h2>
          </div>
          <div className={styles["practices__inner-row"]}>
            {practicesList.map((item, index) => (
              <PracticesItem key={index} itemData={item} index={index} />
            ))}
          </div>
          <div className={styles["practices__inner-foot"]}>
            <motion.p {...fadeInUp(0.8)}>
              We take security as seriously as you do. Your email and data are
              yours, protected by enterprise-grade security standards.
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Practices;
