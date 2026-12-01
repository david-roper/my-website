import type { CSSProperties } from 'react'
import type { SimpleIcon } from 'simple-icons'
import {
  siAngular,
  siClaude,
  siCommonlisp,
  siCplusplus,
  siCss,
  siCypress,
  siDocker,
  siDotnet,
  siGithubcopilot,
  siGraphql,
  siHtml5,
  siJenkins,
  siJest,
  siKeystone,
  siMongodb,
  siNestjs,
  siNodedotjs,
  siNumpy,
  siOpencode,
  siOpenjdk,
  siPandas,
  siPolars,
  siPrisma,
  siPython,
  siPytorch,
  siQwen,
  siR,
  siReact,
  siRuby,
  siScikitlearn,
  siTailwindcss,
  siTypescript,
  siVitest,
} from 'simple-icons'

// Tag name -> logo from simple-icons. Tags not listed here render as text only.
const ICONS: Record<string, SimpleIcon> = {
  TypeScript: siTypescript,
  HTML: siHtml5,
  CSS: siCss,
  React: siReact,
  Angular: siAngular,
  'Node.js': siNodedotjs,
  NestJS: siNestjs,
  'Tailwind CSS': siTailwindcss,
  MongoDB: siMongodb,
  Python: siPython,
  KeystoneJS: siKeystone,
  Keystone: siKeystone,
  GraphQL: siGraphql,
  Prisma: siPrisma,
  '.NET': siDotnet,
  Vitest: siVitest,
  Jest: siJest,
  Cypress: siCypress,
  Docker: siDocker,
  Jenkins: siJenkins,
  Pandas: siPandas,
  Polars: siPolars,
  NumPy: siNumpy,
  PyTorch: siPytorch,
  'scikit-learn': siScikitlearn,
  R: siR,
  Claude: siClaude,
  OpenCode: siOpencode,
  Qwen: siQwen,
  Copilot: siGithubcopilot,
  'C++': siCplusplus,
  Java: siOpenjdk,
  Ruby: siRuby,
  Lisp: siCommonlisp,
}

// Logos simple-icons doesn't have (e.g. Playwright, Power BI, C#, VBA):
// put the SVG in src/assets/logos/, import it, and add it here, e.g.
//   import playwrightLogo from '../assets/logos/playwright.svg'
//   Playwright: playwrightLogo,
const LOGO_FILES: Record<string, string> = {}

// Near-black brand colours (Prisma, NumPy, OpenCode...) would vanish in dark mode,
// so those icons use the text colour instead.
function isVeryDark(hex: string): boolean {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.2
}

export function Tag({ name }: { name: string }) {
  const icon = ICONS[name]
  const file = LOGO_FILES[name]

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-pale px-[9px] py-[3px] text-[13px] leading-normal text-ink">
      {icon ? (
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="size-3.5 shrink-0 fill-[var(--brand,currentColor)]"
          style={isVeryDark(icon.hex) ? undefined : ({ '--brand': `#${icon.hex}` } as CSSProperties)}
        >
          <path d={icon.path} />
        </svg>
      ) : file ? (
        <img src={file} alt="" width={14} height={14} className="size-3.5 shrink-0" />
      ) : null}
      {name}
    </span>
  )
}

export function Tags({ items, className = '' }: { items: string[]; className?: string }) {
  return (
    <div className={`flex flex-wrap gap-1.5 ${className}`}>
      {items.map((name) => (
        <Tag key={name} name={name} />
      ))}
    </div>
  )
}
