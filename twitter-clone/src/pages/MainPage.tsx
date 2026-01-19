import { useCallback, useEffect, useState } from "react";
import Header from "../components/Header/Header";
import TweetForm from "../components/TweetForm/TweetForm";
import TweetsList from "../components/Tweets/TweetsList";
import { BACK_URL } from "../constants/config";
import { useFetch } from "../hooks/useFetch";
import styles from "./Pages.module.css";
import { Tweet } from "../utils/tweets";
import { useUserData } from "../context/UserData/useUserData";

export default function MainPage() {
  const { fetchData, loading } = useFetch();
  const [tweets, setTweets] = useState<Tweet[]>([]);
  const {
    fetchData: fetchTweets,
    loading: loadingTweets,
    error: errorTweets,
  } = useFetch();
  const { user } = useUserData();

  const loadTweets = useCallback(async () => {
    const response = await fetchTweets(`${BACK_URL}/tweets?_sort=-id`, {
      method: "GET",
    });
    setTweets(response as Tweet[]);
  }, [fetchTweets]);

  useEffect(() => {
    loadTweets();
  }, [loadTweets]);

  async function onSubmit(text: string) {
    await fetchData(`${BACK_URL}/tweets`, {
      method: "POST",
      body: { author_id: user?.id, text },
    });
    await loadTweets();
  }

  return (
    <div>
      <Header />
      <main className={styles.main}>
        <TweetForm onSubmit={onSubmit} loading={loading} />
        <TweetsList
          tweets={tweets}
          loading={loadingTweets}
          error={errorTweets}
        />
      </main>
    </div>
  );
}
