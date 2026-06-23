"use client";
import Image from "next/image";
import styles from "./inbox.module.scss";
import { starSolo } from "@/app/constants/SVG";
import { inboxList } from "@/app/constants/modul";
import { IInboxItem } from "@/app/constants/interface";
import { useState, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
} from "framer-motion";
import useMobile from "@/app/hooks/useMobile";
import inbox from "@/assets/images/about/inbox.webp";
import whyShadow from "@/assets/images/home/why/whyShadow.webp";
import { fadeInUp } from "@/app/hooks/useAnimation";

const Item = ({
  itemData,
  isActive = false,
}: {
  itemData: IInboxItem;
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
      <ul>
        {itemData.list.map((item, index) => {
          return (
            <li key={index}>
              {starSolo}
              {item}
            </li>
          );
        })}
      </ul>
    </motion.div>
  );
};

const Inbox = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const isMobile = useMobile(1024);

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
    const totalItems = inboxList.length;

    const multiplier = 1.2;
    const adjustedProgress = Math.min(latest * multiplier, 1);

    const newActiveIndex = Math.min(
      Math.floor(adjustedProgress * totalItems),
      totalItems - 1
    );

    if (newActiveIndex !== activeIndex) {
      setActiveIndex(newActiveIndex);
    }
  });

  const yTransform2 = useTransform(
    smoothProgress,
    [0, 1],
    [
      0,
      -(
        (cardsContainerRef.current?.scrollHeight || 0) -
        (cardsContainerRef.current?.clientHeight || 0)
      ) * 1.1,
    ]
  );

  const cardVariants = {
    hidden: { opacity: 0.5, scale: 0.95 },
    visible: { opacity: 1, scale: 1 },
  };

  const handleNavClick = (index: number) => {
    if (!containerRef.current) return;

    const containerHeight = containerRef.current.clientHeight;
    const totalItems = inboxList.length;

    const itemFraction = 0.8;

    let scrollPosition;
    if (index === totalItems - 1) {
      scrollPosition = 0.95 * containerHeight;
    } else {
      scrollPosition = (index / totalItems) * containerHeight * itemFraction;
    }

    window.scrollTo({
      top: containerRef.current.offsetTop + scrollPosition,
      behavior: "smooth",
    });

    setActiveIndex(index);
  };

  return (
    <div className={styles["wrapper"]} ref={containerRef}>
      <motion.div
        className={styles["sticky__container"]}
        ref={stickyRef}
        style={{ position: "sticky", top: 0 }}
      >
        <div className={styles["inbox"]}>
          <div className={styles["inbox__shadow"]}>
            <Image src={whyShadow} alt="dots" />
          </div>
          <div className="auto__container">
            <motion.h2 {...fadeInUp(0.2)}>
              Everything your inbox should do
            </motion.h2>
            <div className={styles["inbox__inner"]}>
              <div className={styles["inbox__inner-nav"]}>
                {inboxList.map((item, index) => (
                  <button
                    type="button"
                    key={index}
                    className={`${styles["nav-button"]} ${
                      activeIndex === index ? styles["active"] : ""
                    }`}
                    onClick={() => handleNavClick(index)}
                  >
                    <span>{(index + 1).toString().padStart(2, "0")}</span>
                    {item.title}
                  </button>
                ))}
              </div>
              <div className={styles["inbox__inner-image"]}>
                <Image src={inbox} alt="inbox" />
              </div>
              <div className={styles["inbox__inner-cards-outer"]}>
                {isMobile ? (
                  <div className={styles["inbox__inner-cards"]}>
                    {inboxList.map((item, index) => {
                      return <Item itemData={item} key={index} />;
                    })}
                  </div>
                ) : (
                  <motion.div
                    className={styles["inbox__inner-cards"]}
                    ref={cardsContainerRef}
                    style={{ y: yTransform2 }}
                  >
                    {inboxList.map((item, index) => {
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
        </div>
      </motion.div>
    </div>
  );
};

export default Inbox;
