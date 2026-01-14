import { FormEventHandler, ReactNode } from "react";
import styles from "./AuthForm.module.css";

interface AuthFormProps {
  title: string;
  buttonText: string;
  children: ReactNode;
  footer?: ReactNode;
  onSubmit?: FormEventHandler<HTMLFormElement>;
}

export default function AuthForm({
  title,
  buttonText,
  children,
  footer,
  onSubmit,
}: AuthFormProps) {
  return (
    <div className={styles.sign}>
      <form className={styles.form} onSubmit={onSubmit}>
        <p className={styles.formTitle}>{title}</p>

        {children}

        <button type="submit" className={styles.formBtn}>
          {buttonText}
        </button>
      </form>

      {footer}
    </div>
  );
}
