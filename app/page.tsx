import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <section className="flex flex-1 flex-col bg-gradient-to-br from-brand-500 to-brand-700 px-6 pb-10 pt-14 text-white">
        <div className="text-sm font-semibold uppercase tracking-widest opacity-80">
          Bloom Spa
        </div>
        <h1 className="mt-3 text-4xl font-bold leading-tight">
          A calm hour
          <br /> on your schedule.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-brand-50/90">
          Massage, facials, manicures, and pedicures — book in under a minute,
          no account needed.
        </p>

        <div className="mt-10 grid grid-cols-3 gap-3 text-center text-xs">
          <div className="rounded-2xl bg-white/10 p-3">
            <div className="text-2xl">⏱</div>
            <div className="mt-1 opacity-90">Same-day slots</div>
          </div>
          <div className="rounded-2xl bg-white/10 p-3">
            <div className="text-2xl">📞</div>
            <div className="mt-1 opacity-90">No login</div>
          </div>
          <div className="rounded-2xl bg-white/10 p-3">
            <div className="text-2xl">✨</div>
            <div className="mt-1 opacity-90">Pay on site</div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 pb-10 pt-8">
        <h2 className="text-lg font-semibold text-slate-900">
          What we do
        </h2>
        <ul className="mt-4 space-y-3 text-sm text-slate-700">
          <li className="flex gap-3">
            <span>💆</span>
            <span>
              Swedish &amp; deep tissue massage by licensed therapists.
            </span>
          </li>
          <li className="flex gap-3">
            <span>✨</span>
            <span>Custom facials using clean, plant-based products.</span>
          </li>
          <li className="flex gap-3">
            <span>💅</span>
            <span>Salon-grade manicures and pedicures.</span>
          </li>
        </ul>
      </section>

      <div className="sticky bottom-0 border-t border-slate-200 bg-white/95 px-6 py-4 backdrop-blur">
        <Link
          href="/book"
          className="block rounded-2xl bg-brand-600 py-4 text-center text-base font-semibold text-white shadow-lg shadow-brand-600/30 active:scale-[0.99]"
        >
          Book Now
        </Link>
        <Link
          href="/admin/login"
          className="mt-2 block text-center text-xs text-slate-400"
        >
          Staff login
        </Link>
      </div>
    </main>
  );
}
