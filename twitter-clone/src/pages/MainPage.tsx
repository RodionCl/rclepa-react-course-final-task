import Header from "../components/Header/Header";
import TweetsList from "../components/Tweets/TweetsList";
import styles from "./Pages.module.css";

export default function MainPage() {
  return (
    <div>
      <Header />
      <main className={styles.main}>
        <TweetsList />
      </main>
    </div>
  );
}
