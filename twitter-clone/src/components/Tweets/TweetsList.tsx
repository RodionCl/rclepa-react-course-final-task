import styles from "./Tweets.module.css";
import TweetItem from "./TweetItem";
import { Tweet } from "../../utils/tweets";

interface TweetsListProps {
  tweets: Tweet[];
  loading: boolean;
  error: string | null;
}

export default function TweetsList({
  tweets,
  loading,
  error,
}: TweetsListProps) {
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
