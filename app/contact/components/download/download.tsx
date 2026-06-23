"use client";
import styles from "./download.module.scss";
import { motion } from "framer-motion";
import { fadeInUp } from "@/app/hooks/useAnimation";
import Image from "next/image";
import bg from "@/assets/images/contact/download.webp";
import { arrowDiagonal } from "@/app/constants/SVG";
import { downloadList } from "@/app/constants/modul";
import { IDownloadItem } from "@/app/constants/interface";
const DownloadItem = ({
  itemData,
  index,
}: {
  itemData: IDownloadItem;
  index: number;
}) => {
  return (
    <motion.a
      href={itemData.link}
      {...fadeInUp(0.3 + index * 0.1)}
      className={styles["downloadItem"]}
    >
      <div className={styles["downloadItem__icon"]}>{itemData.icon}</div>
      <div className={styles["downloadItem__content"]}>
        <h3>
          {itemData.title} {arrowDiagonal}
        </h3>
        <p>{itemData.text}</p>
      </div>
    </motion.a>
  );
};
const Download = () => {
  return (
    <section className={styles["download"]}>
      <div className={styles["download__bg"]}>
        <Image src={bg} alt="bg" />
      </div>
      <div className="auto__container">
        <div className={styles["download__inner"]}>
          <div className={styles["download__inner-title"]}>
            <motion.h1 {...fadeInUp(0.1)}>
              <span>Download Mailopoly and</span>
              get started in minutes
            </motion.h1>
            <motion.p {...fadeInUp(0.2)}>
              Your inbox, reimagined. Available on all major platforms - use
              Mailopoly wherever you work.
            </motion.p>
          </div>
          <div className={styles["download__inner-row"]}>
            {downloadList.map((item, index) => (
              <DownloadItem key={index} itemData={item} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Download;
