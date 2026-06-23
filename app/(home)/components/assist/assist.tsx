"use client";

import Image from "next/image";
import styles from "./assist.module.scss";
import assist from "@/assets/images/assists/assists.webp";
import { starIcon } from "@/app/constants/SVG";
import { assistList } from "@/app/constants/modul";
import { IAssistItem } from "@/app/constants/interface";
import { useState, useEffect, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
} from "framer-motion";
import dots from "@/assets/images/dots/square.webp";
import { fadeInLeft } from "@/app/hooks/useAnimation";
import useMobile from "@/app/hooks/useMobile";
const Item = ({
  itemData,
  isActive = false,
}: {
  itemData: IAssistItem;
  isActive?: boolean;
}) => {
  return (
    <motion.div
      className={`${styles["item"]} ${isActive ? styles["active"] : ""}`}
      initial={{ opacity: 0.5 }}
      animate={{ opacity: isActive ? 1 : 0.8 }}
      transition={{ duration: 0.3 }}
    >
      <div className={styles["uniq"]}>{itemData.title}</div>
      <h3>{itemData.subtitle}</h3>
      <p>{itemData.description}</p>
      <ul>
        {itemData.points.map((item, index) => {
          return (
            <li key={index}>
              {starIcon}
              {item}
            </li>
          );
        })}
      </ul>
    </motion.div>
  );
};

const Assist = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const isMobile = useMobile(840);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 20,
    restDelta: 0.001,
  });

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const totalItems = assistList.length;

    const newActiveIndex = Math.min(Math.floor(latest * (totalItems + 1)));

    if (newActiveIndex !== activeIndex) {
      setActiveIndex(newActiveIndex);
    }
  });

  const yTransform2 = useTransform(
    smoothProgress,
    [0, 1],
    [0, -((cardsContainerRef.current?.scrollHeight || 0) * 0.8)] // Use 80% of container height
  );

  const cardVariants = {
    hidden: { opacity: 0.5, scale: 0.95 },
    visible: { opacity: 1, scale: 1 },
  };

  useEffect(() => {
    const checkActiveCards = () => {
      if (!stickyRef.current) return;

      const stickyHeight = stickyRef.current.clientHeight;

      const containerRect = containerRef.current?.getBoundingClientRect();
      if (!containerRect) return;

      const viewportHeight = window.innerHeight;
      const containerTop = containerRect.top;

      const scrollProgress = Math.max(
        0,
        Math.min(1, -containerTop / (containerRect.height - viewportHeight))
      );

      const newIndex = Math.min(
        Math.floor(scrollProgress * assistList.length * 1.2),
        assistList.length - 1
      );

      if (newIndex !== activeIndex) {
        setActiveIndex(newIndex);
      }
    };

    window.addEventListener("scroll", checkActiveCards);
    checkActiveCards();

    return () => window.removeEventListener("scroll", checkActiveCards);
  }, [activeIndex]);

  return (
    <div className={styles["wrapper"]} ref={containerRef}>
      <motion.div
        className={styles["sticky__container"]}
        ref={stickyRef}
        style={{ position: "sticky", top: 0 }}
      >
        <div className={styles["assist"]}>
          <div className={styles["assist__left"]}>
            <Image src={dots} alt="dots" />
          </div>
          <div className={styles["assist__right"]}>
            <Image src={dots} alt="dots" />
          </div>
          <div className="auto__container">
            <div className={styles["assist__inner"]}>
              <div className={styles["assist__inner-content"]}>
                <motion.div {...fadeInLeft(0.2)} className={styles["uniq"]}>
                  Fast. Calm. Automatic.
                </motion.div>
                <motion.h2 {...fadeInLeft(0.3)}>
                  Your personal assistant
                </motion.h2>
                <motion.p {...fadeInLeft(0.4)}>Built into your inbox.</motion.p>
                <motion.div
                  animate={{
                    y: [-4, 4, -4],
                    rotate: [-2, 2, -2],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className={styles["assist__inner-image"]}
                >
                  <Image src={assist} alt="Assist" />
                </motion.div>
              </div>

              {isMobile ? (
                <div className={styles["assist__inner-cards"]}>
                  {assistList.map((item, index) => {
                    return <Item itemData={item} key={index} />;
                  })}
                </div>
              ) : (
                <motion.div
                  className={styles["assist__inner-cards"]}
                  ref={cardsContainerRef}
                  style={{ y: yTransform2 }}
                >
                  {assistList.map((item, index) => {
                    const isCardActive = index === activeIndex;
                    return (
                      <motion.div
                        key={index}
                        ref={(el) => {
                          itemRefs.current[index] = el;
                        }}
                        initial="hidden"
                        animate={isCardActive ? "visible" : "hidden"}
                        variants={cardVariants}
                        transition={{ duration: 0.2 }}
                      >
                        <Item itemData={item} isActive={isCardActive} />
                      </motion.div>
                    );
                  })}
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Assist;
