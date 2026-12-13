import type { Metadata } from "next";
import ChristmasRegistrationForm from "./ChristmasRegistrationForm";

export const metadata: Metadata = {
  title: "Vianočný večierok FEDDY 2026",
  description: "Vianočný večierok pre malých plavcov FEDDY. Pridajte sa k nám 19. decembra 2026 v Reštaurácii Aquapark Delňa v Prešove.",
};

const eventDetails = [
  { icon: "📅", label: "Dátum", value: <time dateTime="2026-12-19">19. december 2026</time> },
  { icon: "⏰", label: "Čas", value: "14:00 – 16:00" },
  { icon: "📍", label: "Miesto", value: "Reštaurácia Aquapark Delňa, Prešov" },
];

const activities = [
  ["✨", "Vianočná atmosféra"],
  ["🎨", "Tvorenie a vianočné aktivity"],
  ["🎅", "Zábava s kamarátmi"],
  ["🍪", "Malé občerstvenie"],
  ["💙", "Spoločné popoludnie s FEDDY"],
];

const videoUrl = "/videos/vianocny-vecierok-feddy-2026.mp4";

export default function ChristmasPartyPage() {
  return (
    <main className="text-[#071b55]">
      <section className="bg-gradient-to-br from-sky-50 via-white to-blue-100">
        <div className="mx-auto max-w-6xl px-6 py-14 sm:py-20">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">
              <span aria-hidden="true">🎄 </span>Vianočný večierok FEDDY 2026
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-700">
              Vianoce sú už za dverami a my sa tešíme na spoločné popoludnie
              plné zábavy, smiechu a vianočnej nálady! 💙
            </p>
            <p className="mt-3 leading-7 text-slate-700">
              Našich malých plavcov čaká vianočný večierok FEDDY, kde si spolu
              užijeme príjemné popoludnie mimo bazéna. Nebude chýbať tvorenie,
              zábava, vianočná atmosféra ani niečo dobré pod zub. 🎅🎁
            </p>
          </div>

          <dl className="my-8 grid gap-3 md:grid-cols-[1fr_1fr_1.5fr]">
            {eventDetails.map(({ icon, label, value }) => (
              <div key={label} className="flex items-start gap-3 rounded-2xl border border-sky-100 bg-white p-4">
                <span aria-hidden="true" className="text-2xl">{icon}</span>
                <div>
                  <dt className="text-sm text-slate-600">{label}</dt>
                  <dd className="mt-1 font-bold">{value}</dd>
                </div>
              </div>
            ))}
          </dl>

          <p className="mb-4 text-slate-700">
            Pozrite si našu pozvánku a prihláste svoje dieťa na vianočný večierok.
          </p>
          <a href="#prihlasenie" className="inline-flex rounded-full bg-[#071b55] px-6 py-3 font-bold text-white transition hover:bg-sky-900">
            Prihlásiť dieťa
          </a>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-[1fr_1.7fr] md:gap-x-12 md:py-16">
        <section aria-labelledby="video-pozvanka" className="text-center md:col-span-2">
          <h2 id="video-pozvanka" className="mb-4 text-2xl font-bold">
            <span aria-hidden="true">🎥 </span>Pozvánka na vianočný večierok
          </h2>
          <video
            controls
            playsInline
            preload="metadata"
            width={480}
            height={848}
            aria-labelledby="video-pozvanka"
            className="mx-auto aspect-[30/53] h-auto w-full max-w-80 rounded-2xl bg-slate-950"
          >
            <source src={videoUrl} type="video/mp4" />
            <a href={videoUrl}>Otvoriť video pozvánku</a>
          </video>
        </section>

        <section aria-labelledby="program">
          <h2 id="program" className="text-3xl font-bold tracking-tight">
            <span aria-hidden="true">🎁 </span>Čo nás čaká?
          </h2>
          <ul className="mt-5 space-y-3">
            {activities.map(([icon, text]) => (
              <li key={text} className="flex items-center gap-3 rounded-2xl bg-sky-50 px-4 py-3 font-medium">
                <span aria-hidden="true">{icon}</span>{text}
              </li>
            ))}
          </ul>
        </section>

        <section id="prihlasenie" aria-labelledby="prihlasenie-nadpis" className="scroll-mt-28 rounded-3xl border border-sky-100 bg-white p-6 shadow-sm sm:p-8">
          <h2 id="prihlasenie-nadpis" className="text-3xl font-bold tracking-tight">
            <span aria-hidden="true">📝 </span>Prihlásenie na vianočný večierok
          </h2>
          <p className="mt-3 text-slate-700">
            Prosíme rodičov, aby svoje dieťa prihlásili prostredníctvom formulára nižšie.
          </p>
          <ChristmasRegistrationForm />
        </section>
      </div>

      <section className="bg-sky-50 px-6 py-12 text-center">
        <h2 className="text-3xl font-bold tracking-tight">
          <span aria-hidden="true">💙 </span>Tešíme sa na spoločné Vianoce!
        </h2>
        <p className="mt-4 leading-7 text-slate-700">
          Ďakujeme, že ste súčasťou FEDDY.
          <br />
          Tešíme sa na všetkých našich malých plavcov! 🏊‍♀️🎄
        </p>
      </section>
    </main>
  );
}
