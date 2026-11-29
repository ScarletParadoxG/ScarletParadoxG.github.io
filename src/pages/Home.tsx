import { useCallback, useEffect, useState } from 'react'
import {
  getPublicAlbums,
  type ListWithItems,
} from '../lib/albums'
import Alert from '../components/Alert'
import PageHeader from '../components/PageHeader'
import PlaylistCard from '../components/PlaylistCard'
import { RefreshIcon } from '../components/icons'

function Home() {
  const [lists, setLists] = useState<ListWithItems[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadLists = useCallback(async () => {
    setError('')

    try {
      const publicLists = await getPublicAlbums()
      setLists(publicLists)
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Could not load lists.'
      )
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void loadLists()
  }, [loadLists])

  return (
    <div>
      <PageHeader
        eyebrow="Discover"
        title="Public playlists"
        description="Create a playlist to share it with everyone."
        actions={
          <button
            type="button"
            className="btn-secondary"
            onClick={() => void loadLists()}
          >
            <RefreshIcon className="size-4" />
            Refresh playlists
          </button>
        }
      />

      <section aria-label="Public playlists" className="flex flex-col gap-6 px-5 pb-10 sm:px-8">
        {error && <Alert tone="error">{error}</Alert>}

        {loading ? (
          <p className="animate-pulse text-muted">Loading playlists...</p>
        ) : lists.length === 0 ? (
          <div className="rounded-lg bg-elevated px-6 py-12 text-center">
            <p className="text-lg font-bold">No playlists yet.</p>
            <p className="mt-1 text-muted">Create the first one!</p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {lists.map((list) => (
              <PlaylistCard key={list.id} list={list} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default Home
