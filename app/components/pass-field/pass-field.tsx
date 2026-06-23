"use client";
import { ChangeEventHandler, useState } from "react";
import styles from "./pass-field.module.scss";
import classNames from "classnames";
import { eyeIcon } from "@/app/constants/SVG";
const PassField = ({
  error,
  value,
  placeholder,
  onChange,
  disabled,
  label,
}: {
  error?: boolean;
  value?: string;
  placeholder?: string;
  onChange?: ChangeEventHandler<HTMLInputElement> | undefined;
  disabled?: boolean;
  label?: string;
}) => {
  const [isShwon, setIsShwon] = useState(false);
  return (
    <div className={styles["input__outer"]}>
      {label && <label htmlFor={label}>{label}</label>}
      <div
        className={classNames(styles["input"], {
          [styles.error]: error,
        })}
      >
        <input
          id={label ? label : ""}
          disabled={disabled}
          type={isShwon ? "text" : "password"}
          placeholder={placeholder ? placeholder : ""}
          value={value}
          onChange={onChange}
        />
        <button type="button" onClick={() => setIsShwon(!isShwon)}>
          {eyeIcon}
        </button>
      </div>
    </div>
  );
};
export { PassField };
