import { profile, projects } from './profile'

const button = 'inline-block rounded-full px-6 py-3 font-semibold transition-colors'
const solid = `${button} border-2 border-bead bg-bead text-white hover:border-ink hover:bg-ink`
const outline = `${button} border-2 border-current hover:bg-white hover:text-ink`

function Header() {
  return (
    <header className="bg-ink text-white">
      <nav className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-5 font-semibold">
        <a href="#top" className="font-display text-xl font-extrabold">Sijan Shrestha</a>
        <div className="flex flex-wrap gap-4 sm:gap-6">
          <a href="#about" className="hover:underline">About</a>
          <a href="#services" className="hover:underline">Services</a>
          <a href="#work" className="hover:underline">Projects</a>
          <a href="#contact" className="hover:underline">Contact</a>
        </div>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="bg-ink text-white">
      <div className="wrap grid items-center gap-8 py-10 lg:grid-cols-[4fr_7fr] lg:gap-12 lg:py-16">
        <figure className="lg:order-2">
          <img
            src="img/sijan-festival.jpg"
            alt="Sijan in traditional dress on a street, looking at his phone"
            width="1264" height="842"
            className="w-full rounded-2xl"
          />
          <figcaption className="mt-2 text-right text-sm text-white/70">Photo: Summit Ranjit Photography (edited)</figcaption>
        </figure>
        <div>
          <h1 className="font-display text-6xl leading-[0.92] font-extrabold tracking-tight sm:text-7xl">
            Sijan<br />Shrestha
          </h1>
          <p className="mt-6 max-w-md text-lg text-white/85">
            I'm a Class 12 student in Pokhara, Nepal. I build websites with React and Tailwind CSS.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#work" className={solid}>See my projects</a>
            <a href="#about" className={outline}>About me</a>
          </div>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="bg-paper">
      <div className="wrap grid min-h-screen items-center gap-10 py-20 lg:grid-cols-[6fr_5fr]">
        <div className="max-w-prose space-y-5 text-lg">
          <h2 className="heading">About me</h2>
          <p className="font-display text-2xl font-bold">I like taking an idea and turning it into something people can click through.</p>
          <p>I am a Class 12 student from Nepal with a strong interest in software development. Tech Lake, an online electronics shop I built on my own, is my biggest project so far.</p>
          <p>I work with HTML, CSS, JavaScript, React, Tailwind CSS and Firebase. My goal is to become a skilled software developer, learning through practice with every project.</p>
          <div className="flex flex-wrap gap-3 pt-3">
            <a href="#contact" className={solid}>Contact me</a>
            {profile.cv && <a href={profile.cv} download className={outline}>Download CV</a>}
          </div>
        </div>
        <img src="img/sijan-hero.jpg" alt="Sijan in a yellow jacket in front of a golden relief sculpture" loading="lazy"
          className="aspect-4/5 w-full max-w-md justify-self-center rounded-2xl object-cover object-[38%_50%]" />
      </div>
    </section>
  )
}

const services = [
  ['Website design', 'Clean layouts that are easy to use on both phones and computers.'],
  ['Web development', 'Websites and web apps built with React and Tailwind CSS.'],
  ['Data and payments', 'Product and order storage with Firebase, and eSewa checkout tried in test mode.'],
]

function Services() {
  return (
    <section id="services" className="bg-ink text-white">
      <div className="wrap py-20">
        <h2 className="heading">My services</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {services.map(([title, text]) => (
            <div key={title} className="border-t-4 border-marigold pt-5">
              <h3 className="font-display text-2xl font-bold">{title}</h3>
              <p className="mt-3 text-white/80">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Links({ project }) {
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      {project.live && <a href={project.live} target="_blank" rel="noreferrer" className={solid}>Visit {project.name}</a>}
      <a href={project.code} target="_blank" rel="noreferrer" className={outline}>Read the code</a>
    </div>
  )
}

function Work() {
  return (
    <section id="work" className="wrap py-20">
      <h2 className="heading">My projects</h2>
      <div className="mt-10 space-y-16">
        {projects.map((p, i) => (
          <article key={p.name} className={`grid items-center gap-8 ${i === 0 ? 'lg:grid-cols-[7fr_5fr]' : 'lg:grid-cols-[5fr_7fr]'}`}>
            <img src={p.image} alt={`Screenshot of ${p.name}`} loading="lazy"
              className={`w-full rounded-2xl border border-ink/15 ${i === 0 ? '' : 'lg:order-2'}`} />
            <div>
              <h3 className="font-display text-3xl font-bold">{p.name}</h3>
              <p className="mt-3 max-w-prose text-lg">{p.text}</p>
              <ul aria-label="Built with" className="mt-4 flex flex-wrap gap-2 text-sm font-semibold">
                {p.stack.map((s) => <li key={s} className="rounded-full bg-marigold/25 px-3 py-1">{s}</li>)}
              </ul>
              <Links project={p} />
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Contact() {
  const links = [
    profile.email && ['Email me', `mailto:${profile.email}`],
    profile.whatsapp && ['WhatsApp', `https://wa.me/${profile.whatsapp}`],
    profile.linkedin && ['LinkedIn', profile.linkedin],
    ['GitHub', profile.github],
    profile.facebook && ['Facebook', profile.facebook],
  ].filter(Boolean)

  return (
    <section id="contact" className="bg-paper">
      <div className="wrap grid items-center gap-10 py-20 md:grid-cols-2">
        <div>
          <h2 className="heading">Contact me</h2>
          <p className="mt-3 text-lg">Have a question or a project in mind? Find me here.</p>
          <p className="mt-2 text-lg font-semibold">Pokhara, Nepal</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {links.map(([label, href]) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" className={solid}>{label}</a>
            ))}
          </div>
        </div>
        <img src="img/sijan-hills.jpg" alt="Sijan in a tea garden with Machhapuchhre behind him" loading="lazy"
          className="aspect-4/3 w-full rounded-2xl object-cover object-[50%_75%]" />
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="wrap flex flex-wrap justify-between gap-4 py-8 font-semibold">
        <p>© 2026 Sijan Shrestha</p>
        <a href="#top" className="hover:underline">Back to top</a>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Work />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
