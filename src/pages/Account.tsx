
import { useEffect, useState } from "react";
import { getCurrentUser } from "../lib/accounts";
import {
  getUserAlbums,
  type ListWithItems,
} from "../lib/albums";

export default function Account() {
  const [username, setUsername] = useState("");
  const [lists, setLists] = useState<ListWithItems[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getUser() {
      try {
        const user = await getCurrentUser();

         if (!user) {
         setError("No user logged in.");
         return;
      }

      const currentUsername = user.user_metadata.username;

        setUsername(currentUsername || "Unknown User");

        // Load albums created by this user
        const userAlbums = await getUserAlbums();
        setLists(userAlbums);

      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Could not retrieve account."
        );
      } finally {
        setLoading(false);
      }
    }

    getUser();
  }, []);

  if (loading) {
    return <p>Loading user...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div>
      <h1>Welcome {username}</h1>

      <hr />

      <section>
        <h2>My Albums</h2>

        {lists.length === 0 ? (
          <p>You haven't created any albums yet.</p>
        ) : (
          lists.map((list) => (
            <article key={list.id}>
              <h3>{list.title}</h3>

              <p>
                Visibility:{" "}
                {list.is_public ? "Public" : "Private"}
              </p>

              <p>
                Created:{" "}
                {new Date(list.created_at).toLocaleString()}
              </p>

              {list.items.length === 0 ? (
                <p>This album has no songs.</p>
              ) : (
                <ul>
                  {list.items.map((item) => (
                    <li key={item.id}>
                      {item.text}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))
        )}
      </section>
    </div>
  );
}
