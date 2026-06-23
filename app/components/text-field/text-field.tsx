import { useState, type ChangeEventHandler } from "react";
import styles from "./text-field.module.scss";
import classNames from "classnames";
const TextField = ({
  value,
  row,
  placeholder,
  onChange,
  reResize,
  disabled,
  label,
}: {
  value?: string;
  disabled?: boolean;
  row?: number;
  placeholder?: string;
  reResize?: boolean;
  label?: string;
  onChange?: ChangeEventHandler<HTMLTextAreaElement> | undefined;
}) => {
  const [more, setMore] = useState(false);
  return (
    <div className={styles["input__outer"]}>
      {label && <label htmlFor={label}>{label}</label>}
      <div className={styles["input"]}>
        <textarea
          name=""
          id={label}
          rows={row ? row : more ? 10 : 5}
          placeholder={placeholder ? placeholder : ""}
          value={value}
          onChange={onChange}
          disabled={disabled}
        ></textarea>
        {!reResize && (
          <div
            onClick={() => setMore(!more)}
            className={classNames(styles["more"], {
              [styles.active]: more,
            })}
          ></div>
        )}
      </div>
    </div>
  );
};
export { TextField };
