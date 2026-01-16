import styles from "./UserAvatar.module.css";
export default function UserAvatar({ userName }: { userName: string }) {
  const userInitials = userName
    .split(" ")
    .map((sp: string) => sp[0].toUpperCase())
    .join("");
  return <div className={styles.userAvatar}>{userInitials}</div>;
}
