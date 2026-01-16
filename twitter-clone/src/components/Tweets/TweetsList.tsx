import { useEffect, useState } from "react";
import { useFetch } from "../../hooks/useFetch";
import { BACK_URL } from "../../constants/config";
import styles from "./Tweets.module.css";
import TweetItem from "./TweetItem";

interface Tweet {
  id: string;
  author_id: string;
  text: string;
}

export default function TweetsList() {
  const [tweets, setTweets] = useState<Tweet[]>([]);
  const { fetchData, loading, error } = useFetch();

  useEffect(() => {
    async function loadTweets() {
      const response = await fetchData(`${BACK_URL}/tweets`, {
        method: "GET",
      });
      setTweets(response as Tweet[]);
    }

    loadTweets();
  }, [fetchData]);

  if (loading) return <p>Loading....</p>;
  if (error) return <p>Issue at loading data</p>;
  return (
    <ul className={styles.list}>
      {tweets.map((tweet) => (
        <TweetItem key={tweet.id} author={tweet.author_id} text={tweet.text} />
      ))}
    </ul>
  );
}
