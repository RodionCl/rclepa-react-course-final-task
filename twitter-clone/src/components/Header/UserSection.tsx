import styles from "./Header.module.css";
import UserAvatar from "../UserAvatar/UserAvatar";
import { useUserData } from "../../context/UserData/useUserData";

export default function UserSection() {
  const { user, logout } = useUserData();
  if (!user) return <p>Please log in</p>;
  return (
    <div className={styles.userSection}>
      <p className={styles.userName}>{user.fullName}</p>
      <button aria-label="log out" className={styles.logOut} onClick={logout}>
        <UserAvatar userName={user.fullName} />
      </button>
    </div>
  );
}
