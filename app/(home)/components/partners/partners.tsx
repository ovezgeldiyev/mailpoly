"use client";

import { useEffect, useRef } from "react";
import styles from "./partners.module.scss";
import { partnersList } from "@/app/constants/modul";
import Image from "next/image";
import dots from "@/assets/images/dots/square.webp";
export default function Partners() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const ulContent = Array.from(scroller.children);
    ulContent.forEach((item) => {
      const duplicate = item.cloneNode(true) as HTMLElement;
      duplicate.setAttribute("aria-hidden", "true");
      scroller.appendChild(duplicate);
    });
  }, []);

  return (
    <div className={styles["partners"]}>
      <div className={styles["partners__left"]}>
        <Image src={dots} alt="dots" />
      </div>{" "}
      <div className={styles["partners__right"]}>
        <Image src={dots} alt="dots" />
      </div>
      <h2>Partners</h2>
      <div className={styles.marquee} ref={containerRef}>
        <ul className={styles.scroller} ref={scrollerRef}>
          {partnersList.map((partner, index) => (
            <li key={index} className={styles.partner}>
              <Image
                src={partner.logo}
                alt={"Partner"}
                width={140}
                height={48}
                loading="lazy"
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
