import RecordGrid from './RecordGrid'

export default function App() {
  return (
    <>
      <nav><div className="wrap"><b>David Roper</b><a href="#experience">Experience</a><a href="#projects">Projects</a><a href="#awards" className="opt">Awards</a><a href="#education" className="opt">Education</a><a href="#skills">Skills</a><a href="#contact">Contact</a></div></nav>

      <header className="hero band">
        <div className="wrap">
          <div>
            <h1>David Roper</h1>
            <div className="role">Software developer for research and clinical teams</div>
            <p>I design and build practical tools, from web applications to automated data pipelines with graphical front ends, and take them from idea to production for clinical and neuroscience research teams. I work across TypeScript, React, Node.js and Python, and use AI coding tools and locally hosted open-source models to deliver faster with tests to back every change.</p>
            <div className="links">
              <a className="btn solid" href="https://github.com/david-roper">GitHub</a>
              <a className="btn" href="https://linkedin.com/in/david-l-roper">LinkedIn</a>
              <a className="btn" href="#contact">Get in touch</a>
            </div>
            <div className="meta">Montréal, QC · English and French</div>
          </div>
          <div className="fig" id="fig" aria-label="Grid of experiment records filling in">
            <RecordGrid />
            <div className="cap"><strong>14,000+</strong><span>experiment records in Mouse Open Data Capture</span></div>
          </div>
        </div>
        <div className="wrap1">
          <div className="figures">
            <div><strong>3+ years</strong><span>shipping software at the Douglas</span></div>
            <div><a href="#grants"><strong>$50,000</strong><span>Ludmer Centre seed grant, as developer</span></a></div>
            <div><a href="#education"><strong>BEng</strong><span>Software Engineering Co-op, Concordia</span></a></div>
            <div><a href="#awards"><strong>3rd place</strong><span>ConUHacks VII</span></a></div>
          </div>
        </div>
      </header>

      <section className="band" id="experience">
        <div className="wrap">
          <h2>Experience</h2>
          <p className="lede">Three years building production tools for clinicians and researchers, after co-op internships in consulting, rail and imaging.</p>
          <div className="job">
            <div className="when">Sept 2023 – Nov 2026</div>
            <div>
              <h3>Junior Developer</h3>
              <div className="org">Douglas Mental Health University Institute, Verdun</div>
              <ul>
                <li>Build and ship features for TypeScript/React web applications used by clinicians with the Douglas Neuroinformatics team, protected by an end-to-end test suite.</li>
                <li>Developed data-collection software for the TRIDENT preclinical trials initiative (McGill–Western), including Marmoset Open Data Capture, a publicly hosted web app with dozens of experiment instruments, and touchscreen software for the CoBrA Lab.</li>
                <li>Develop metadata-tracking tools for animal research labs and integrate them with Mouse Open Data Capture, which now holds 14,000+ experiment records.</li>
                <li>Build automated data pipeline applications with GUI front ends for neuroscience research teams.</li>
                <li>Merged and harmonized research datasets covering hundreds of participants each, including the PEPP study and questionnaire data from the Douglas Adolescent Depression Cohort.</li>
                <li>Use LLMs, including locally hosted private and open-source models, to generate workflows and test suites, refactor code and improve data pipelines.</li>
              </ul>
            </div>
          </div>
          <div className="job">
            <div className="when">May 2022 – Aug 2022</div>
            <div>
              <h3>Identity &amp; Access Management Intern</h3>
              <div className="org">Indigo Consulting, Montréal</div>
              <ul>
                <li>Created API test suites for ForgeRock IDM servers and containerized them with Docker.</li>
                <li>Helped the consulting team deliver and maintain identity server solutions for clients.</li>
              </ul>
            </div>
          </div>
          <div className="job">
            <div className="when">May 2021 – Aug 2021</div>
            <div>
              <h3>Data Engineering Intern</h3>
              <div className="org">Alstom, St-Bruno</div>
              <ul>
                <li>Built weekly Power BI KPI dashboards tracking hundreds of rail shipments for the business intelligence team.</li>
                <li>Developed a Python script that merged thousands of rail transactions from SAP databases into a single Excel file.</li>
                <li>Maintained and automated KPI reporting with Python, R and VBA scripts in an Agile environment.</li>
              </ul>
            </div>
          </div>
          <div className="job">
            <div className="when">Sept 2020 – Dec 2020</div>
            <div>
              <h3>Programming / Applications Development Intern</h3>
              <div className="org">Matrox, Montréal</div>
              <ul>
                <li>Developed and maintained employee web applications with the IT team, using the MVC design pattern.</li>
                <li>Tested and debugged company websites and databases.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="band alt" id="projects">
        <div className="wrap">
          <h2>Projects</h2>
          <p className="lede">Open-source tools and side projects, from clinical data capture to music generation.</p>
          <div className="cards">
            <article className="card"><h3>Open Data Capture</h3><p>A web platform for collecting clinical neuroscience data. I'm a core contributor, building features used by clinicians and keeping them stable with end-to-end tests.</p><div className="tags"><span>TypeScript</span><span>React</span><span>Node.js</span><span>Playwright</span><span>MongoDB</span></div></article>
            <article className="card"><h3>Mouse Open Data Capture</h3><p>The preclinical version of Open Data Capture, with metadata-tracking tools for animal research labs. It now holds more than 14,000 experiment records.</p><div className="tags"><span>TypeScript</span><span>React</span><span>Research data</span></div></article>
            <article className="card"><h3>Marmoset Open Data Capture</h3><p>A publicly hosted web app with dozens of experiment instruments, built for the TRIDENT preclinical trials initiative between McGill and Western.</p><div className="tags"><span>Web app</span><span>Preclinical trials</span></div></article>
            <article className="card"><h3>Nipoppy pipelines</h3><p>Implemented fMRI processing pipelines in the Nipoppy ecosystem, and co-authored a 2026 OHBM abstract on its pipeline store, ecosystem and community.</p><div className="tags"><span>Python</span><span>Neuroimaging</span></div></article>
            <article className="card"><h3>Melody</h3><p>A machine learning app that generates a chord progression and bassline from a melody the user enters. Third place at ConUHacks VII.</p><div className="tags"><span>Python</span><span>Machine learning</span><span>Hackathon</span></div></article>
            <article className="card"><h3>Putter's Pickles supply app</h3><p>Engineering capstone (2023): a supply-management web app for a small food producer.</p><div className="tags"><span>KeystoneJS</span><span>GraphQL</span><span>Prisma</span></div></article>
          </div>
        </div>
      </section>

      <section className="band" id="awards">
        <div className="wrap two">
          <div>
            <h2>Awards &amp; grants</h2>
            <div className="award"><h3>Ludmer Centre Seed Fund Grant 2025 ($50,000)</h3><p>Developer on “Improving Neuroinformatics Workflows in Preclinical Research: Preclinical Open Data Capture” (PI: Mallar Chakravarty, PhD; co-recipient: Rose Bagot, PhD).</p></div>
            <div className="award"><h3>ConUHacks VII, 3rd place</h3><p>For Melody, a machine learning app that turns a melody into a chord progression and bassline.</p></div>
            <div className="award"><h3>OHBM 2026 abstract, co-author</h3><p>On the Nipoppy pipeline store, ecosystem and community.</p></div>
          </div>
          <div id="education">
            <h2>Education</h2>
            <div className="award"><h3>BEng Software Engineering (Co-op)</h3><p>Concordia University, Montréal · Sept 2019 – June 2023</p></div>
            <div className="award"><h3>DEC, Pure and Applied Sciences</h3><p>Marianopolis College, Montréal · Aug 2017 – May 2019</p></div>
            <div className="award"><h3>High school diploma</h3><p>Lower Canada College, Montréal · Sept 2012 – June 2017</p></div>
          </div>
        </div>
      </section>

      <section className="band alt" id="skills">
        <div className="wrap">
          <h2>Skills</h2>
          <p className="lede">The tools I use day to day, and the ones I've worked with along the way.</p>
          <div className="skills">
            <div className="skill"><b>Web</b><span>TypeScript, React, Node.js, .NET, Keystone, REST APIs</span></div>
            <div className="skill"><b>Testing &amp; DevOps</b><span>Playwright, Vitest, Jest, Cypress, Docker, Jenkins</span></div>
            <div className="skill"><b>Data &amp; ML</b><span>Python, Pandas, NumPy, PyTorch, scikit-learn, R, VBA, Power BI</span></div>
            <div className="skill"><b>AI-assisted development</b><span>Claude, OpenCode, Qwen, Copilot, locally hosted open-source LLMs</span></div>
            <div className="skill"><b>Other languages</b><span>C#, C++, Java, Ruby, Lisp</span></div>
            <div className="skill"><b>Spoken languages</b><span>English and French (bilingual)</span></div>
          </div>
        </div>
      </section>

      <footer className="band" id="contact">
        <div className="wrap">
          <div>
            <h2>Let's work together</h2>
            <p>I'm looking for my next developer role in Montréal or remote. If you're building tools people rely on, I'd like to hear about it.</p>
          </div>
          <div className="contact">
            <div><span>Email</span><a href="mailto:davidroper321@gmail.com">davidroper321@gmail.com</a></div>
            <div><span>GitHub</span><a href="https://github.com/david-roper">github.com/david-roper</a></div>
            <div><span>LinkedIn</span><a href="https://linkedin.com/in/david-l-roper">linkedin.com/in/david-l-roper</a></div>
          </div>
        </div>
        <div className="wrap"><p className="fine">© 2026 David Roper</p></div>
      </footer>
    </>
  )
}
