import { useState } from 'react'
import { createAlbum } from '../lib/albums'


function PlaylistCreation() {
  const [title, setTitle] = useState('')
  const [itemText, setItemText] = useState('')
  const [isPublic, setIsPublic] = useState(true)
  const [items, setItems] = useState<string[]>([])
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  function addItem() {
    const cleanItem = itemText.trim()

    if (!cleanItem) return

    setItems((current) => [...current, cleanItem])
    setItemText('')
    setMessage('')
  }

  async function handleCreateList(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault()
    setError('')
    setMessage('')

    if (!title.trim()) {
      setError('Please enter an Album title.')
      return
    }

    setSaving(true)

    try {
      await createAlbum(title, items, isPublic)
      setTitle('')
      setItemText('')
      setItems([])
      setMessage(isPublic ? 'Your public album was created!' : 'Your private album was created!')
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Could not create album.'
      )
    } finally {
      setSaving(false)
    }
  }

  return (
    <main>
    <h1>Create a playlist!</h1>
      <p>Create an playlist to share it with everyone.</p>

      <section>
        <h2>Create a playlist</h2>
        <h3>Playlist's must have at least 3 songs</h3>

        <form onSubmit={handleCreateList}>
          <label htmlFor="list-title">Playlist title</label>
          <input
            id="list-title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Sweet Beats"
            maxLength={120}
            required
          />

          <h3>Songs</h3>

          <div>
            <input
              value={itemText}
              onChange={(event) => setItemText(event.target.value)}
              placeholder="Add song title"
              maxLength={300}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  event.preventDefault()
                  addItem()
                }
              }}
            />

            <button type="button" onClick={addItem}>
              Add song
            </button>
          </div>

          {items.length > 0 && (
            <ul>
              {items.map((item, index) => (
                <li key={`${item}-${index}`}>
                  {item}
                  <button
                    type="button"
                    onClick={() =>
                      setItems((current) =>
                        current.filter((_, i) => i !== index)
                      )
                    }
                    aria-label={`Remove ${item}`}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
          <div>
            <label>
              <input 
                type="checkbox"
                checked={isPublic}
                onChange={(e) => setIsPublic(e.target.checked)}
              />
              Make this playlist public?
            </label>
          </div>
          <button type="submit" disabled={saving}>
            {saving ? 'Saving...' : 'Create album'}
          </button>
        </form>

        {error && <p role="alert">{error}</p>}
        {message && <p role="status">{message}</p>}
      </section>

      <hr />
    </main>
  )
}

export default PlaylistCreation;