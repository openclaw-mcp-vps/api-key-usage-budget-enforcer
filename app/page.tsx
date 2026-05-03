export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          API Security
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Prevent API Cost Overruns<br />
          <span className="text-[#58a6ff]">with Smart Budget Limits</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          A proxy that sits between your app and external APIs — enforcing dynamic budgets,
          auto-scaling limits from usage patterns, and triggering emergency shutoffs before
          your bill explodes.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Get Started — $25/mo
        </a>
        <ul className="mt-10 grid sm:grid-cols-3 gap-4 text-sm text-left">
          {[
            ["Real-time monitoring", "Track every API call as it happens with sub-ms Redis counters."],
            ["Dynamic limits", "Auto-scale budgets based on historical usage patterns."],
            ["Emergency shutoff", "Instantly block all traffic when a threshold is breached."],
          ].map(([title, desc]) => (
            <li key={title} className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
              <p className="font-semibold text-white mb-1">{title}</p>
              <p className="text-[#8b949e]">{desc}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20" id="pricing">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 text-center">
          <p className="text-sm text-[#58a6ff] uppercase tracking-widest mb-2">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$25</p>
          <p className="text-[#8b949e] mb-6">per month</p>
          <ul className="text-sm text-left space-y-2 mb-8">
            {[
              "Unlimited API proxying",
              "Redis-backed rate limiting",
              "PostgreSQL usage analytics",
              "Configurable budget rules",
              "Emergency shutoff controls",
              "Email alerts on threshold breach",
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff]">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors"
          >
            Start Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24" id="faq">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            [
              "How does the proxy work?",
              "You route your API calls through our endpoint. We count tokens/requests in Redis, check against your configured budget, and either forward the request or return a 429 with a clear error message.",
            ],
            [
              "Which APIs are supported?",
              "Any HTTP-based API — OpenAI, Anthropic, Cohere, Replicate, and custom endpoints. If it speaks HTTP, we can proxy and budget it.",
            ],
            [
              "What happens when the budget is hit?",
              "Requests are blocked immediately and you receive an email alert. You can configure a hard stop or a soft warning that lets a percentage of traffic through while you review.",
            ],
          ].map(([q, a]) => (
            <details key={q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-5 group">
              <summary className="font-semibold text-white cursor-pointer list-none flex justify-between items-center">
                {q}
                <span className="text-[#58a6ff] text-lg">+</span>
              </summary>
              <p className="mt-3 text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#484f58]">
        © {new Date().getFullYear()} API Budget Enforcer. All rights reserved.
      </footer>
    </main>
  )
}
