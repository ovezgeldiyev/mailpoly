"use client";
import styles from "./what.module.scss";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import { whatList } from "@/app/constants/modul";
import Image from "next/image";
import { IWhatItem } from "@/app/constants/interface";
import { arrowR } from "@/app/constants/SVG";
import bg from "@/assets/images/about/what.webp";
import { motion } from "framer-motion";
import { fadeInLeft } from "@/app/hooks/useAnimation";
const Item = ({ itemData }: { itemData: IWhatItem }) => {
  return (
    <div className={styles["item"]}>
      <div className={styles["item__image"]}>
        <Image src={itemData.image} alt="icon" />
      </div>
      <h3>{itemData.title}</h3>
      <p>{itemData.text}</p>
    </div>
  );
};
const What = () => {
  return (
    <div className={styles["what"]}>
      <div className={styles["what__bg"]}>
        <Image src={bg} alt="bg" />
      </div>
      <div className="auto__container">
        <div className={styles["what__head"]}>
          <motion.h2 {...fadeInLeft(0.2)}>
            What Makes Mailopoly Different
          </motion.h2>
          <div className={styles["what__head-arrows"]}>
            <button type="button" className="swiper-button-prev">
              {arrowR}
            </button>
            <button type="button" className="swiper-button-next">
              {arrowR}
            </button>
          </div>
        </div>
        <div className={styles["what__inner"]}>
          <Swiper
            modules={[Navigation]}
            navigation={{
              nextEl: ".swiper-button-prev",
              prevEl: ".swiper-button-next",
            }}
            speed={800}
            slidesPerView={1}
            spaceBetween={16}
            breakpoints={{
              540: {
                slidesPerView: 1.5,
              },
              650: {
                slidesPerView: 2,
              },
              768: {
                slidesPerView: 2.5,
              },
              900: {
                slidesPerView: 3,
              },
              1024: {
                slidesPerView: 3.5,
              },
            }}
            className={styles["reviews__inner-slider"]}
          >
            {whatList.map((item, index) => (
              <SwiperSlide key={index}>
                <Item itemData={item} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
};

export default What;
