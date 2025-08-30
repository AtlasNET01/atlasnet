"use client";
export default function Home() {

  return (
    <main className="min-h-screen bg-white text-gray-900">
      <header className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="text-xl font-bold">AtlasNet</div>
        <nav className="space-x-6">
          <a href="#services" className="hover:underline">Services</a>
          <a href="#pricing" className="hover:underline">Pricing</a>
          <a href="/portfolio" className="hover:underline">Portfolio</a>
          <a href="/book" className="px-4 py-2 rounded-xl bg-black text-white">Book a Call</a>
        </nav>
      </header>

      <section className="max-w-6xl mx-auto px-6 py-20">
        <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
          Websites that win clients.
        </h1>
        <p className="mt-6 text-lg text-gray-600 max-w-2xl">
          AtlasNet builds fast, modern sites for local businesses. Launch in days, not months — with hosting, updates, and support handled for you.
        </p>
        <div className="mt-8 flex gap-4">
          <a href="/book" className="px-6 py-3 rounded-xl bg-black text-white">Book a discovery call</a>
          <a href="#services" className="px-6 py-3 rounded-xl border">See services</a>
        </div>
      </section>

      <section id="services" className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-6">Services</h2>
        <ul className="grid md:grid-cols-3 gap-6">
          <li className="p-6 rounded-2xl border">
            <h3 className="font-semibold">Starter Site</h3>
            <p className="text-gray-600 mt-2">One-page site, mobile-first, contact form, analytics.</p>
          </li>
          <li className="p-6 rounded-2xl border">
            <h3 className="font-semibold">Business Site</h3>
            <p className="text-gray-600 mt-2">Multi-page, blog/portfolio, booking, speed & SEO.</p>
          </li>
          <li className="p-6 rounded-2xl border">
            <h3 className="font-semibold">Care Plan</h3>
            <p className="text-gray-600 mt-2">Hosting, updates, backups, monitoring, small edits.</p>
          </li>
        </ul>
      </section>

      <section id="pricing" className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-6">Simple Pricing</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl border">
            <h3 className="font-semibold">Starter</h3>
            <p className="text-3xl font-extrabold mt-2">$499</p>
            <p className="text-gray-600 mt-2">One-page site + contact form</p>
          </div>
          <div className="p-6 rounded-2xl border">
            <h3 className="font-semibold">Business</h3>
            <p className="text-3xl font-extrabold mt-2">$1,499</p>
            <p className="text-gray-600 mt-2">5–7 pages + blog/portfolio + booking</p>
          </div>
          <div className="p-6 rounded-2xl border">
            <h3 className="font-semibold">Care Plan</h3>
            <p className="text-3xl font-extrabold mt-2">$79/mo</p>
            <p className="text-gray-600 mt-2">Hosting, updates, backups, support</p>
          </div>
        </div>
      </section>

      <section id="contact" className="max-w-3xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-6">Contact</h2>
        <form className="grid gap-4" onSubmit={(e)=>e.preventDefault()}>
          <input name="name" placeholder="Your name" required className="border rounded-xl p-3"/>
          <input name="email" type="email" placeholder="Email" required className="border rounded-xl p-3"/>
          <textarea name="message" placeholder="Tell us about your project" rows={5} required className="border rounded-xl p-3"/>
          <button className="px-6 py-3 rounded-xl bg-black text-white">Send</button>
        </form>
        <p className="text-sm text-gray-500 mt-2">Or book directly via our booking page.</p>
      </section>

      <footer className="max-w-6xl mx-auto px-6 py-12 text-sm text-gray-500">
        © {new Date().getFullYear()} AtlasNet · <a className="underline" href="/privacy">Privacy</a>
      </footer>
    </main>
  );
}
