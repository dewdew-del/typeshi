import { useEffect, useState, type CSSProperties } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { Logo } from '../components/layout/Logo'
import { ThemeButton } from '../components/layout/ThemeButton'
import { WALLPAPERS, pickWallpaper } from '../components/wallpaper/Wallpapers'
import { useResolvedTheme } from '../lib/theme'
import { useAuth } from '../storage/authStore'
import { useUi } from '../stores/settings'
import { PrivacyDialog } from './Privacy'

export function Landing() {
  const openPanel = useUi((s) => s.open)
  // A different wallpaper on each visit; it follows the light or dark theme.
  const [index] = useState(pickWallpaper)
  const night = useResolvedTheme() === 'dark'
  const { Scene, ink } = WALLPAPERS[index]
  const colors = night ? ink.dark : ink.light
  const vars = { '--on-sky': colors.onSky, '--cta-bg': colors.cta, '--cta-fg': colors.ctaFg } as CSSProperties
  // Just signed in with Google: go to the mode menu. Only once, so the logo still leads home later.
  const toMenu = useAuth((s) => s.backFromLogin && s.user !== null)
  useEffect(() => {
    if (toMenu) useAuth.setState({ backFromLogin: false })
  }, [toMenu])

  if (toMenu) return <Navigate to="/play" replace />
  return (
    <div className="relative min-h-full overflow-hidden text-on-sky" style={vars}>
      <Scene night={night} />

      <header className="relative z-10 flex items-center justify-between px-5 py-5 sm:px-8">
        <Logo to="/" variant="sky" size="lg" />
        <div className="flex items-center gap-4 text-base font-medium sm:gap-6">
          <span className="py-1.5">English</span>
          <ThemeButton variant="sky" />
          <Link to="/login" className="rounded-full bg-cta px-5 py-[9px] font-semibold text-cta-fg hover:opacity-90">
            Login
          </Link>
        </div>
      </header>

      <div className="relative z-[1] flex min-h-[520px] items-center px-5 pb-24 sm:px-8">
        <div className="flex max-w-[620px] flex-col items-start gap-7 py-2">
          <h1 className="m-0 text-4xl font-medium leading-[1.1] tracking-tight sm:text-[56px]">
            Learn to type.
            <br />
            Race to the top.
            <span aria-hidden className="caret ml-1.5 inline-block h-[0.9em] w-[3px] translate-y-[0.1em] bg-current" />
          </h1>
          <Link
            to="/play"
            className="inline-block rounded-md bg-cta px-[54px] py-[18px] text-xl font-semibold tracking-wide text-cta-fg shadow-[0_8px_24px_rgba(5,20,50,0.25)] hover:opacity-95"
          >
            Get Started
          </Link>
          <span className="text-[15px] opacity-85">Free. No account needed.</span>
        </div>
      </div>

      <footer className="absolute inset-x-0 bottom-0 z-10 px-5 py-4 text-right text-sm sm:px-8" style={{ color: colors.foot }}>
        <button type="button" onClick={() => openPanel('privacy')} className="underline underline-offset-2 opacity-90 hover:opacity-100">
          Privacy policy
        </button>
      </footer>
      <PrivacyDialog />
    </div>
  )
}
