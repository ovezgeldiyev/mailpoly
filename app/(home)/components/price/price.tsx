"use client";
import { arrowR, tickIcon } from "@/app/constants/SVG";
import styles from "./price.module.scss";
import { priceList } from "@/app/constants/modul";
import { IPriceItem } from "@/app/constants/interface";
import { CustomButton } from "@/app/components/custom-button";
import Image from "next/image";
import shadow from "@/assets/images/price/price.webp";
import { fadeIn, fadeInUp } from "@/app/hooks/useAnimation";
import { motion } from "framer-motion";

const Item = ({ itemData }: { itemData: IPriceItem }) => {
  return (
    <div className={styles["item"]}>
      <div className={styles["item__head"]}>
        <h3>{itemData.title}</h3>
        <p>{itemData.text}</p>
      </div>
      <div className={styles["item__price"]}>
        ${itemData.price}
        <small>/mo</small>
      </div>
      <div className={styles["item__btn"]}>
        <CustomButton title="Select Plan" styleType="stroke" />
      </div>
      <div className={styles["item__list"]}>
        <p>What you will get</p>
        <ul>
          {itemData.list.map((item, index) => {
            return (
              <li key={index}>
                {tickIcon}
                {item.text}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};
const Price = () => {
  return (
    <div  className={styles["price"]}>
      <div className={styles["price__shadow"]}>
        <Image src={shadow} alt="shadow" />
      </div>
      <div className="auto__container">
        <motion.div {...fadeInUp(0.3)} className={styles["price__head"]}>
          <h2>Simple pricing. Serious time savings</h2>
          <p>
            Annual Discount: <span>30% off</span>
          </p>
        </motion.div>

        <motion.div {...fadeIn(0.4)} className={styles["price__inner"]}>
          {priceList.map((item, index) => {
            return <Item itemData={item} key={index} />;
          })}
        </motion.div>
        <motion.div {...fadeInUp(0.5)} className={styles["price__foot"]}>
          <p>Start Free — Feel the difference in 48 hours {arrowR}</p>
        </motion.div>
      </div>
    </div>
  );
};

export default Price;
