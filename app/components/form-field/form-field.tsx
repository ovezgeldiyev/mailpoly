import { ChangeEventHandler } from "react";
import styles from "./form-field.module.scss";
import classNames from "classnames";
const FormField = ({
  error,
  errorText,
  value,
  type,
  placeholder,
  onChange,
  disabled,
  label,
}: {
  error?: boolean;
  errorText?: string;
  value?: string;
  placeholder?: string;
  type?: "text" | "email" | "number" | "name" | "password";
  onChange?: ChangeEventHandler<HTMLInputElement> | undefined;
  disabled?: boolean;
  label?: string;
}) => {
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
          type={type ? type : "text"}
          placeholder={placeholder ? placeholder : ""}
          value={value}
          onChange={onChange}
        />
        {error && <p className={styles["error"]}>{errorText}</p>}
      </div>
    </div>
  );
};
export { FormField };
