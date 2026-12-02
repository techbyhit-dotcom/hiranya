import { SAFETY_NETS_VS_INVISIBLE_GRILLS } from "@/lib/servicePagesData";
import { ShieldIcon } from "./icons";

export function ComparisonTable({
  heading = "Safety Nets vs Invisible Grills: Key Differences",
  subheading = "Compare purpose, materials, visibility, maintenance, and cost factors to decide which option fits your home or building.",
}: {
  heading?: string;
  subheading?: string;
}) {
  return (
    <div>
      <div className="mx-auto max-w-3xl text-center">
        <span className="eyebrow">Product Comparison</span>
        <h2 className="mt-3 text-balance font-heading text-2xl font-bold text-charcoal sm:text-3xl">
          {heading}
        </h2>
        <p className="mt-2 text-sm text-charcoal/70 sm:text-base">{subheading}</p>
      </div>

      <div className="mt-8 overflow-x-auto rounded-2xl border border-charcoal/10 bg-white shadow-soft">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-charcoal/10 bg-charcoal text-ivory">
              <th className="px-5 py-4 font-heading font-bold">Criteria</th>
              <th className="px-5 py-4 font-heading font-bold">Safety Nets (HDPE / Nylon)</th>
              <th className="px-5 py-4 font-heading font-bold text-gold-light">
                Invisible Grills (SS 316 / 304)
              </th>
            </tr>
          </thead>
          <tbody>
            {SAFETY_NETS_VS_INVISIBLE_GRILLS.map((row, idx) => (
              <tr
                key={row.feature}
                className={idx % 2 === 1 ? "bg-cream/40" : "bg-white"}
              >
                <td className="border-t border-charcoal/8 px-5 py-4 font-heading font-semibold text-charcoal align-top">
                  {row.feature}
                </td>
                <td className="border-t border-charcoal/8 px-5 py-4 text-charcoal/80 align-top">
                  {row.safetyNets}
                </td>
                <td className="border-t border-charcoal/8 px-5 py-4 text-charcoal/80 align-top">
                  {row.invisibleGrills}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-charcoal/10 bg-cream/60 px-4 py-3 text-xs text-charcoal/75">
        <ShieldIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
        <p>
          <strong>Safety &amp; Limitation Note:</strong> Neither safety nets nor invisible grills guarantee absolute fall prevention under extreme misuse or structural failure. Both act as protective barriers when fixed to sound walls/beams, tensioned properly, inspected periodically, and paired with adult supervision for young children.
        </p>
      </div>
    </div>
  );
}
