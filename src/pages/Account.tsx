
import { useEffect, useState } from "react";
import { getCurrentUser } from "../lib/accounts";
import {
  getUserAlbums,
  type ListWithItems,
} from "../lib/albums";
import PageHeader from "../components/PageHeader";
import PlaylistCard from "../components/PlaylistCard";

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
    return <StatusScreen>Loading user...</StatusScreen>;
  }

  if (error) {
    return <StatusScreen>{error}</StatusScreen>;
  }

  return (
    <div>
      <PageHeader
        eyebrow="Profile"
        title={`Welcome, ${username}`}
        description={`${lists.length} ${lists.length === 1 ? "playlist" : "playlists"}`}
        media={
          <div
            className="flex size-28 shrink-0 items-center justify-center rounded-full bg-highlight text-5xl font-extrabold text-muted uppercase shadow-2xl shadow-black/50 sm:size-40 sm:text-7xl"
            aria-hidden="true"
          >
            {username.charAt(0)}
          </div>
        }
      />

      <section className="flex flex-col gap-6 px-5 pb-10 sm:px-8">
        <h2 className="text-2xl font-bold tracking-tight">My playlists</h2>

        {lists.length === 0 ? (
          <div className="rounded-lg bg-elevated px-6 py-12 text-center">
            <p className="text-lg font-bold">
              You haven't created any playlists yet.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {lists.map((list) => (
              <PlaylistCard key={list.id} list={list} showVisibility />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

// Centered message shown while the account loads or if it fails to load.
function StatusScreen({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-full items-center justify-center px-6 py-24">
      <p className="rounded-lg bg-elevated px-6 py-4 text-center text-muted">
        {children}
      </p>
    </div>
  );
}
