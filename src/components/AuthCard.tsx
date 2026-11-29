import { LogoMark } from './icons'

type AuthCardProps = {
  title: string
  description?: string
  children: React.ReactNode
  /** Optional content below the card body, e.g. a "Sign up" link. */
  footer?: React.ReactNode
}

// Centered card used by the Login, Signup and Logout screens.
function AuthCard({ title, description, children, footer }: AuthCardProps) {
  return (
    <div className="flex min-h-full items-center justify-center bg-linear-to-b from-highlight to-surface px-4 py-12">
      <div className="w-full max-w-md rounded-xl bg-canvas px-6 py-10 shadow-2xl shadow-black/50 sm:px-10">
        <div className="mb-8 text-center">
          <LogoMark className="mx-auto size-10" />
          <h1 className="mt-5 text-3xl font-extrabold tracking-tight">
            {title}
          </h1>
          {description && <p className="mt-2 text-muted">{description}</p>}
        </div>

        {children}

        {footer && (
          <div className="mt-8 border-t border-edge pt-6 text-center text-sm text-muted">
            {footer}
          </div>
        )}
      </div>
    </div>
  )
}

export default AuthCard
