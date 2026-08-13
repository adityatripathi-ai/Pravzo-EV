import {
  Server,
  Database,
  CreditCard,
  Mail,
  MessageSquare,
  ShieldCheck,
} from "lucide-react";

export default function SystemHealth() {
  const services = [
    {
      name: "App Server",
      status: "Operational",
      icon: Server,
    },
    {
      name: "Database",
      status: "Operational",
      icon: Database,
    },
    {
      name: "Payment Gateway",
      status: "Operational",
      icon: CreditCard,
    },
    {
      name: "Email Service",
      status: "Operational",
      icon: Mail,
    },
    {
      name: "SMS Service",
      status: "Operational",
      icon: MessageSquare,
    },
    {
      name: "Server Uptime",
      status: "99.99%",
      icon: ShieldCheck,
    },
  ];

  return (
    <div className=" border border-[#13304D] rounded-xl p-4 h-full">

      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-white font-semibold">
          System Health
        </h2>

        <button className="text-green-400 text-sm">
          View Details
        </button>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        {/* Left Side */}
        <div className="space-y-3">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <div
                key={index}
                className="flex items-center justify-between"
              >
                <div className="flex items-center gap-3">

                  <div className="w-7 h-7 rounded-md bg-green-500/10 flex items-center justify-center">
                    <Icon
                      size={15}
                      className="text-green-400"
                    />
                  </div>

                  <span className="text-gray-300 text-sm">
                    {service.name}
                  </span>
                </div>

                <span className="text-green-400 text-xs font-medium">
                  {service.status}
                </span>
              </div>
            );
          })}
        </div>

        {/* Right Side */}
        <div className="border border-[#13304D] rounded-xl flex flex-col items-center justify-center p-6">

          <div className="w-24 h-24 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center">
            <ShieldCheck
              size={52}
              className="text-green-400"
            />
          </div>

          <h3 className="text-green-400 font-semibold mt-4 text-center">
            All systems are
          </h3>

          <p className="text-green-400 font-bold text-center">
            Healthy & Secure
          </p>
        </div>

      </div>

      {/* Footer */}
      <div className="mt-4 pt-3 border-t border-[#13304D]">
        <p className="text-gray-500 text-xs">
          Last checked: 18 May 2025, 02:35 PM
        </p>
      </div>

    </div>
  );
}