import styles from "./Tweets.module.css";
import UserAvatar from "../UserAvatar/UserAvatar";

interface TweetItemProps {
  author: string;
  text: string;
}

export default function TweetItem({ author, text }: TweetItemProps) {
  return (
    <li className={styles.tweet}>
      <UserAvatar userName={author} />
      <div>
        <p className={styles.tweetUser}>{author}</p>
        <p
          className={styles.tweetText}
          dangerouslySetInnerHTML={{ __html: text }}
        ></p>
      </div>
    </li>
  );
}
