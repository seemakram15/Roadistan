import Image from "next/image";
import type { ReactNode } from "react";
import ScrollFloat from "@/components/scroll-float";
import ThemeRail from "@/components/theme-rail";

const heroCities = [
  {
    city: "Lahore",
    note: "Heritage streets and food-first city trips.",
    image: "https://upload.wikimedia.org/wikipedia/commons/9/98/Lahore_fort_pakistan.jpg",
  },
  {
    city: "Islamabad",
    note: "Wide roads and northern route planning.",
    image: "https://upload.wikimedia.org/wikipedia/commons/e/eb/Faisal_Mosque%2C_Islamabad_III.jpg",
  },
  {
    city: "Karachi",
    note: "Skyline commutes and long-distance demand.",
    image: "https://upload.wikimedia.org/wikipedia/commons/6/64/Karachi_Skyline_2026.jpg",
  },
  {
    city: "Murree",
    note: "Hill drives, weather checks, and stays.",
    image: "https://upload.wikimedia.org/wikipedia/commons/1/1c/Murree_Pakistan_2016.jpg",
  },
];

const featuredRoutes = [
  {
    title: "Lahore to Islamabad",
    caption: "M-2 planning with weather checks, toll timing, and hotel stops.",
    image: "https://upload.wikimedia.org/wikipedia/commons/1/15/Pakistan_Monument_Skyline.jpg",
    chips: ["Fastest route", "Weather ready", "Early departure"],
  },
  {
    title: "Lahore heritage escape",
    caption: "Old city atmosphere, food streets, and premium stays.",
    image: "https://upload.wikimedia.org/wikipedia/commons/d/dc/BADSHAHI_MOSQUE_LAHORE.jpg",
    chips: ["Historic core", "Food focus", "Hotel friendly"],
  },
  {
    title: "Murree weekend",
    caption: "A scenic break for mountain weather, cool air, and family travel.",
    image: "https://upload.wikimedia.org/wikipedia/commons/1/1c/Murree_Pakistan_2016.jpg",
    chips: ["Fog watch", "Scenic stops", "Stay planning"],
  },
];

const tools = [
  {
    title: "Journey weather",
    text: "Fog, rain, heat, and visibility checkpoints that match Pakistan travel reality.",
  },
  {
    title: "Fare comparison",
    text: "Rides, buses, and trains shown with clear labels and current timestamps.",
  },
  {
    title: "Hotels on route",
    text: "Route corridor hotel discovery with phone-first contact cards.",
  },
];

const footerServices = [
  "Route planning",
  "Hotel discovery",
  "Bus comparisons",
  "Train planning",
];

function TextField({
  label,
  placeholder,
  type = "text",
}: {
  label: string;
  placeholder: string;
  type?: string;
}) {
  return (
    <label className="block space-y-2">
      <span className="block text-sm font-medium text-[var(--text)]">{label}</span>
      <input className="travel-input" placeholder={placeholder} type={type} />
    </label>
  );
}

function SelectField({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="block space-y-2">
      <span className="block text-sm font-medium text-[var(--text)]">{label}</span>
      <div className="select-shell">
        <select className="travel-select appearance-none pr-11">{children}</select>
      </div>
    </label>
  );
}

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[var(--bg)] text-[var(--text)]">
      <ThemeRail />
      <div className="noise" />

      <header
        className="sticky top-0 z-30 w-full border-b border-[var(--line)] backdrop-blur-xl"
        style={{ background: "color-mix(in srgb, var(--bg) 88%, transparent)" }}
      >
        <div className="mx-auto flex w-full max-w-[1600px] items-center justify-between px-4 py-4 sm:px-6 lg:px-8 lg:pl-20 xl:px-10 xl:pl-24">
          <div className="flex items-center gap-3">
            <Image
              alt="Roadistan logo"
              className="h-12 w-auto"
              height={1040}
              src="/brand/roadistan_logo.svg"
              width={2720}
              unoptimized
            />
          </div>

          <nav className="hidden items-center gap-2 text-sm text-[var(--muted)] md:flex">
            <a className="rounded-full px-4 py-2 transition hover:bg-white/70 hover:text-[var(--text)]" href="#trips">
              Trips
            </a>
            <a className="rounded-full px-4 py-2 transition hover:bg-white/70 hover:text-[var(--text)]" href="#services">
              Services
            </a>
            <a className="rounded-full px-4 py-2 transition hover:bg-white/70 hover:text-[var(--text)]" href="#about">
              About
            </a>
          </nav>

          <a
            className="rounded-full bg-[var(--ink)] px-5 py-3 font-medium text-white transition hover:bg-[var(--accent)]"
            href="#book"
          >
            Book now
          </a>
        </div>
      </header>

      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0">
          <video
            autoPlay
            className="h-full w-full object-cover"
            loop
            muted
            playsInline
            poster="https://upload.wikimedia.org/wikipedia/commons/1/1c/Murree_Pakistan_2016.jpg"
          >
            <source src="/videos/mountains-loop.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,10,18,0.7)_0%,rgba(7,10,18,0.35)_42%,rgba(7,10,18,0.5)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_28%,rgba(255,255,255,0.12),transparent_24%),radial-gradient(circle_at_78%_20%,rgba(124,226,195,0.16),transparent_20%),radial-gradient(circle_at_75%_78%,rgba(245,208,139,0.1),transparent_18%)]" />
        </div>

        <div className="relative mx-auto flex min-h-[100vh] w-full max-w-[1600px] flex-col justify-between gap-10 px-4 pb-8 pt-10 text-white sm:px-6 lg:px-8 lg:pl-20 xl:px-10 xl:pl-24">
          <div className="flex flex-1 items-center">
            <div className="max-w-3xl">
              <div className="section-label text-[#7ce2c3]">Plan your trip</div>
              <h1 className="font-display mt-4 max-w-3xl text-[clamp(3.8rem,8vw,7.2rem)] leading-[0.88] tracking-[-0.07em] text-white">
                Pakistan, beautifully planned.
              </h1>
              <p className="mt-6 max-w-xl text-base leading-8 text-white/80 sm:text-lg">
                Routes, weather, and stays across Lahore, Islamabad, Karachi, and Murree.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  className="rounded-full bg-[#f5d08b] px-6 py-3 font-semibold text-[#13233a] transition hover:scale-[1.02]"
                  href="#trips"
                >
                  View destinations
                </a>
                <a
                  className="rounded-full border border-white/18 bg-white/10 px-6 py-3 font-semibold text-white transition hover:bg-white/18"
                  href="#services"
                >
                  Explore services
                </a>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {heroCities.map((city) => (
              <article
                key={city.city}
                className="overflow-hidden rounded-[1.6rem] border border-white/14 bg-black/18 shadow-[0_18px_45px_rgba(0,0,0,0.18)] backdrop-blur-md"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    alt={city.city}
                    className="object-cover"
                    fill
                    sizes="(max-width: 1280px) 50vw, 20vw"
                    src={city.image}
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#13233a]/80 via-[#13233a]/10 to-transparent" />
                </div>
                <div className="p-4">
                  <div className="font-display text-xl text-white">{city.city}</div>
                  <p className="mt-1 text-sm leading-6 text-white/80">{city.note}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full px-4 py-16 sm:px-6 lg:px-8 lg:pl-20 xl:px-10 xl:pl-24" id="trips">
        <div className="mx-auto max-w-[1600px]">
          <div className="max-w-4xl">
            <div className="section-label">Popular journeys</div>
            <h2 className="mt-3 font-display text-5xl leading-[0.96] text-[var(--text)] sm:text-6xl">
              Handpicked routes across Pakistan
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-[var(--muted)]">
              A more editorial route story: one standout feature, one supporting column, and no duplicate
              template rhythm.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-[1.18fr_0.82fr] lg:items-stretch">
            <article className="group h-full overflow-hidden rounded-[2.25rem] border border-[var(--line)] bg-[var(--surface-strong)] shadow-[0_20px_70px_rgba(26,43,74,0.1)]">
              <div className="relative h-full min-h-[520px]">
                <Image
                  alt={featuredRoutes[0].title}
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  src={featuredRoutes[0].image}
                  unoptimized
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,13,23,0.08)_0%,rgba(8,13,23,0.7)_100%)]" />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                  <div className="max-w-2xl rounded-[1.75rem] border border-white/12 bg-black/28 p-6 text-white backdrop-blur-md">
                    <div className="section-label text-[#f5d08b]">Featured route</div>
                    <h3 className="mt-2 font-display text-4xl sm:text-5xl">{featuredRoutes[0].title}</h3>
                    <p className="mt-3 max-w-xl leading-7 text-white/82">{featuredRoutes[0].caption}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {featuredRoutes[0].chips.map((chip) => (
                        <span key={chip} className="rounded-full border border-white/14 bg-white/10 px-3 py-1 text-xs">
                          {chip}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>

            <div className="grid gap-6">
              {featuredRoutes.slice(1).map((route) => (
                <article
                  key={route.title}
                  className="overflow-hidden rounded-[2rem] border border-[var(--line)] bg-[var(--surface-strong)] shadow-[0_18px_48px_rgba(26,43,74,0.09)]"
                >
                  <div className="grid gap-0 sm:grid-cols-[0.9fr_1.1fr]">
                    <div className="relative min-h-[220px]">
                      <Image
                        alt={route.title}
                        className="object-cover"
                        fill
                        sizes="(max-width: 1024px) 100vw, 35vw"
                        src={route.image}
                        unoptimized
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="font-display text-3xl text-[var(--text)]">{route.title}</h3>
                      <p className="mt-3 leading-7 text-[var(--muted)]">{route.caption}</p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {route.chips.map((chip) => (
                          <span
                            key={chip}
                            className="rounded-full border border-[var(--line)] bg-[var(--surface-soft)] px-3 py-1 text-xs font-medium text-[var(--text)]"
                          >
                            {chip}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              ))}

              <div className="rounded-[2rem] border border-[var(--line)] bg-[var(--surface)] p-6 shadow-[0_18px_48px_rgba(26,43,74,0.08)]">
                <div className="section-label">Why Roadistan</div>
                <p className="mt-3 max-w-xl text-lg leading-8 text-[var(--text)]">
                  A layout that feels premium and local at the same time, with real cities, spacing that breathes,
                  and no repeated card-wall feeling.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full px-4 py-16 sm:px-6 lg:px-8 lg:pl-20 xl:px-10 xl:pl-24" id="services">
        <div className="mx-auto max-w-[1600px] overflow-hidden rounded-[2.5rem] bg-[var(--ink)] text-white shadow-[0_28px_90px_rgba(19,35,58,0.22)]">
          <div className="grid gap-0 lg:grid-cols-[0.96fr_1.04fr]">
            <div className="relative min-h-[540px]">
              <Image
                alt="Murree mountain road"
                className="object-cover"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                src="https://upload.wikimedia.org/wikipedia/commons/1/1c/Murree_Pakistan_2016.jpg"
                unoptimized
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,18,34,0.18)_0%,rgba(11,18,34,0.72)_100%)]" />
              <div className="absolute inset-0 flex items-end p-6 sm:p-8">
                <div className="max-w-xl rounded-[1.75rem] border border-white/12 bg-black/24 p-5 backdrop-blur-md sm:p-6">
                  <div className="text-xs uppercase tracking-[0.24em] text-white/65">Why Roadistan</div>
                  <div className="mt-2 font-display text-4xl text-white">Made to feel premium, useful, and local.</div>
                  <p className="mt-3 text-sm leading-7 text-white/82">
                    The interface keeps the product focused on Pakistan journeys while the visuals borrow the polish
                    of premium travel and resort layouts.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8 lg:p-10">
              <div className="section-label text-[#7ce2c3]">Services</div>
              <h2 className="mt-3 font-display text-5xl leading-[0.95] text-white sm:text-6xl">
                Travel tools with a refined booking feel
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-white/72">
                The interface needs to support routing, fares, hotels, and future admin workflows without losing
                the elegant travel-site tone.
              </p>

              <div className="mt-8 grid gap-4">
                {tools.map((tool) => (
                  <div key={tool.title} className="rounded-[1.6rem] border border-white/12 bg-white/8 p-5 backdrop-blur-sm">
                    <h3 className="font-display text-2xl text-white">{tool.title}</h3>
                    <p className="mt-2 leading-7 text-white/72">{tool.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full px-4 py-16 sm:px-6 lg:px-8 lg:pl-20 xl:px-10 xl:pl-24" id="about">
        <div className="mx-auto grid max-w-[1600px] gap-6 lg:grid-cols-[0.94fr_1.06fr] lg:items-stretch">
          <div className="relative h-full overflow-hidden rounded-[2.25rem] border border-[var(--line)] bg-[var(--surface-strong)] shadow-[0_18px_48px_rgba(26,43,74,0.09)]">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://upload.wikimedia.org/wikipedia/commons/f/fa/Skyline_of_Islamabad_from_Pakistan_Monument_%28Landscape%29.jpg')",
              }}
            >
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,18,34,0.1)_0%,rgba(11,18,34,0.26)_42%,rgba(11,18,34,0.7)_100%)]" />
            </div>
            <div className="absolute inset-0 flex items-end p-6 text-white sm:p-8">
              <div className="max-w-xl rounded-[1.75rem] border border-white/12 bg-black/26 p-5 backdrop-blur-md sm:p-6">
                <div className="text-xs uppercase tracking-[0.24em] text-white/65">Pakistan-first details</div>
                <div className="mt-2 font-display text-3xl sm:text-4xl">
                  Built for real cities, real routes, real travel.
                </div>
                <p className="mt-3 text-sm leading-7 text-white/78">
                  Lahore heritage, Islamabad corridor planning, Karachi coastal demand, and Murree weather logic.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[2.25rem] border border-[var(--line)] bg-[var(--surface-strong)] p-6 shadow-[0_18px_48px_rgba(26,43,74,0.09)] sm:p-8">
            <div className="section-label">Book lower on the page</div>
            <h2 className="mt-3 font-display text-5xl leading-[0.94] text-[var(--text)] sm:text-6xl">
              Plan it when you scroll down.
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-[var(--muted)]">
              The booking form lives lower on the page so the top stays inspirational while the conversion area gets
              the space it deserves.
            </p>

            <div className="mt-8 rounded-[1.9rem] bg-[var(--surface-soft)] p-5 sm:p-6">
              <div className="mb-5">
                <div className="section-label">Reservation</div>
                <h3 className="font-display text-4xl text-[var(--text)]">Book your journey</h3>
                <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                  Structured fields and dropdowns designed for mobile-first travel planning.
                </p>
              </div>

              <form className="grid gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <TextField label="From" placeholder="Lahore, Johar Town" />
                  <TextField label="To" placeholder="Islamabad, F-7" />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <SelectField label="Trip type">
                    <option>City to city</option>
                    <option>In the city</option>
                    <option>Hotel search</option>
                    <option>Tour guide</option>
                  </SelectField>
                  <SelectField label="Travelers">
                    <option>1 traveler</option>
                    <option>2 travelers</option>
                    <option>3 travelers</option>
                    <option>4+ travelers</option>
                  </SelectField>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <TextField label="Travel date" type="date" placeholder="" />
                  <SelectField label="Travel style">
                    <option>Fastest route</option>
                    <option>Cheapest route</option>
                    <option>Most scenic route</option>
                    <option>Hotel-friendly route</option>
                  </SelectField>
                </div>

                <div className="grid gap-3 rounded-[1.35rem] border border-[var(--line)] bg-[var(--surface)] p-4 sm:grid-cols-3">
                  {["Roadside stops", "Weather aware", "Hotel friendly"].map((note) => (
                    <div key={note} className="rounded-[1rem] bg-[var(--surface-strong)] px-3 py-3 text-sm text-[var(--text)]">
                      {note}
                    </div>
                  ))}
                </div>

                <button
                  className="mt-2 rounded-full bg-[var(--accent)] px-5 py-4 font-semibold text-white transition hover:brightness-105"
                  type="button"
                >
                  Search journey
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="relative w-full overflow-hidden bg-[var(--ink)] px-4 py-16 text-white sm:px-6 lg:px-8 lg:pl-20 lg:py-20 xl:px-10 xl:pl-24">
        <div className="absolute inset-0 opacity-[0.18]">
          <div className="absolute left-1/2 top-1/2 w-[180vw] -translate-x-1/2 -translate-y-1/2 text-center font-display text-[16vw] leading-none tracking-[0.08em] text-white select-none">
            ROADISTAN
          </div>
        </div>

        <div className="relative mx-auto grid w-full max-w-[1600px] gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <Image
              alt="Roadistan logo"
              className="h-16 w-auto"
              height={1040}
              src="/brand/roadistan_logo.svg"
              width={2720}
              unoptimized
            />
            <div className="mt-3 max-w-4xl text-white">
              <ScrollFloat
                animationDuration={1}
                ease="back.inOut(2)"
                scrollStart="center bottom+=50%"
                scrollEnd="bottom bottom-=40%"
                stagger={0.03}
                containerClassName="text-left"
                textClassName="text-left whitespace-nowrap text-[clamp(2.4rem,7vw,7rem)] leading-none tracking-[0.06em] text-white"
              >
                ROADISTAN
              </ScrollFloat>
            </div>
            <p className="mt-4 max-w-xl leading-8 text-white/74">
              Pakistan travel, designed with clarity and presence for Lahore, Islamabad, Karachi, Murree, and
              beyond.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {footerServices.map((service) => (
              <div key={service} className="rounded-[1.5rem] border border-white/12 bg-white/8 p-5 backdrop-blur-sm">
                <h3 className="font-display text-2xl text-white">{service}</h3>
                <p className="mt-2 leading-7 text-white/70">
                  Clear, city-aware travel flows that can grow into a fuller booking product.
                </p>
              </div>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}
