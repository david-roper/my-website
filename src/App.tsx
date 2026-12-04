import type { ReactNode } from 'react'
import { Tags } from './components/Tag'
import ThemeToggle from './components/ThemeToggle'
import RecordGrid from './RecordGrid'

// Shared layout pieces
const wrap = 'mx-auto max-w-[1240px]'
const bandPadding = 'px-[max(5vw,16px)] py-[clamp(28px,4vw,64px)]'
const sectionTitle = 'mb-2 text-[clamp(30px,3.4vw,42px)]'

function Section({ id, alt, title, lede, children }: { id: string; alt?: boolean; title?: string; lede?: string; children: ReactNode }) {
  return (
    <section id={id} className={`${bandPadding} ${alt ? 'bg-pale' : ''}`}>
      <div className={wrap}>
        {title && <h2 className={sectionTitle}>{title}</h2>}
        {lede && <p className="mb-7 max-w-[62ch] text-mute">{lede}</p>}
        {children}
      </div>
    </section>
  )
}

function NavLink({ href, optional, children }: { href: string; optional?: boolean; children: ReactNode }) {
  return (
    <a
      href={href}
      className={`py-1.5 text-[15px] text-white opacity-85 hover:opacity-100 hover:underline focus-visible:opacity-100 focus-visible:underline ${optional ? 'max-md:hidden' : ''}`}
    >
      {children}
    </a>
  )
}

function ButtonLink({ href, solid, children }: { href: string; solid?: boolean; children: ReactNode }) {
  return (
    <a
      href={href}
      className={`inline-flex min-h-11 items-center rounded-md border-[1.5px] border-white px-[18px] font-medium outline-offset-2 outline-white hover:outline-2 focus-visible:outline-2 ${solid ? 'bg-white text-[#1240e0]' : 'text-white'}`}
    >
      {children}
    </a>
  )
}

function Figure({ value, label, href }: { value: string; label: string; href?: string }) {
  const content = (
    <>
      <strong className="block font-display text-[clamp(24px,2.6vw,32px)] leading-[1.1] group-hover:underline group-focus-visible:underline">{value}</strong>
      <span className="text-[14px] text-[#d6defe]">{label}</span>
    </>
  )
  return (
    <div className="pt-4 pr-3 pb-1">
      {href ? (
        <a href={href} className="group rounded-[2px] outline-offset-4 outline-white focus-visible:outline-2">
          {content}
        </a>
      ) : (
        content
      )}
    </div>
  )
}

function Job({ when, title, org, children }: { when: string; title: string; org: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-1 gap-x-8 gap-y-2 border-t border-line py-[22px] last:border-b md:grid-cols-[minmax(0,15em)_minmax(0,1fr)]">
      <div className="text-[15px] whitespace-nowrap text-mute">{when}</div>
      <div>
        <h3 className="text-[21px]">{title}</h3>
        <div className="mt-0.5 mb-2 font-medium text-cobalt">{org}</div>
        <ul className="list-disc pl-[1.1em] [&>li]:my-1">{children}</ul>
      </div>
    </div>
  )
}

function ProjectCard({ title, tags, children }: { title: string; tags: string[]; children: ReactNode }) {
  return (
    <article className="flex flex-col gap-2 rounded-lg border border-line bg-paper p-5">
      <h3 className="text-[20px]">{title}</h3>
      <p className="text-[15.5px] text-mute">{children}</p>
      <Tags items={tags} className="mt-auto pt-2" />
    </article>
  )
}

function Entry({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="border-t border-line py-4">
      <h3 className="text-[19px]">{title}</h3>
      <p className="mt-1 text-[15.5px] text-mute">{children}</p>
    </div>
  )
}

function Skill({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="border-t border-line py-3.5">
      <b className="mb-1 block font-display font-semibold">{label}</b>
      {children}
    </div>
  )
}

function ContactRow({ label, href, children }: { label: string; href: string; children: ReactNode }) {
  return (
    <div className="flex flex-wrap gap-x-3 gap-y-1 border-b border-white/30 py-2.5">
      <span className="min-w-[6em] text-[#cdd7ff]">{label}</span>
      <a href={href} className="text-white underline wrap-anywhere">{children}</a>
    </div>
  )
}

export default function App() {
  return (
    <>
      <nav className="sticky top-0 z-5 bg-band text-white">
        <div className={`${wrap} flex flex-wrap items-center gap-x-[22px] gap-y-1.5 px-[max(5vw,16px)] py-3`}>
          <b className="mr-auto font-display font-semibold">David Roper</b>
          <NavLink href="#experience">Experience</NavLink>
          <NavLink href="#projects">Projects</NavLink>
          <NavLink href="#awards" optional>Awards</NavLink>
          <NavLink href="#education" optional>Education</NavLink>
          <NavLink href="#skills">Skills</NavLink>
          <NavLink href="#contact">Contact</NavLink>
          <ThemeToggle />
        </div>
      </nav>

      <header className="bg-band px-[max(5vw,16px)] pt-[clamp(20px,3vw,40px)] pb-[clamp(28px,4vw,64px)] text-white">
        <div className={`${wrap} grid grid-cols-1 items-stretch gap-[clamp(24px,4vw,56px)] md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]`}>
          <div>
            <h1 className="text-[clamp(40px,6vw,68px)]">David Roper</h1>
            <div className="mt-3.5 mb-[18px] font-display text-[clamp(19px,2vw,24px)] opacity-95">Software developer for research and clinical teams</div>
            <p className="mb-[22px] max-w-[60ch] text-[#e4e9ff]">I design and build practical tools, from web applications to automated data pipelines with graphical front ends, and take them from idea to production for clinical and neuroscience research teams. I work across TypeScript, React, Node.js and Python, and use AI coding tools and locally hosted open-source models to deliver faster with tests to back every change.</p>
            <div className="flex flex-wrap gap-2.5">
              <ButtonLink href="https://github.com/david-roper" solid>GitHub</ButtonLink>
              <ButtonLink href="https://linkedin.com/in/david-l-roper">LinkedIn</ButtonLink>
              <ButtonLink href="#contact">Get in touch</ButtonLink>
            </div>
            <div className="mt-[18px] text-[15px] text-[#cdd7ff]">Montréal, QC · English and French</div>
          </div>
          <div className="relative min-h-[260px] overflow-hidden rounded-lg border border-white/25 bg-white/6 md:min-h-[340px]" id="fig" aria-label="Grid of experiment records filling in">
            <RecordGrid />
            <div className="absolute bottom-3.5 left-4 rounded-md bg-white px-3.5 py-2.5 text-[#0b0c10] shadow-[0_2px_0_rgba(0,0,0,.15)]">
              <strong className="block font-display text-[clamp(26px,3vw,34px)] leading-none text-[#1240e0]">14,000+</strong>
              <span className="text-[14px]">experiment records in Mouse Open Data Capture</span>
            </div>
          </div>
        </div>
        <div className={wrap}>
          <div className="mt-[clamp(24px,3vw,40px)] grid grid-cols-[repeat(auto-fit,minmax(10em,1fr))] border-t border-white/30">
            <Figure value="3+ years" label="shipping software at the Douglas" />
            <Figure value="$50,000" label="Ludmer Centre seed grant, as developer" href="#grants" />
            <Figure value="BEng" label="Software Engineering Co-op, Concordia" href="#education" />
            <Figure value="3rd place" label="ConUHacks VII" href="#awards" />
          </div>
        </div>
      </header>

      <Section id="experience" title="Experience" lede="Three years building production tools for clinicians and researchers, after co-op internships in consulting, rail and imaging.">
        <Job when="Sept 2023 – Nov 2026" title="Junior Developer" org="Douglas Mental Health University Institute, Verdun">
          <li>Build and ship features for TypeScript/React web applications used by clinicians with the Douglas Neuroinformatics team, protected by an end-to-end test suite.</li>
          <li>Developed data-collection software for the TRIDENT preclinical trials initiative (McGill–Western), including Marmoset Open Data Capture, a publicly hosted web app with dozens of experiment instruments, and touchscreen software for the CoBrA Lab.</li>
          <li>Develop metadata-tracking tools for animal research labs and integrate them with Mouse Open Data Capture, which now holds 14,000+ experiment records.</li>
          <li>Build automated data pipeline applications with GUI front ends for neuroscience research teams.</li>
          <li>Merged and harmonized research datasets covering hundreds of participants each, including the PEPP study and questionnaire data from the Douglas Adolescent Depression Cohort.</li>
          <li>Use LLMs, including locally hosted private and open-source models, to generate workflows and test suites, refactor code and improve data pipelines.</li>
        </Job>
        <Job when="May 2022 – Aug 2022" title="Identity & Access Management Intern" org="Indigo Consulting, Montréal">
          <li>Created API test suites for ForgeRock IDM servers and containerized them with Docker.</li>
          <li>Helped the consulting team deliver and maintain identity server solutions for clients.</li>
        </Job>
        <Job when="May 2021 – Aug 2021" title="Data Engineering Intern" org="Alstom, St-Bruno">
          <li>Built weekly Power BI KPI dashboards tracking hundreds of rail shipments for the business intelligence team.</li>
          <li>Developed a Python script that merged thousands of rail transactions from SAP databases into a single Excel file.</li>
          <li>Maintained and automated KPI reporting with Python, R and VBA scripts in an Agile environment.</li>
        </Job>
        <Job when="Sept 2020 – Dec 2020" title="Programming / Applications Development Intern" org="Matrox, Montréal">
          <li>Developed and maintained employee web applications with the IT team, using the MVC design pattern.</li>
          <li>Tested and debugged company websites and databases.</li>
        </Job>
      </Section>

      <Section id="projects" alt title="Projects" lede="Open-source tools and side projects, from clinical data capture to music generation.">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          <ProjectCard title="Open Data Capture" tags={['TypeScript', 'React', 'Node.js', 'NestJS', 'Tailwind CSS', 'Playwright', 'MongoDB']}>A web platform for collecting clinical neuroscience data. I'm a core contributor, building features used by clinicians and keeping them stable with end-to-end tests.</ProjectCard>
          <ProjectCard title="Mouse Open Data Capture" tags={['TypeScript', 'React', 'Research data']}>The preclinical version of Open Data Capture, with metadata-tracking tools for animal research labs. It now holds more than 14,000 experiment records.</ProjectCard>
          <ProjectCard title="Marmoset Open Data Capture" tags={['TypeScript', 'React', 'Preclinical trials']}>A publicly hosted web app with dozens of experiment instruments, built for the TRIDENT preclinical trials initiative between McGill and Western.</ProjectCard>
          <ProjectCard title="Nipoppy pipelines" tags={['Python', 'Neuroimaging']}>Implemented fMRI processing pipelines in the Nipoppy ecosystem, and co-authored a 2026 OHBM abstract on its pipeline store, ecosystem and community.</ProjectCard>
          <ProjectCard title="Melody" tags={['Python', 'Machine learning', 'PyTorch']}>A machine learning app that generates a chord progression and bassline from a melody the user enters. Third place at ConUHacks VII.</ProjectCard>
          <ProjectCard title="Putter's Pickles supply app" tags={['KeystoneJS', 'GraphQL', 'Prisma']}>Engineering capstone (2023): a supply-management web app for a small food producer.</ProjectCard>
        </div>
      </Section>

      <Section id="awards">
        <div className="grid grid-cols-1 gap-[clamp(24px,4vw,56px)] md:grid-cols-2">
          <div>
            <h2 className={sectionTitle}>Awards &amp; grants</h2>
            <Entry title="Ludmer Centre Seed Fund Grant 2025 ($50,000)">Developer on “Improving Neuroinformatics Workflows in Preclinical Research: Preclinical Open Data Capture” (PI: Mallar Chakravarty, PhD; co-recipient: Rose Bagot, PhD).</Entry>
            <Entry title="ConUHacks VII, 3rd place">For Melody, a machine learning app that turns a melody into a chord progression and bassline.</Entry>
            <Entry title="OHBM 2026 abstract, co-author">On the Nipoppy pipeline store, ecosystem and community.</Entry>
          </div>
          <div id="education">
            <h2 className={sectionTitle}>Education</h2>
            <Entry title="BEng Software Engineering (Co-op)">Concordia University, Montréal · Sept 2019 – June 2023</Entry>
            <Entry title="DEC, Pure and Applied Sciences">Marianopolis College, Montréal · Aug 2017 – May 2019</Entry>
            <Entry title="High school diploma">Lower Canada College, Montréal · Sept 2012 – June 2017</Entry>
          </div>
        </div>
      </Section>

      <Section id="skills" alt title="Skills" lede="The tools I use day to day, and the ones I've worked with along the way.">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(15em,1fr))] gap-x-8">
          <Skill label="Web"><Tags items={['TypeScript', 'HTML', 'CSS', 'React', 'Angular', 'Node.js', 'NestJS', 'Tailwind CSS', '.NET', 'Keystone', 'REST APIs']} className="mt-1.5" /></Skill>
          <Skill label="Testing & DevOps"><Tags items={['Playwright', 'Vitest', 'Jest', 'Cypress', 'Docker', 'Jenkins']} className="mt-1.5" /></Skill>
          <Skill label="Data & ML"><Tags items={['Python', 'Pandas', 'Polars', 'NumPy', 'PyTorch', 'scikit-learn', 'R', 'Excel', 'CSV', 'VBA', 'Power BI']} className="mt-1.5" /></Skill>
          <Skill label="AI-assisted development"><Tags items={['Claude', 'OpenCode', 'Qwen', 'Copilot']} className="mt-1.5" /></Skill>
          <Skill label="Other languages"><Tags items={['C#', 'C++', 'Java', 'Ruby', 'Lisp']} className="mt-1.5" /></Skill>
          <Skill label="Spoken languages"><span className="text-[15.5px] text-mute">English and French (bilingual)</span></Skill>
        </div>
      </Section>

      <footer id="contact" className={`${bandPadding} bg-band text-white`}>
        <div className={`${wrap} grid grid-cols-1 items-end gap-6 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]`}>
          <div>
            <h2 className="text-[clamp(30px,3.4vw,42px)]">Let's work together</h2>
            <p className="mt-2.5 max-w-[52ch] text-[#dbe3ff]">I'm looking for my next developer role in Montréal or remote. If you're building tools people rely on, I'd like to hear about it.</p>
          </div>
          <div className="grid gap-2.5">
            <ContactRow label="Email" href="mailto:davidroper321@gmail.com">davidroper321@gmail.com</ContactRow>
            <ContactRow label="GitHub" href="https://github.com/david-roper">github.com/david-roper</ContactRow>
            <ContactRow label="LinkedIn" href="https://linkedin.com/in/david-l-roper">linkedin.com/in/david-l-roper</ContactRow>
          </div>
        </div>
        <div className={wrap}>
          <p className="mt-7 mb-4 text-[13px] text-[#c2ceff]">© 2026 David Roper</p>
        </div>
      </footer>
    </>
  )
}
