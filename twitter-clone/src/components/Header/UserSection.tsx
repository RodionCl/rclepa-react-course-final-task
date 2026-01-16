import styles from "./Header.module.css";
import { User } from "../../interfaces/User";
import UserAvatar from "../UserAvatar/UserAvatar";

const user = JSON.parse(localStorage.getItem("user")!) as User;

export default function UserSection() {
  return (
    <div className={styles.userSection}>
      <p className={styles.userName}>{user.fullName}</p>
      <UserAvatar userName={user.fullName} />
    </div>
  );
}
