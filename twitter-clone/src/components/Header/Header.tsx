import Brand from "./Brand";
import styles from "./Header.module.css";
import UserSection from "./UserSection";

export default function Header() {
  return (
    <header className={styles.header}>
      <Brand />
      <UserSection />
    </header>
  );
}
