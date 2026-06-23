import Image from "next/image";
import styles from "./privacy.module.scss";
import bg from "@/assets/images/bgs/privacy.webp";
import LenisProvider from "../providers/LenisProvider";
const Privacy = () => {
  return (
    <>
      <LenisProvider />
      <div className={styles["hero"]}>
        <div className={styles["hero__bg"]}>
          <Image src={bg} alt="bg" />
        </div>
        <div className="auto__container">
          <div className={styles["hero__inner"]}>
            <div className={styles["hero__date"]}>
              Current as of 22 Dec 2025
            </div>
            <h2>Privacy Policy</h2>
            <p>
              Mailopoly respects your privacy and is committed to protecting
              your personal data. This Privacy Policy explains how we collect,
              use, store, and protect your information when you use our website
              and services.
            </p>
          </div>
        </div>
      </div>
      <div className={styles["privacy"]}>
        <div className="auto__container">
          <div className={styles["privacy__inner"]}>
            <div className={styles["privacy__block"]}>
              <h3>Information We Collect</h3>
              <p>
                We collect only the information necessary to provide and improve
                Mailopoly. This includes account details such as your email
                address, basic contact information, billing details processed by
                trusted payment providers, and communications you have with us.
              </p>
              <p>
                We also collect limited technical data automatically, such as
                device and browser information, IP address, and usage patterns,
                to ensure reliability, security, and performance.
              </p>
            </div>
            <div className={styles["privacy__block"]}>
              <h3>How We Use Your Information</h3>
              <p>
                Your information is used solely to operate Mailopoly, improve
                its features, communicate with you about updates or support
                requests, process payments, and protect the platform from abuse
                or fraud.
              </p>
              <p>
                We do not sell your data or use it for advertising purposes.
              </p>
              <div className={styles["privacy__block-item"]}>
                <p>
                  <strong>Cookies & Tracking Technologies</strong>
                </p>
                <p>
                  Mailopoly uses cookies and similar technologies to remember
                  your preferences, understand how the product is used, and
                  maintain security. You can control cookie settings through
                  your browser at any time.
                </p>
              </div>
              <div className={styles["privacy__block-item"]}>
                <p>
                  <strong>Data Retention</strong>
                </p>
                <p>
                  We keep your data only for as long as your account remains
                  active or as required by law. If you delete your account, your
                  email data is permanently removed within 30 days.
                </p>
              </div>
              <div className={styles["privacy__block-item"]}>
                <p>
                  <strong>Data Security</strong>
                </p>
                <p>
                  We protect your information using industry-standard security
                  practices, including encryption of data in transit and at
                  rest, strict access controls, and regular security reviews.
                  Mailopoly is SOC 2 Type II certified, reflecting our
                  commitment to enterprise-grade security.
                </p>
              </div>
              <div className={styles["privacy__block-item"]}>
                <p>
                  <strong>Third-Party Services</strong>
                </p>
                <p>
                  Mailopoly integrates with third-party services such as email
                  providers and payment processors. These services operate under
                  their own privacy policies, and we work only with providers
                  that meet strict security and privacy standards.
                </p>
              </div>
            </div>

            <div className={styles["privacy__block"]}>
              <h3>Changes to This Policy</h3>
              <p>
                We may update this Privacy Policy from time to time. Any changes
                will be reflected on this page with an updated date.
              </p>
            </div>
            <div className={styles["privacy__block"]}>
              <h3>Contact Us</h3>
              <p>
                If you have questions about privacy or data protection, you can
                contact us directly through the Mailopoly platform.
              </p>
            </div>
          </div>
        </div>
      </div>
      ;
    </>
  );
};

export default Privacy;
