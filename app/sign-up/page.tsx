import Link from "next/link";
import { CustomButton } from "../components/custom-button";
import { FormField } from "../components/form-field";
import { PassField } from "../components/pass-field";
import { arrowRight } from "../constants/SVG";
import LenisProvider from "../providers/LenisProvider";
import styles from "./sign-up.module.scss";
import Image from "next/image";
import bg from "@/assets/images/bgs/secondary.webp";
const SignUp = () => {
  return (
    <>
      <LenisProvider />
      <div className={styles["auth"]}>
        <div className={styles["auth__bg"]}>
          <Image src={bg} alt="bg" />
        </div>
        <div className="auto__container">
          <div className={styles["auth__inner"]}>
            <div className={styles["auth__head"]}>
              <h3>Register</h3>
              <p>Access your Mailopoly account</p>
            </div>

            <div className={styles["input"]}>
              <FormField
                type="email"
                label="Email"
                placeholder="Enter email address"
              />
            </div>
            <div className={styles["input"]}>
              <PassField placeholder="Enter your password" label="Password" />
            </div>
            <div className={styles["input"]}>
              <PassField
                placeholder="Repeat your password"
                label="Repeat Password"
              />
            </div>
            <div className={styles["auth__btns"]}>
              <CustomButton
                title="Sign up"
                styleType="primary"
                icon={arrowRight}
              />
            </div>
            <p className="ex">
              By continuing, you agree to our <Link href={"/terms"}>Terms</Link>
               and <Link href={"/privacy"}>Privacy Policy</Link>
            </p>
            <div className={styles["div"]}></div>
            <div className={styles["auth__more"]}>
              <CustomButton title="Continue with Google" styleType="stroke" />
              <CustomButton
                title="Continue with Microsoft"
                styleType="stroke"
              />
              <CustomButton title="Continue with Apple" styleType="stroke" />
              <CustomButton title="Continue with GitHub" styleType="stroke" />
            </div>
            <div className={styles["auth__foot"]}>
              <p>
                Already have an account? <Link href={"/sign-in"}>Sign In</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SignUp;
