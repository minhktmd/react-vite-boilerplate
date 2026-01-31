import { Link, Outlet } from 'react-router-dom'

const App = () => (
  <div className="bg-background flex min-h-svh flex-col">
    <nav className="border-border flex items-center gap-4 border-b px-6 py-4">
      <Link to="/" className="text-foreground hover:text-primary font-medium transition-colors">
        Home
      </Link>
      <Link
        to="/about"
        className="text-foreground hover:text-primary font-medium transition-colors"
      >
        About
      </Link>
    </nav>
    <main>
      <Outlet />
    </main>
  </div>
)

export { App }
