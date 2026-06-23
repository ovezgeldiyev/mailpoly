"use client";
import styles from "./faq.module.scss";
import bg from "@/assets/images/contact/faq.webp";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { fadeInUp } from "@/app/hooks/useAnimation";
import { chevronBottom } from "@/app/constants/SVG";
import { faqList } from "@/app/constants/modul";
import { IFaqItem } from "@/app/constants/interface";
import { useState } from "react";
const FaqItem = ({
  itemData,
  index,
  isOpen,
  onToggle,
}: {
  itemData: IFaqItem;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) => {
  return (
    <motion.div {...fadeInUp(0.3 + index * 0.2)} className={styles["faqItem"]}>
      <div
        className={`${styles["faqItem__head"]} ${isOpen ? styles.active : ""}`}
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <h3>{itemData.question}</h3>
        {chevronBottom}
      </div>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            className={styles["faqItem__body"]}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <p>{itemData.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const Faq = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className={styles["faq"]}>
      <div className={styles["faq__bg"]}>
        <Image src={bg} alt="bg" />
      </div>

      <div className="auto__container">
        <div className={styles["faq__inner"]}>
          <div className={styles["faq__inner-title"]}>
            <motion.h2 {...fadeInUp(0.2)}>
              Quick answers to <br /> common questions
            </motion.h2>
          </div>

          <div className={styles["faq__inner-col"]}>
            {faqList.map((item, index) => (
              <FaqItem
                key={index}
                itemData={item}
                index={index}
                isOpen={activeIndex === index}
                onToggle={() =>
                  setActiveIndex(activeIndex === index ? null : index)
                }
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Faq;
