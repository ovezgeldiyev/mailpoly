"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import classNames from "classnames";

import styles from "./header.module.scss";
import logo from "@/assets/images/logo.svg";
import { CustomButton } from "../custom-button";
import useMobile from "@/app/hooks/useMobile";
import useHeader from "./useHeader";

const Header = () => {
  const { isMenuOpen, isSticky, toggleMenu, handleLinkClick } = useHeader(60);

  const isMobile = useMobile(840);
  const router = useRouter();

  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isMenuOpen || !isMobile) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        toggleMenu();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMenuOpen, isMobile, toggleMenu]);

  return (
    <div
      ref={headerRef}
      className={classNames(styles.header, {
        [styles.sticky]: isSticky,
        [styles.active]: isMenuOpen,
      })}
    >
      <div className="auto__container">
        <div className={styles["header__inner"]}>
          <Link
            href="/"
            onClick={handleLinkClick}
            className={styles["header__inner-logo"]}
          >
            <Image src={logo} alt="logo" />
          </Link>

          <div
            className={classNames(styles.nav, {
              [styles.active]: isMenuOpen,
            })}
          >
            <div className={styles["nav__inner"]}>
              <div className={styles["nav__inner-links"]}>
                <Link href="/about" onClick={handleLinkClick}>
                  About Us
                </Link>
                <Link href="/security" onClick={handleLinkClick}>
                  Security
                </Link>
                <Link href="/contact" onClick={handleLinkClick}>
                  Connect
                </Link>
              </div>

              {isMobile && (
                <div className={styles["nav__inner-btn"]}>
                  <CustomButton
                    styleType="white"
                    title="Get Started"
                    onClick={() => {
                      handleLinkClick();
                      router.push("/sign-in");
                    }}
                  />
                </div>
              )}
              {/* <button
                onClick={toggleTheme}
                className={styles["theme-toggle"]}
                aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
              >
                {theme === "system" ? "🌓" : isDark ? "🌙" : "☀️"}
              </button> */}
            </div>
          </div>

          <div
            className={classNames(styles.burger, {
              [styles.active]: isMenuOpen,
            })}
            onClick={toggleMenu}
          >
            <div className={styles.burger__inner}>
              <span />
            </div>
          </div>

          {!isMobile && (
            <CustomButton
              styleType="white"
              title="Get Started"
              onClick={() => router.push("/sign-in")}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export { Header };
