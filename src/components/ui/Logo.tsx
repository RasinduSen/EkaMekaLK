type LogoProps = {
  variant?: 'light' | 'dark'
}

function Logo({ variant = 'light' }: LogoProps) {
  return (
    <a
      href="/"
      className="inline-flex items-center text-2xl font-bold tracking-tight"
    >
      <span
        className={
          variant === 'light'
            ? 'text-white'
            : 'text-brand-primary'
        }
      >
        EkaMeka
      </span>

      <span className="text-brand-accent">LK</span>
    </a>
  )
}

export default Logo
