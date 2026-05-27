import { useState } from "react";
import AppLayout from "./AppLayout";
import NeedHelp from "./NeedHelp";
import bikeImg2 from "../assets/BikeImg2.png";
import {
  Gauge,
  Zap,
  Download,
  Calendar,
  MapPin,
  Cpu,
  ShieldCheck,
  Info,
} from "lucide-react";

const agreementTabs = [
  "Agreement",
  "Terms & Conditions",
  "Responsibilities",
  "Cancellation Policy",
];

const agreementSections = {
  Agreement: {
    intro:
      'This Rental Agreement ("Agreement") is made between Pravazo Mobility Pvt Ltd ("Company") and the undersigned rider ("Rider") for the rental of an electric vehicle for delivery operations.',
    sections: [
      {
        title: "1. Rental Details",
        bullets: [
          "Vehicle: Pravazo X1 (Electric Scooter)",
          "Booking ID: PRV-BK-78421",
          "Plan: Weekly",
          "Rental Period: 18 May 2025 – 25 May 2025 (7 Days)",
          "Pickup Location: MG Road, Bangalore",
          "Drop-off Location: MG Road, Bangalore",
          "Rental Rate: ₹240 per operational day (as per fleet agreement)",
        ],
      },
      {
        title: "2. Purpose of Agreement",
        bullets: [
          "The Company provides an electric vehicle on a rental basis for delivery operations.",
          "The Rider agrees to operate the vehicle responsibly and comply with all terms.",
          "The Rider is an independent contractor and not an employee of the Company.",
        ],
      },
      {
        title: "3. Vehicle Details",
        bullets: [
          "Accessories provided: Charger, Helmet, GPS",
          "The Rider confirms receiving the vehicle and accessories in proper working condition.",
          "Vehicle remains the sole property of the Company at all times.",
        ],
      },
      {
        title: "4. Security Deposit",
        body: "The Rider shall pay a security deposit of ₹3,000 during onboarding. This deposit is collected as security against operational risks, vehicle usage, damages, and administrative expenses. After 90 days of active service with the vehicle returned in good condition, a partial refund of ₹1,000 may be issued subject to policy terms.",
      },
    ],
  },
  "Terms & Conditions": {
    intro:
      "By accepting this agreement, the Rider agrees to the following terms and conditions governing vehicle use and rental obligations.",
    sections: [
      {
        title: "Usage Terms",
        bullets: [
          "Use the vehicle only for lawful delivery work — not for personal joyrides or subletting.",
          "Follow all traffic laws and maintain valid rider documents at all times.",
          "Rider must be 18 years or older with a valid driving licence.",
          "Report accidents, breakdowns, or damage to the Company within 24 hours.",
        ],
      },
      {
        title: "Rental & Payment",
        bullets: [
          "Rental of ₹240 per operational day; collected daily, weekly, or via digital deduction.",
          "Weekly plan base fare: ₹350.00 as per current booking.",
          "The Rider authorizes deduction of pending dues from security deposit, weekly payouts, or digital accounts.",
        ],
      },
      {
        title: "Legal Enforceability",
        body: "This Agreement is legally valid and binding from the date of signing. Both parties confirm they have read, understood, and voluntarily agreed to all terms. The agreement remains enforceable under applicable laws of India.",
      },
    ],
  },
  Responsibilities: {
    intro:
      "The following responsibilities apply to both the Rider and Pravazo Mobility Pvt Ltd during the rental period.",
    sections: [
      {
        title: "Rider Responsibilities",
        bullets: [
          "Maintain the vehicle properly and keep it charged.",
          "Use the vehicle only for approved delivery operations.",
          "Wear a helmet and follow all safety guidelines.",
          "Inform the Company immediately in case of accident or damage.",
          "Provide one guarantor jointly responsible for vehicle safety and payments.",
        ],
      },
      {
        title: "Company Responsibilities",
        bullets: [
          "Handle regular vehicle maintenance during the rental period.",
          "Provide roadside assistance and operational support.",
          "Maintain insurance coverage as per the selected rental plan.",
        ],
      },
      {
        title: "Maintenance & Repairs",
        body: "Regular vehicle maintenance is handled by the Company. Damages caused due to rider negligence shall be paid by the Rider.",
      },
    ],
  },
  "Cancellation Policy": {
    intro:
      "Please review cancellation, early termination, and deposit refund policies before confirming your rental.",
    sections: [
      {
        title: "Minimum Active Period",
        bullets: [
          "The Rider must remain active for a minimum period of 90 days.",
          "Security deposit is not fully refundable under any circumstances.",
          "Partial refund of ₹1,000 after 90 days if vehicle returned in good condition with no dues.",
          "If the Rider leaves before 90 days, the entire security deposit shall be forfeited.",
        ],
      },
      {
        title: "Termination & Absence",
        bullets: [
          "The Company may terminate if the Rider violates terms or fails to pay rental.",
          "If absent for more than 2 consecutive days without notice, the Company may repossess the vehicle.",
          "If the Rider fails to return the vehicle, daily rental charges continue and legal action may apply.",
        ],
      },
      {
        title: "Penalties",
        body: "If the Rider absconds with the vehicle, a ₹25,000 legal recovery penalty applies in addition to pending rent. The Company may file a police FIR if the vehicle is not returned or is intentionally hidden.",
      },
    ],
  },
};

const bookingSummary = [
  ["Plan", "Weekly"],
  ["Duration", "7 Days"],
  ["Pickup", "18 May 2025, 10:00 AM"],
  ["Drop-off", "25 May 2025, 10:00 AM"],
  ["Pickup Location", "MG Road, Bangalore"],
  ["Drop-off Location", "MG Road, Bangalore"],
];

const agreementPdfUrl = "/pdfs/rental-agreement.pdf";

function AgreementSidePanel() {
  return (
    <div className="flex flex-col text-[16px] text-white">
      <h3 className="font-bold text-[16px] text-white mb-4 hidden xl:block">
        Booking Summary
      </h3>

      <div className="bg-[#0f0f0f] rounded-xl sm:rounded-2xl border border-[#1f1f1f] overflow-hidden">
        <img
          src={bikeImg2}
          alt="Pravazo X1"
          className="w-full h-[100px] object-cover"
        />
        <div className="p-4">
          <h4 className="font-bold text-[16px] text-white">Pravazo X1</h4>
          <div className="flex flex-wrap gap-3 mt-2 text-[16px] text-white">
            <span className="flex items-center gap-1">
              <Gauge className="w-3.5 h-3.5 text-green-500" />
              120 km
            </span>
            <span className="flex items-center gap-1">
              <Zap className="w-3.5 h-3.5 text-green-500" />
              70 km/h
            </span>
          </div>
          <ul className="mt-4 space-y-3">
            {bookingSummary.map(([label, value]) => (
              <li
                key={label}
                className="flex justify-between gap-3 items-start pb-2 border-b border-[#1a1a1a] last:border-0 last:pb-0"
              >
                <span className="text-white shrink-0">{label}</span>
                <span className="text-right font-medium text-white leading-snug max-w-[58%]">
                  {value}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-4 bg-[#0f0f0f] rounded-xl sm:rounded-2xl border border-[#1f1f1f] p-4 space-y-3">
        <p className="text-[16px] text-white font-semibold">Price Details</p>
        <div className="flex justify-between text-[16px] text-white">
          <span>Base Fare</span>
          <span className="font-medium">₹350.00</span>
        </div>
        <div className="h-px bg-[#1f1f1f]" />
        <div className="flex justify-between font-bold text-[16px]">
          <span className="text-white">Total Amount</span>
          <span className="text-green-500">₹350.00</span>
        </div>
        <div className="flex items-start gap-2 bg-[#111] border border-[#1f1f1f] rounded-xl p-3 mt-1">
          <Info className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
          <div>
            <p className="text-[16px] text-white">
              Security deposit (refundable)
            </p>
            <p className="font-bold text-green-500 text-[16px]">₹3,000.00</p>
          </div>
        </div>
      </div>

      <NeedHelp />

      <p className="mt-4 flex items-center gap-2 text-[16px] text-white leading-snug">
        <ShieldCheck className="w-4 h-4 text-green-500 shrink-0" />
        All agreements are legally binding and secured by Pravazo.
      </p>
    </div>
  );
}

function AgreementContent({ tab }) {
  const content = agreementSections[tab] ?? agreementSections.Agreement;

  return (
    <div className="space-y-5 text-[16px] text-white">
      {tab === "Agreement" && (
        <h3 className="font-bold text-[16px] text-white">Rental Agreement</h3>
      )}
      <p className="leading-relaxed">{content.intro}</p>
      {content.sections.map((section) => (
        <div key={section.title}>
          <h4 className="font-bold text-[16px] text-green-500 mb-2">
            {section.title}
          </h4>
          {section.bullets && (
            <ul className="space-y-1.5 list-disc list-inside leading-relaxed">
              {section.bullets.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
          {section.body && <p className="leading-relaxed">{section.body}</p>}
        </div>
      ))}
    </div>
  );
}

export default function RentalAgreement() {
  const [activeTab, setActiveTab] = useState("Agreement");
  const [agreed, setAgreed] = useState(false);

  return (
    <AppLayout
      rightPanel={<AgreementSidePanel />}
      mobilePanelTitle="Booking Summary"
    >
      <div className="mb-4 sm:mb-6 text-[16px] text-white">
        <h1 className="font-bold text-[16px] text-white">Rental Agreement</h1>
        <p className="mt-1 text-[16px] text-white">
          Review your agreement and terms before confirming your ride.
        </p>
      </div>

      <div className="bg-[#0f0f0f] border border-[#1f1f1f] rounded-2xl sm:rounded-3xl overflow-hidden mb-6 text-[16px] text-white">
        <div className="flex flex-col lg:flex-row">
          <div className="lg:w-[200px] shrink-0">
            <img
              src={bikeImg2}
              alt="Pravazo X1"
              className="w-full h-[160px] lg:h-full lg:min-h-[180px] object-cover"
            />
          </div>
          <div className="flex-1 p-4 sm:p-5 flex flex-col lg:flex-row lg:gap-6">
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <h2 className="font-bold text-[16px] text-white">Pravazo X1</h2>
                <span className="text-[16px] font-semibold text-green-400 bg-green-500/15 px-2.5 py-0.5 rounded-full">
                  Active
                </span>
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-2 text-[16px] text-white">
                <span className="flex items-center gap-1.5">
                  <Gauge className="w-4 h-4 text-green-500" />
                  120 km Range
                </span>
                <span className="flex items-center gap-1.5">
                  <Zap className="w-4 h-4 text-green-500" />
                  70 km/h Top Speed
                </span>
                <span className="flex items-center gap-1.5">
                  <Cpu className="w-4 h-4 text-green-500" />
                  12 kW Motor Power
                </span>
              </div>
            </div>
            <div className="mt-4 lg:mt-0 lg:w-[240px] shrink-0 space-y-2 text-[16px] text-white">
              <p>
                <span>Booking ID: </span>
                <span className="font-medium">PRV-BK-78421</span>
              </p>
              <p>
                <span>Plan: </span>
                <span className="font-medium">Weekly</span>
              </p>
              <p>
                <span>Duration: </span>
                <span className="font-medium">7 Days</span>
              </p>
              <p className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-green-500 shrink-0" />
                <span>18 May – 25 May 2025</span>
              </p>
              <p className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-green-500 shrink-0" />
                <span>MG Road, Bangalore</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#0f0f0f] border border-[#1f1f1f] rounded-2xl sm:rounded-3xl overflow-hidden mb-6 text-[16px] text-white">
        <div className="p-4 sm:p-6 border-b border-[#1f1f1f]">
          <h2 className="font-bold text-[16px] text-white">
            Agreement PDF
          </h2>
          <p className="mt-1 text-[16px] text-white">
            Scroll to review the full signed agreement.
          </p>
        </div>
        <div className="h-[70vh] max-h-[700px] min-h-[420px] bg-black">
          <iframe
            title="Rental Agreement PDF"
            src={agreementPdfUrl}
            className="w-full h-full"
          />
        </div>
      </div>

      <div className="bg-[#0f0f0f] border border-[#1f1f1f] rounded-2xl sm:rounded-3xl overflow-hidden text-[16px] text-white">
        <div className="flex gap-0 border-b border-[#1f1f1f] overflow-x-auto hide-scroll">
          {agreementTabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`shrink-0 px-4 sm:px-5 py-3.5 text-[16px] font-medium transition-colors border-b-2 -mb-px ${
                activeTab === tab
                  ? "border-green-500 text-green-500"
                  : "border-transparent text-white hover:text-green-500"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="p-4 sm:p-6 max-h-[400px] overflow-y-auto hide-scroll">
          <AgreementContent tab={activeTab} />
        </div>

        <div className="p-4 sm:p-6 border-t border-[#1f1f1f] space-y-4 bg-[#0a0a0a]">
          <label className="flex items-start gap-2.5 cursor-pointer text-[16px] text-white">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-0.5 w-4 h-4 rounded accent-green-500 shrink-0"
            />
            <span className="leading-relaxed">
              I have read and agree to the{" "}
              <button
                type="button"
                onClick={() => setActiveTab("Terms & Conditions")}
                className="text-green-500 hover:underline"
              >
                Terms &amp; Conditions
              </button>
              ,{" "}
              <button
                type="button"
                onClick={() => setActiveTab("Responsibilities")}
                className="text-green-500 hover:underline"
              >
                Responsibilities
              </button>{" "}
              and{" "}
              <button
                type="button"
                onClick={() => setActiveTab("Cancellation Policy")}
                className="text-green-500 hover:underline"
              >
                Cancellation Policy
              </button>
              .
            </span>
          </label>

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={agreementPdfUrl}
              target="_blank"
              rel="noreferrer"
              className="flex-1 flex items-center justify-center gap-2 border border-green-500 text-green-500 hover:bg-green-500/10 font-semibold text-[16px] py-3 rounded-xl transition-colors"
            >
              <Download className="w-4 h-4" />
              Download Agreement
            </a>
            <button
              type="button"
              disabled={!agreed}
              className="flex-1 bg-green-500 hover:bg-green-400 disabled:opacity-40 disabled:cursor-not-allowed text-black font-bold text-[16px] py-3 rounded-xl transition-colors"
            >
              I Agree &amp; Continue
            </button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
