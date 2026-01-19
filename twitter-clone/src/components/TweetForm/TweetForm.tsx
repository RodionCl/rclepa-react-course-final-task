import { FormEvent, useState } from "react";
import styles from "./TweetForm.module.css";

interface TweetFormProps {
  onSubmit: (text: string) => Promise<void>;
  loading: boolean;
}

export default function TweetForm({ onSubmit, loading }: TweetFormProps) {
  const [text, setText] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!text.trim()) return;
    onSubmit(text);

    setText("");
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <textarea
        name="tweetText"
        className={styles.textarea}
        placeholder="What's happening?"
        value={text}
        onChange={(e) => setText(e.target.value)}
      ></textarea>
      <button disabled={loading} type="submit" className={styles.btnSubmit}>
        {loading ? "Tweeting..." : "Tweet"}
      </button>
    </form>
  );
}
