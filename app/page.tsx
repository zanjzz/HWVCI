import { Photo } from '@/components/photo'
import { SiteHeader } from '@/components/site-header'
import {
  branches,
  faqs,
  gatherings,
  links,
  mainBranch,
  mapLink,
} from '@/lib/content'

const external = { target: '_blank', rel: 'noopener noreferrer' }

function Hero() {
  return (
    <section className="flap navy-surface text-white">
      <div className="relative grid lg:min-h-[min(46rem,calc(100svh-4rem))] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
        <div className="flex flex-col justify-center px-5 py-12 md:px-10 lg:pt-16 lg:pb-32 lg:pl-[max(2.5rem,calc((100vw-76rem)/2+2.5rem))]">
          <h1 className="hero-title text-[clamp(2.5rem,1.6rem+2.9vw,4.75rem)] leading-[0.98] tracking-[-0.065em]">
            House of Worship with Vision Church International
          </h1>
          <p className="hero-rise mt-7 max-w-[30rem] text-xl leading-snug text-white/85">
            Join us on Sundays, 9:30 AM to 12:00&nbsp;PM, in Putatan, Muntinlupa.
          </p>
          <div className="hero-rise mt-8 flex flex-wrap items-center gap-x-7 gap-y-4 [--delay:90ms]">
            <a
              href={mapLink(mainBranch.address)}
              {...external}
              className="press rounded-md bg-white px-6 py-3 font-medium text-[#06173a] hover:bg-[#dbe6fb]"
            >
              Get directions
            </a>
            <a
              href={links.messenger}
              {...external}
              className="py-3 font-medium underline underline-offset-4 hover:decoration-2"
            >
              Message us
            </a>
          </div>
        </div>
        <div className="relative overflow-hidden aspect-[4/3] sm:aspect-[3/2] lg:aspect-auto">
          <Photo
            name="congregation"
            widths={[640, 1080, 1600]}
            width={1600}
            height={1066}
            sizes="(min-width: 1024px) 54vw, 100vw"
            alt="The Muntinlupa congregation, from kids to grandparents, gathered for a group photo"
            className="hero-photo absolute inset-0 size-full object-cover"
            priority
          />
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="wrap py-16 md:py-24">
      <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
        <div>
          <h2 className="section-title">Who we are</h2>
          <div className="mt-6 max-w-[34rem] space-y-5">
            <p>
              HWVCI is a Christian church. Our main branch is in Muntinlupa, and
              we have sister churches in Las Piñas, Bicol, Batangas, Calamba and
              Japan.
            </p>
            <p>
              On Sundays we sing, pray and study the Bible together. Once a month
              we stay after the service to have lunch together.
            </p>
            <p>
              If you’ve never been to church, or it’s been years, you’re welcome
              here. Come as you are and sit wherever you like.
            </p>
          </div>
        </div>
        <Photo
          name="preaching"
          widths={[480, 900, 1400]}
          width={1400}
          height={788}
          sizes="(min-width: 1216px) 536px, (min-width: 768px) 45vw, 100vw"
          alt="A preacher speaking to the congregation with a microphone in hand"
          className="unfold aspect-[4/3] w-full rounded-md object-cover"
        />
      </div>
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="tint-surface py-16 md:py-24">
      <div className="wrap">
        <h2 className="section-title">When we meet</h2>
        <p className="mt-3 text-quiet">These are the times at our Muntinlupa branch.</p>

        <div className="mt-10 grid items-center gap-6 md:grid-cols-[1.5fr_1fr] md:gap-12">
          <Photo
            name="worship"
            widths={[640, 1080, 1600]}
            width={1600}
            height={900}
            sizes="(min-width: 1216px) 650px, (min-width: 768px) 58vw, 100vw"
            alt="People standing and singing during a Sunday service"
            className="unfold h-auto w-full rounded-md"
          />
          <div>
            <h3 className="text-3xl">Sunday Service</h3>
            <p className="mt-3 text-xl font-medium">Sundays, 9:30&nbsp;AM to 12:00&nbsp;PM</p>
            <p className="mt-2 text-quiet">
              Singing, prayer and a message from the Bible. If you only come to
              one thing, come to this.
            </p>
          </div>
        </div>

        <ul className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {gatherings.map((g) => (
            <li key={g.title}>
              <Photo
                name={g.photo.name}
                widths={[480, 900]}
                width={900}
                height={g.photo.height}
                sizes="(min-width: 1216px) 357px, (min-width: 768px) 30vw, 100vw"
                alt={g.alt}
                className="unfold aspect-[16/10] w-full rounded-md object-cover"
              />
              <h3 className="mt-5 text-2xl">{g.title}</h3>
              <p className="mt-2 font-medium">{g.when}</p>
              <p className="mt-1 text-quiet">{g.description}</p>
            </li>
          ))}
        </ul>

        <div className="mt-14 max-w-[40rem]">
          <h3 className="text-2xl">Morning Prayer</h3>
          <p className="mt-2 font-medium">Saturdays, 6:00 AM, online</p>
          <p className="mt-1 text-quiet">
            We start Saturday by praying together from home.{' '}
            <a href={links.messenger} {...external} className="text-link">
              Message us
            </a>{' '}
            and we’ll tell you how to join.
          </p>
        </div>
      </div>
    </section>
  )
}

const gallery = [
  { name: 'thanksgiving', widths: [480, 900, 1600], width: 1600, height: 1067, alt: 'Everyone together at Thanksgiving Day 2025', cell: 'col-span-2 aspect-[3/2] md:col-span-4 md:aspect-auto' },
  { name: 'listening', widths: [480, 900], width: 900, height: 1200, alt: 'People seated and listening to a speaker', cell: 'aspect-square md:col-span-2 md:aspect-[3/4]' },
  { name: 'lunch', widths: [480, 900, 1400], width: 1400, height: 1050, alt: 'Church members having lunch at a long wooden table', cell: 'aspect-square md:col-span-2 md:aspect-[4/3]' },
  { name: 'small-group', widths: [480, 900, 1400], width: 1400, height: 788, alt: 'A small group chatting in a circle of chairs', cell: 'col-span-2 aspect-[3/2] md:aspect-[4/3]' },
  { name: 'kids', widths: [480, 900, 1400], width: 1400, height: 931, alt: 'Kids posing under gold balloons that spell Jesus', cell: 'col-span-2 aspect-[3/2] md:aspect-[4/3]' },
]

function Gallery() {
  return (
    <section aria-labelledby="gallery-title" className="wrap py-16 md:py-24">
      <h2 id="gallery-title" className="section-title">
        Photos from church
      </h2>
      <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-6 md:gap-4">
        {gallery.map(({ cell, ...photo }) => (
          <div key={photo.name} className={`relative overflow-hidden rounded-md ${cell}`}>
            <Photo
              {...photo}
              sizes={
                cell.startsWith('col-span-2')
                  ? '(min-width: 768px) 60vw, 100vw'
                  : '(min-width: 768px) 45vw, 50vw'
              }
              className="drift absolute inset-0 size-full object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  )
}

function Branches() {
  return (
    <section id="branches" className="tint-surface py-16 md:py-24">
      <div className="wrap">
        <h2 className="section-title">Our branches</h2>

        <div className="mt-10 grid items-center gap-6 md:grid-cols-[1.5fr_1fr] md:gap-12">
          <Photo
            name="branch-muntinlupa"
            widths={[480, 900]}
            width={900}
            height={421}
            sizes="(min-width: 1216px) 650px, (min-width: 768px) 58vw, 100vw"
            alt="The Muntinlupa branch seen from the street, a yellow two-storey building beside a gate"
            className="unfold aspect-[16/9] w-full rounded-md object-cover"
          />
          <div>
            <h3 className="text-3xl">Muntinlupa</h3>
            <p className="mt-1 text-quiet">Main branch</p>
            <p className="mt-4">{mainBranch.address}</p>
            <p>Sundays, 9:30&nbsp;AM to 12:00&nbsp;PM</p>
            <a
              href={mapLink(mainBranch.address)}
              {...external}
              className="text-link mt-4 inline-block font-medium"
            >
              Open in Google Maps
            </a>
          </div>
        </div>

        <div className="mt-14 grid gap-12 md:grid-cols-2 md:gap-16">
          {branches.map(({ country, list }) => (
            <div key={country}>
              <h3 className="text-2xl">{country}</h3>
              <ul className="mt-5 space-y-6">
                {list.map((b) => (
                  <li key={b.name} className="flex items-start gap-5">
                    <Photo
                      name={`branch-${b.photo}`}
                      widths={[320]}
                      width={320}
                      height={b.height}
                      sizes="128px"
                      alt=""
                      className="aspect-[4/3] w-28 shrink-0 rounded-md object-cover sm:w-32"
                    />
                    <div className="min-w-0">
                      <h4 className="text-xl font-medium">{b.name}</h4>
                      {b.address ? (
                        <a href={mapLink(b.address)} {...external} className="text-link">
                          {b.address}
                        </a>
                      ) : (
                        <p className="text-quiet">Address to be announced</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-12 max-w-[40rem]">
          Service times differ from branch to branch.{' '}
          <a href={links.messenger} {...external} className="text-link">
            Message us
          </a>{' '}
          before you visit and we’ll check for you.
        </p>
      </div>
    </section>
  )
}

function Faq() {
  return (
    <section id="faq" className="wrap py-16 md:py-24">
      <div className="grid gap-8 md:grid-cols-[1fr_1.7fr] md:gap-16">
        <h2 className="section-title">Before you visit</h2>
        <div>
          {faqs.map((f) => (
            <details key={f.question} className="faq group border-b border-quiet/30">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-xl font-medium [&::-webkit-details-marker]:hidden">
                {f.question}
                <svg
                  viewBox="0 0 16 10"
                  width="16"
                  height="10"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  aria-hidden="true"
                  className="shrink-0 transition-transform duration-300 group-open:rotate-180"
                >
                  <path d="M1 1l7 7 7-7" />
                </svg>
              </summary>
              <p className="max-w-[38rem] pb-6 text-quiet">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer id="contact" className="navy-surface py-16 text-white md:py-20">
      <div className="wrap">
        <h2 className="section-title">Get in touch</h2>
        <p className="mt-4 max-w-[36rem]">
          Messenger is the easiest way to reach us. For news and photos, follow
          us on Facebook or Instagram.
        </p>
        <ul className="mt-8 flex flex-col gap-x-10 gap-y-3 text-2xl font-medium sm:flex-row">
          <li>
            <a href={links.messenger} {...external} className="underline underline-offset-4 hover:decoration-2">Messenger</a>
          </li>
          <li>
            <a href={links.facebook} {...external} className="underline underline-offset-4 hover:decoration-2">Facebook</a>
          </li>
          <li>
            <a href={links.instagram} {...external} className="underline underline-offset-4 hover:decoration-2">Instagram</a>
          </li>
        </ul>
        <div className="mt-16 flex items-center gap-4 text-base text-white/80">
          <img src="/logo-dark.webp" alt="" draggable={false} width={48} height={48} loading="lazy" />
          <p>
            © {new Date().getFullYear()} House of Worship with Vision Church
            International
            <br />
            Putatan, Muntinlupa, Metro Manila
          </p>
        </div>
      </div>
    </footer>
  )
}

export default function Home() {
  return (
    <div id="top">
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Services />
        <Gallery />
        <Branches />
        <Faq />
      </main>
      <Footer />
    </div>
  )
}
