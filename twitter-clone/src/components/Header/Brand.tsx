import Logo from "../../icons/Logo";
import styles from "./Header.module.css";

export default function Brand() {
  return (
    <div className={styles.brand}>
      <Logo />
      <p className={styles.brandTitle}>Another Twitter Clone</p>
    </div>
  );
}
