import { Join } from "../components/join";
import About from "./components/about/about";
import Intro from "./components/intro/intro";
import Partners from "./components/partners/partners";
import Price from "./components/price/price";
import Reviews from "./components/reviews/reviews";
import Why from "./components/why/why";
import styles from "./home.module.scss";
import Assist from "./components/assist/assist";
import LenisProvider from "../providers/LenisProvider";
export default function Home() {
  return (
    <>
      <LenisProvider />
      <div className="overflow-hidden">
        <Intro />
        <About />
      </div>

      <Assist />
      <div className="overflow-hidden">
        <Why />
        <div className={styles["revPrice"]}>
          <Reviews />
          <Price />
        </div>

        <Partners />
        <Join type="primary" />
      </div>
    </>
  );
}
