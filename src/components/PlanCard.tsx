import { priceNote, type Plan } from "@/data/pricing";
import { waLink } from "@/lib/whatsapp";

export function PlanCard({ plan, size = "md" }: { plan: Plan; size?: "md" | "lg" }) {
  const dark = plan.featured;
  const muted = dark ? "text-stone/80" : "text-taupe";
  return (
    <div
      className={`group relative flex h-full flex-col justify-between rounded-card p-6 transition-transform duration-500 ease-[var(--ease-ritual)] hover:-translate-y-1 md:p-8 ${
        dark
          ? "bg-espresso text-stone"
          : `bg-mist text-espresso ${plan.badge ? "ring-2 ring-espresso/60" : "ring-1 ring-espresso/10"}`
      }`}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="label">{plan.name}</h3>
          {plan.badge && <span className="meta rounded-full bg-espresso px-3 py-1.5 text-stone">{plan.badge}</span>}
        </div>
        <div className={`mt-6 flex items-start gap-1.5 ${size === "lg" ? "md:mt-10" : ""}`}>
          <span className={`mt-1.5 text-sm font-medium ${muted}`}>Rp</span>
          <span className={`font-extralight leading-none ${size === "lg" ? "text-6xl xl:text-7xl" : "text-5xl xl:text-6xl"}`}>
            {plan.price}
          </span>
        </div>
        <p className={`mt-3 text-sm ${muted}`}>{priceNote(plan)}</p>
        <p className={`mt-1 text-sm ${muted}`}>
          {plan.credits} · {plan.validity}
        </p>
        {plan.perks && (
          <ul className={`mt-5 space-y-1.5 text-sm ${muted}`}>
            {plan.perks.map((p) => (
              <li key={p} className="flex items-center gap-2.5">
                <span className="size-1 rotate-45 bg-current" />
                {p}
              </li>
            ))}
          </ul>
        )}
      </div>
      <a
        href={waLink(`Hi Ritual Pilates! I’d like to purchase the ${plan.name} (Rp${plan.price}).`)}
        target="_blank"
        rel="noopener noreferrer"
        className={`btn mt-8 w-full ${dark ? "btn-light" : plan.badge ? "btn-dark" : "btn-ghost-dark"}`}
      >
        Buy {plan.name}
      </a>
    </div>
  );
}
