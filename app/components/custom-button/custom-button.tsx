"use client";
import { ReactNode, useState } from "react";
import { useRouter } from "next/navigation";
import classNames from "classnames";
import styles from "./custom-button.module.scss";

type IButtonProps = {
  onClick?: () => void;
  href?: string;
  title: string;
  size?: string;
  ariaLabel?: string;
  styleType: string;
  externalLink?: string;
  icon?: ReactNode;
};

const CustomButton = ({
  onClick,
  href,
  title,
  ariaLabel,
  styleType,
  externalLink,
  icon,
}: IButtonProps) => {
  const router = useRouter();

  const handleClick = () => {
    if (onClick) {
      onClick();
    }

    if (href) {
      router.push(href);
      return;
    }

    if (externalLink) {
      window.open(externalLink, "_blank", "noopener,noreferrer");
      return;
    }
  };

  return (
    <button
      type="button"
      className={classNames(styles["button"], {
        [styles.primary]: styleType === "primary",
        [styles.stroke]: styleType === "stroke",
        [styles.white]: styleType === "white",
      })}
      onClick={handleClick}
      aria-label={ariaLabel ? ariaLabel : "Button"}
    >
      <span>{title}</span>
      {icon && <i>{icon}</i>}
    </button>
  );
};

export { CustomButton };
