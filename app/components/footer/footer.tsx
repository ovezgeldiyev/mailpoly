import Image from "next/image";
import styles from "./footer.module.scss";
import logo from "@/assets/images/logo.svg";
import Link from "next/link";
const Footer = () => {
  return (
    <div className={styles["footer"]}>
      <div className="auto__container">
        <div className={styles["footer__inner"]}>
          <div className={styles["footer__inner-logo"]}>
            <Image src={logo} alt="logo" />
          </div>
          <div className={styles["footer__inner-links"]}>
            <Link href={"/about"}>About Us</Link>
            <Link href={"/security"}>Security</Link>
            <Link href={"contact"}>Connect</Link>
            <Link href={"/privacy"}>Privacy Policy</Link>
            <Link href={"/privacy"}>Terms of Use</Link>
          </div>
        </div>
        <p>© 2025 Mailopoly. All rights reserved.</p>
      </div>
    </div>
  );
};

export { Footer };
