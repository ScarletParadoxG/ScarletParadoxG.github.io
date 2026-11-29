import { useCallback, useEffect, useState } from 'react'
import {
  createAlbum,
  getPublicAlbums,
  type ListWithItems,
} from '../lib/albums'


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
    <main>
<h1>OpenAux</h1>
      <p>Create an album to share it with everyone.</p>

      <section>
        <h2>Public albums</h2>

        <button type="button" onClick={() => void loadLists()}>
          Refresh lists
        </button>

        {loading ? (
          <p>Loading lists...</p>
        ) : lists.length === 0 ? (
          <p>No albums yet. Create the first one!</p>
        ) : (
          lists.map((list) => (
            <article key={list.id}>
              <h3>{list.title}</h3>
              <p>
                Created{' '}
                {new Date(list.created_at).toLocaleString()}
              </p>

              {list.items.length === 0 ? (
                <p>This list has no items.</p>
              ) : (
                <ul>
                  {list.items.map((item) => (
                    <li key={item.id}>{item.text}</li>
                  ))}
                </ul>
              )}
            </article>
          ))
        )}
      </section>
    </main>
  )
}

export default Home;