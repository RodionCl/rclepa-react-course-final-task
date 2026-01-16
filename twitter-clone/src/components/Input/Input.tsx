import { InputHTMLAttributes } from "react";
import styles from "./Input.module.css";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  touched?: boolean;
}

export default function Input({ error, touched, ...props }: InputProps) {
  const showError = touched && error;

  return (
    <div className={styles.field}>
      <input
        {...props}
        className={`${styles.input} ${showError ? styles.error : ""}`}
      />
      {showError && <span className={styles.errorText}>{error}</span>}
    </div>
  );
}
