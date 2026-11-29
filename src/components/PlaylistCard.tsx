import type { ListWithItems } from '../lib/albums'
import { GlobeIcon, LockIcon, MusicIcon } from './icons'

type PlaylistCardProps = {
  list: ListWithItems
  /** Show the Public / Private badge (used on the Account page). */
  showVisibility?: boolean
}

// Cover gradients. Each playlist gets one based on its id, so a
// playlist always keeps the same cover color.
const COVER_GRADIENTS = [
  'from-emerald-500 to-teal-800',
  'from-violet-500 to-indigo-900',
  'from-rose-500 to-red-900',
  'from-amber-400 to-orange-800',
  'from-sky-500 to-blue-900',
  'from-fuchsia-500 to-purple-900',
]

function coverGradient(id: string) {
  const sum = [...id].reduce((total, char) => total + char.charCodeAt(0), 0)
  return COVER_GRADIENTS[sum % COVER_GRADIENTS.length]
}

function formatDate(value: string) {
  return new Date(value).toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}

// A playlist with its cover, details and song list.
function PlaylistCard({ list, showVisibility = false }: PlaylistCardProps) {
  const songCount = list.items.length

  return (
    <article className="flex flex-col gap-4 rounded-lg bg-elevated p-4 transition-colors hover:bg-highlight">
      <div className="flex items-center gap-4">
        <div
          className={`flex size-16 shrink-0 items-center justify-center rounded-md bg-linear-to-br shadow-lg shadow-black/40 ${coverGradient(list.id)}`}
          aria-hidden="true"
        >
          <MusicIcon className="size-7 text-white/90" />
        </div>

        <div className="min-w-0">
          <h3 className="truncate text-lg font-bold" title={list.title}>
            {list.title}
          </h3>
          <p className="text-sm text-muted">
            {songCount} {songCount === 1 ? 'song' : 'songs'}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-muted">
        {showVisibility && (
          <span className="inline-flex items-center gap-1 rounded-full bg-black/40 px-2.5 py-1 font-semibold text-white">
            {list.is_public ? (
              <GlobeIcon className="size-3.5" />
            ) : (
              <LockIcon className="size-3.5" />
            )}
            {list.is_public ? 'Public' : 'Private'}
          </span>
        )}
        <span>Created {formatDate(list.created_at)}</span>
      </div>

      {songCount === 0 ? (
        <p className="text-sm text-faint">This playlist has no songs yet.</p>
      ) : (
        <ol className="flex flex-col border-t border-edge pt-2">
          {list.items.map((item, index) => (
            <li
              key={item.id}
              className="flex items-baseline gap-3 rounded px-1 py-1.5 text-sm"
            >
              <span className="w-5 shrink-0 text-right text-faint tabular-nums">
                {index + 1}
              </span>
              <span className="min-w-0 break-words">{item.text}</span>
            </li>
          ))}
        </ol>
      )}
    </article>
  )
}

export default PlaylistCard
