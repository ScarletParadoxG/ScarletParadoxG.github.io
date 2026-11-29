import { useState } from 'react'
import { createAlbum } from '../lib/albums'
import Alert from '../components/Alert'
import PageHeader from '../components/PageHeader'
import { CloseIcon, PlusIcon } from '../components/icons'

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
      setMessage(isPublic ? 'Your public playlist was created!' : 'Your private playlist was created!')
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Could not create album.'
      )
    } finally {
      setSaving(false)
    }
  }

  return (
    <div>
      <PageHeader
        eyebrow="New playlist"
        title="Create a playlist"
        description="Build a playlist and share it with everyone."
      />

      <section className="px-5 pb-12 sm:px-8">
        <form
          onSubmit={handleCreateList}
          className="flex max-w-2xl flex-col gap-8"
        >
          {/* Title */}
          <div>
            <label htmlFor="list-title" className="field-label">
              Playlist title
            </label>
            <input
              id="list-title"
              className="field-input"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Sweet Beats"
              maxLength={120}
              required
            />
          </div>

          {/* Songs */}
          <div>
            <div className="mb-2 flex items-baseline justify-between gap-4">
              <label htmlFor="song-title" className="text-sm font-bold">
                Songs
              </label>
              <span className="text-sm text-muted">
                {items.length} added
              </span>
            </div>

            <div className="flex gap-2">
              <input
                id="song-title"
                className="field-input"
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

              <button
                type="button"
                className="btn-secondary shrink-0"
                onClick={addItem}
              >
                <PlusIcon className="size-4" />
                Add song
              </button>
            </div>
            <p className="field-hint">Playlists must have at least 3 songs.</p>

            {items.length > 0 && (
              <ol className="mt-4 flex flex-col rounded-lg bg-elevated p-2">
                {items.map((item, index) => (
                  <li
                    key={`${item}-${index}`}
                    className="flex items-center gap-3 rounded-md px-2 py-2 hover:bg-highlight"
                  >
                    <span className="w-5 shrink-0 text-right text-sm text-faint tabular-nums">
                      {index + 1}
                    </span>
                    <span className="min-w-0 flex-1 break-words">{item}</span>
                    <button
                      type="button"
                      className="btn-icon shrink-0"
                      onClick={() =>
                        setItems((current) =>
                          current.filter((_, i) => i !== index)
                        )
                      }
                      aria-label={`Remove ${item}`}
                    >
                      <CloseIcon className="size-4" />
                    </button>
                  </li>
                ))}
              </ol>
            )}
          </div>

          {/* Visibility: a checkbox styled as a toggle switch */}
          <label className="flex cursor-pointer items-center justify-between gap-4 rounded-lg bg-elevated px-4 py-4">
            <span>
              <span className="block font-bold">Make this playlist public</span>
              <span className="block text-sm text-muted">
                Public playlists appear on the Home page for everyone.
              </span>
            </span>

            <span className="relative inline-flex shrink-0">
              <input
                type="checkbox"
                className="peer sr-only"
                checked={isPublic}
                onChange={(e) => setIsPublic(e.target.checked)}
              />
              <span
                className="h-6 w-11 rounded-full bg-faint transition-colors peer-checked:bg-accent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-white"
                aria-hidden="true"
              />
              <span
                className="absolute top-1 left-1 size-4 rounded-full bg-white shadow transition-transform peer-checked:translate-x-5"
                aria-hidden="true"
              />
            </span>
          </label>

          {error && <Alert tone="error">{error}</Alert>}
          {message && <Alert tone="success">{message}</Alert>}

          <div>
            <button type="submit" className="btn-primary" disabled={saving}>
              {saving ? 'Saving...' : 'Create playlist'}
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}

export default PlaylistCreation
