import { Link, NavLink } from 'react-router-dom'
import {
  HomeIcon,
  LoginIcon,
  LogoMark,
  LogoutIcon,
  PlusSquareIcon,
  UserIcon,
} from './icons'

type SidebarProps = {
  loggedIn: boolean
}

type NavItemProps = {
  to: string
  label: string
  icon: React.ReactNode
  end?: boolean
}

// One link in the sidebar. The active page is highlighted,
// with a small accent bar on desktop.
function NavItem({ to, label, icon, end }: NavItemProps) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        [
          'group relative flex items-center gap-2 rounded-md px-3 py-2 text-sm font-bold transition-colors md:gap-4 md:text-base',
          isActive
            ? 'bg-highlight text-white'
            : 'text-muted hover:bg-highlight/50 hover:text-white',
        ].join(' ')
      }
    >
      {({ isActive }) => (
        <>
          <span
            className={[
              'absolute inset-y-2 left-0 hidden w-1 rounded-full bg-accent md:block',
              isActive ? 'opacity-100' : 'opacity-0',
            ].join(' ')}
            aria-hidden="true"
          />
          {icon}
          <span>{label}</span>
        </>
      )}
    </NavLink>
  )
}

// App navigation: a sidebar on desktop, a compact top bar on phones.
function Sidebar({ loggedIn }: SidebarProps) {
  return (
    <aside className="flex shrink-0 flex-col gap-2 md:w-64">
      {/* Phones: logo and Login/Logout on the first row, page links below.
          Desktop: a column with Login/Logout pushed to the bottom. */}
      <nav
        aria-label="Main"
        className="flex flex-wrap items-center gap-3 rounded-lg bg-surface p-3 md:h-full md:flex-col md:flex-nowrap md:items-stretch md:gap-6 md:p-4"
      >
        <Link
          to="/"
          className="flex flex-1 items-center gap-2 px-2 md:flex-none md:px-3 md:pt-2"
        >
          <LogoMark className="size-8" />
          <span className="text-xl font-extrabold tracking-tight">
            OpenAux
          </span>
        </Link>

        <div className="order-2 flex w-full gap-1 md:flex-col">
          <NavItem
            to="/"
            end
            label="Home"
            icon={<HomeIcon className="size-5 md:size-6" />}
          />
          <NavItem
            to="/playlist"
            label="Create"
            icon={<PlusSquareIcon className="size-5 md:size-6" />}
          />
          <NavItem
            to="/account"
            label="Account"
            icon={<UserIcon className="size-5 md:size-6" />}
          />
        </div>

        <div className="order-1 md:order-3 md:mt-auto md:border-t md:border-edge md:pt-4">
          {!loggedIn ? (
            <NavItem
              to="/login"
              label="Login"
              icon={<LoginIcon className="size-5 md:size-6" />}
            />
          ) : (
            <NavItem
              to="/logout"
              label="Logout"
              icon={<LogoutIcon className="size-5 md:size-6" />}
            />
          )}
        </div>
      </nav>
    </aside>
  )
}

export default Sidebar
