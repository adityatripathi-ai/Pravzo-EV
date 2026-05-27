import { Headphones } from "lucide-react";

export default function NeedHelp() {
  return (
    <div className="mt-4 bg-[#0f0f0f] rounded-xl sm:rounded-2xl border border-[#1f1f1f] p-4">
      <h4 className="font-bold text-[16px] text-white mb-1">Need Help?</h4>
      <p className="text-[16px] text-white mb-4 leading-relaxed">
        Our support team is available 24/7 for riders.
      </p>
      <button
        type="button"
        className="w-full flex items-center justify-center gap-2 border border-green-500 text-green-500 hover:bg-green-500/10 font-semibold py-2.5 rounded-xl text-[16px] transition-colors"
      >
        <Headphones className="w-4 h-4" />
        Contact Support
      </button>
    </div>
  );
}
