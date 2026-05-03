export default function Home() {
  const faqs = [
    {
      q: "How does the dunning automation work?",
      a: "We listen to Stripe webhooks for failed payment events, then queue smart retries on a configurable schedule (e.g. day 1, 3, 7) and send personalized recovery emails at each step."
    },
    {
      q: "Which email providers are supported?",
      a: "The system integrates with Resend, SendGrid, and Postmark out of the box. You configure your provider and templates once, and the engine handles the rest."
    },
    {
      q: "Do I need to change my Stripe setup?",
      a: "No. You simply add a webhook endpoint to your Stripe dashboard pointing to this app. No changes to your existing billing logic are required."
    }
  ];

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          Stripe Billing Automation
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Recover Failed Payments<br />
          <span className="text-[#58a6ff]">Automatically</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Connect your Stripe account, configure retry schedules, and let smart dunning emails do the work. Stop losing revenue to failed invoices.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block px-8 py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold text-base hover:bg-[#79b8ff] transition-colors"
        >
          Get Started — $15/mo
        </a>
        <ul className="mt-8 flex flex-wrap justify-center gap-4 text-sm text-[#8b949e]">
          <li className="flex items-center gap-1"><span className="text-[#58a6ff]">✓</span> Webhook-driven retries</li>
          <li className="flex items-center gap-1"><span className="text-[#58a6ff]">✓</span> Personalized dunning emails</li>
          <li className="flex items-center gap-1"><span className="text-[#58a6ff]">✓</span> Recovery dashboard</li>
          <li className="flex items-center gap-1"><span className="text-[#58a6ff]">✓</span> No code changes needed</li>
        </ul>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="rounded-2xl border border-[#30363d] bg-[#161b22] p-8 text-center">
          <p className="text-sm text-[#58a6ff] uppercase tracking-widest mb-2">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$15</p>
          <p className="text-[#8b949e] text-sm mb-6">per month</p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Unlimited Stripe webhooks",
              "Configurable retry schedules",
              "Email provider integrations",
              "Real-time recovery dashboard",
              "Cron-based queue processing",
              "Payment method update flows"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff]">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold hover:bg-[#79b8ff] transition-colors"
          >
            Start Recovering Revenue
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="rounded-xl border border-[#30363d] bg-[#161b22] p-6">
              <p className="font-semibold text-white mb-2">{q}</p>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center pb-10 text-xs text-[#484f58]">
        &copy; {new Date().getFullYear()} Stripe Invoice Auto-Dunning. All rights reserved.
      </footer>
    </main>
  );
}
