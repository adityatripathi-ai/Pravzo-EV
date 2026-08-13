import { ArrowRight, Users } from "lucide-react";

/**
 * ManagementWorkflow
 * ------------------
 * Works for ANY number of steps (3, 4, 5, 6…) without overflowing.
 *
 * Grid math:
 *   - Total grid columns = steps * 2 - 1  (cards + arrows interleaved)
 *   - Each card  → col-span-2
 *   - Each arrow → col-span-1
 *   So for 5 steps: 5×2 + 4×1 = 14 cols  → gridTemplateColumns: "repeat(14, minmax(0, 1fr))"
 *
 * We set gridTemplateColumns via inline style so it's dynamic.
 */
export default function ManagementWorkflow({ title, steps }) {
  // Total columns = (cards × 2) + (arrows × 1) — but we keep card:arrow ratio 2:1
  // Simpler: just use auto layout with flex on desktop, grid on mobile.
  const totalCols = steps.length * 2 - 1; // e.g. 5 steps → 9, same logic scales

  return (
    <div className="w-full px-4 sm:px-6 pb-6">
      <div className="border border-gray-700/30 rounded-2xl p-4 sm:p-5">

        {/* Header */}
        <div className="flex items-center gap-2 mb-4">
          <div className="w-7 h-7 rounded-lg bg-blue-500/20 flex items-center justify-center">
            <Users size={14} className="text-blue-400" />
          </div>
          <h2 className="text-white font-semibold text-sm sm:text-base">{title}</h2>
        </div>

        {/* Steps — mobile: 2-col grid | desktop: flex row */}
        {/* Mobile grid */}
        <div className="grid grid-cols-2 gap-2 sm:hidden">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className={`bg-black border ${step.border} rounded-xl p-3
                  flex flex-col items-center gap-2
                  hover:scale-[1.02] transition-all duration-300 cursor-pointer`}
              >
                <div className={`w-9 h-9 rounded-xl ${step.iconBg} flex items-center justify-center shrink-0`}>
                  <Icon className={step.iconColor} size={17} />
                </div>
                <div className="text-center">
                  <div className="flex justify-center items-center gap-1.5 mb-0.5">
                    <span className={`w-4 h-4 rounded-full ${step.numberBg} flex items-center justify-center text-white text-[10px] font-bold shrink-0`}>
                      {step.step}
                    </span>
                    <p className="text-white font-semibold text-xs leading-tight">{step.title}</p>
                  </div>
                  <p className="text-gray-400 text-[10px] leading-tight">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop: flex so it naturally fits any count */}
        <div className="hidden sm:flex items-center gap-0">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isLast = index === steps.length - 1;

            return (
              <div key={index} className="flex items-center flex-1 min-w-0">
                {/* Card — flex-1 so all cards share equal width */}
                <div
                  className={`flex-1 min-w-0 bg-black border ${step.border} rounded-xl p-3
                    flex flex-col items-center gap-2
                    hover:scale-[1.02] transition-all duration-300 cursor-pointer`}
                >
                  <div className={`w-9 h-9 rounded-xl ${step.iconBg} flex items-center justify-center shrink-0`}>
                    <Icon className={step.iconColor} size={17} />
                  </div>
                  <div className="text-center">
                    <div className="flex justify-center items-center gap-1.5 mb-0.5">
                      <span className={`w-4 h-4 rounded-full ${step.numberBg} flex items-center justify-center text-white text-[10px] font-bold shrink-0`}>
                        {step.step}
                      </span>
                      <p className="text-white font-semibold text-xs leading-tight">{step.title}</p>
                    </div>
                    <p className="text-gray-400 text-[10px] leading-tight">{step.desc}</p>
                  </div>
                </div>

                {/* Arrow — fixed width, does not grow */}
                {!isLast && (
                  <div className="flex-shrink-0 w-8 flex items-center justify-center">
                    <div className="w-6 h-6 rounded-full bg-gray-800/60 border border-gray-700/40 flex items-center justify-center">
                      <ArrowRight size={12} className="text-gray-400" />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}