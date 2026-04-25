import { useSession } from "next-auth/react";
import { useRouter } from "next/router";
import { useEffect } from "react";
import styles from "./editor.module.css";

const EditorPage = () => {
  const { data, status }: any = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "loading") return;

    if (!data) {
      router.push("/auth/login");
      return;
    }

    if (data.user?.role !== "editor") {
      router.push("/");
    }
  }, [data, status, router]);

  if (status === "loading") {
    return <div className={styles.loading}>Loading...</div>;
  }

  if (!data || data.user?.role !== "editor") {
    return null;
  }

  return (
    <div className={styles.wrapper}>
      
      {/* HEADER */}
      <div className={styles.header}>
        <div>
          <h1>Editor Workspace ✍️</h1>
          <p>Welcome back, {data.user?.fullname}</p>
        </div>

        <div className={styles.badge}>
          EDITOR MODE
        </div>
      </div>

      {/* CONTENT GRID */}
      <div className={styles.grid}>
        
        <div className={styles.card}>
          <h3>📝 Write Article</h3>
          <p>Create and publish new content easily</p>
          <button>Open</button>
        </div>

        <div className={styles.card}>
          <h3>📁 Manage Content</h3>
          <p>Edit and organize your articles</p>
          <button>Open</button>
        </div>

        <div className={styles.card}>
          <h3>📊 Analytics</h3>
          <p>Check performance of your posts</p>
          <button>View</button>
        </div>

        <div className={styles.card}>
          <h3>💬 Comments</h3>
          <p>Moderate user interactions</p>
          <button>Review</button>
        </div>

      </div>

    </div>
  );
};

export default EditorPage;