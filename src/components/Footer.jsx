export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-surface-lighter/50">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-sm text-text-muted">
          © {new Date().getFullYear()} Akhilesh R. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          <a
            href="mailto:akhileshr1004@gmail.com"
            className="text-sm text-text-muted hover:text-primary transition-colors"
          >
            Email
          </a>
          <a
            href="https://linkedin.com/in/akhileshr"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-text-muted hover:text-primary transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/Akhileh123x"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-text-muted hover:text-primary transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  )
}
