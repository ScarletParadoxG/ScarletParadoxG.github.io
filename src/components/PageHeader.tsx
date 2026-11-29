type PageHeaderProps = {
  /** Small label above the title, e.g. "Discover". */
  eyebrow?: string
  title: React.ReactNode
  description?: React.ReactNode
  /** Optional element shown to the left of the text (e.g. an avatar). */
  media?: React.ReactNode
  /** Optional buttons shown on the right. */
  actions?: React.ReactNode
}

// The large gradient banner at the top of each main page.
function PageHeader({
  eyebrow,
  title,
  description,
  media,
  actions,
}: PageHeaderProps) {
  return (
    <header className="bg-linear-to-b from-accent/35 via-accent/10 to-surface px-5 pt-10 pb-8 sm:px-8 sm:pt-16">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end">
          {media}

          <div>
            {eyebrow && (
              <p className="text-sm font-bold text-white/80">{eyebrow}</p>
            )}
            <h1 className="mt-1 text-4xl font-extrabold tracking-tight text-balance sm:text-6xl">
              {title}
            </h1>
            {description && (
              <p className="mt-3 max-w-xl text-muted">{description}</p>
            )}
          </div>
        </div>

        {actions && <div className="shrink-0">{actions}</div>}
      </div>
    </header>
  )
}

export default PageHeader
