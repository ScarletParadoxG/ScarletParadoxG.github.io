type AlertProps = {
  tone: 'error' | 'success'
  children: React.ReactNode
}

// Inline feedback message. Errors use role="alert" so screen readers
// announce them right away; success messages use role="status".
function Alert({ tone, children }: AlertProps) {
  const isError = tone === 'error'

  return (
    <p
      role={isError ? 'alert' : 'status'}
      className={[
        'rounded-md px-4 py-3 text-sm font-semibold',
        isError
          ? 'bg-danger/10 text-danger ring-1 ring-danger/40'
          : 'bg-accent/10 text-accent-bright ring-1 ring-accent/40',
      ].join(' ')}
    >
      {children}
    </p>
  )
}

export default Alert
