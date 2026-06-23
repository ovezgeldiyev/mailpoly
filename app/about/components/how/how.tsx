"use client";
import { crossIcon, tickIcon } from "@/app/constants/SVG";
import styles from "./how.module.scss";
import whyShadow from "@/assets/images/home/why/whyShadow.webp";
import Image from "next/image";
import { motion } from "framer-motion";
import { fadeIn, fadeInUp } from "@/app/hooks/useAnimation";
const How = () => {
  return (
    <div className={styles["how"]}>
      <div className={styles["how__shadow"]}>
        <Image src={whyShadow} alt="dots" />
      </div>
      <div className="auto__container">
        <motion.h2 {...fadeInUp(0.2)}>How Mailopoly compares</motion.h2>
        <div className={styles["how__inner"]}>
          <motion.div {...fadeIn(0.4)} className={styles["table"]}>
            <div className={styles["thead"]}>
              <div className={styles["tr"]}>
                <div className={styles["th"]}></div>
                <div className={styles["th"]}>
                  <h3 className={styles["uniq"]}>Mailpoly</h3>
                </div>
                <div className={styles["th"]}>
                  <h3>Email apps</h3>
                  <p>Gmail / Outlook / Apple Mail</p>
                </div>
                <div className={styles["th"]}>
                  <h3>HEY.com</h3>
                </div>
                <div className={styles["th"]}>
                  <h3>AI apps</h3>
                  <p>ChatGPT / Claude / AI apps</p>
                </div>
              </div>
            </div>
            <div className={styles["tbody"]}>
              <div className={styles["tr"]}>
                <div className={styles["td"]}>
                  <p>Intelligent filtering</p>
                </div>
                <div className={styles["td"]}>
                  <span className={styles["tick"]}>{tickIcon}</span>
                </div>
                <div className={styles["td"]}>
                  <p>Manual rules</p>
                </div>
                <div className={styles["td"]}>
                  <p>Basic screening</p>
                </div>
                <div className={styles["td"]}>
                  <span>{crossIcon}</span>
                </div>
              </div>
              <div className={styles["tr"]}>
                <div className={styles["td"]}>
                  <p>Automatic info extraction</p>
                </div>
                <div className={styles["td"]}>
                  <span className={styles["tick"]}>{tickIcon}</span>
                </div>
                <div className={styles["td"]}>
                  <span>{crossIcon}</span>
                </div>
                <div className={styles["td"]}>
                  <span>{crossIcon}</span>
                </div>
                <div className={styles["td"]}>
                  <span>{crossIcon}</span>
                </div>
              </div>
              <div className={styles["tr"]}>
                <div className={styles["td"]}>
                  <p>Built-in AI assistant</p>
                </div>
                <div className={styles["td"]}>
                  <span className={styles["tick"]}>{tickIcon}</span>
                </div>
                <div className={styles["td"]}>
                  <span>{crossIcon}</span>
                </div>
                <div className={styles["td"]}>
                  <span>{crossIcon}</span>
                </div>
                <div className={styles["td"]}>
                  <span>{crossIcon}</span>
                </div>
              </div>
              <div className={styles["tr"]}>
                <div className={styles["td"]}>
                  <p>AI with email context</p>
                </div>
                <div className={styles["td"]}>
                  <span className={styles["tick"]}>{tickIcon}</span>
                </div>
                <div className={styles["td"]}>
                  <span>{crossIcon}</span>
                </div>
                <div className={styles["td"]}>
                  <span>{crossIcon}</span>
                </div>
                <div className={styles["td"]}>
                  <span>{crossIcon}</span>
                </div>
              </div>
              <div className={styles["tr"]}>
                <div className={styles["td"]}>
                  <p>Works with existing email accounts</p>
                </div>
                <div className={styles["td"]}>
                  <span className={styles["tick"]}>{tickIcon}</span>
                </div>
                <div className={styles["td"]}>
                  <span className={styles["tick"]}>{tickIcon}</span>
                </div>
                <div className={styles["td"]}>
                  <p>@hey.com only</p>
                </div>
                <div className={styles["td"]}>
                  <span>{crossIcon}</span>
                </div>
              </div>
              <div className={styles["tr"]}>
                <div className={styles["td"]}>
                  <p>All-in-one daily workflow</p>
                </div>
                <div className={styles["td"]}>
                  <span className={styles["tick"]}>{tickIcon}</span>
                </div>
                <div className={styles["td"]}>
                  <p>Partial</p>
                </div>
                <div className={styles["td"]}>
                  <p>Partial</p>
                </div>
                <div className={styles["td"]}>
                  <span>{crossIcon}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default How;
