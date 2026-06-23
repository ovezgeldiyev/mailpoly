"use client";
import { useEffect, useRef } from "react";
import styles from "./features.module.scss";
import { starsIcon } from "@/app/constants/SVG";
import { featuresList } from "@/app/constants/modul";

const Features = () => {
  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const items = Array.from(scroller.children);

    items.forEach((item) => {
      const clone = item.cloneNode(true) as HTMLElement;
      clone.setAttribute("aria-hidden", "true");
      scroller.appendChild(clone);
    });
  }, []);

  return (
    <section className={styles.features}>
      <div className={styles.marquee}>
        <div className={styles.scroller} ref={scrollerRef}>
          {featuresList.map((item, index) => (
            <div className={styles.featuresItem} key={index}>
              {starsIcon}
              <h3>{item.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
