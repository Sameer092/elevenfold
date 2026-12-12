import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-white/5">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-ash sm:flex-row sm:px-6">
        <Logo size={26} />
        <p className="text-center sm:text-right">
          A football drafting game · Built with React &amp; Supabase
        </p>
      </div>
    </footer>
  )
}
