import { ArrowLeft, Briefcase, ChevronRight, Shield, Bike } from "lucide-react";
import { NavLink, Link } from "react-router-dom";

const SelectRole = () => {
  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden flex items-center justify-center px-4">
      
      {/* Glow Effects */}
      <div className="absolute top-20 left-[-120px] w-[250px] h-[250px] bg-green-500/20 blur-3xl rounded-full" />
      <div className="absolute bottom-10 right-[-100px] w-[220px] h-[220px] bg-green-500/20 blur-3xl rounded-full" />

      {/* Main Card */}
      <div className="relative z-10 w-full max-w-md">
        
        {/* Back */}
       <NavLink to="/signup">

        <button className="flex items-center gap-1 text-gray-300 text-sm mb-8">
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
       </NavLink>
        

        {/* Top Icon */}
        <div className="flex justify-center">
          <div className="w-24 h-24 rounded-full border border-green-500/30 bg-green-500/10 flex items-center justify-center shadow-[0_0_40px_rgba(34,197,94,0.25)]">
            <div className="w-16 h-16 rounded-full border border-green-500/40 flex items-center justify-center">
              <Shield className="w-8 h-8 text-green-400" />
            </div>
          </div>
        </div>

        {/* Heading */}
        <div className="text-center mt-8">
          <h1 className="text-4xl font-bold">Select Your Role</h1>

          <p className="text-gray-400 mt-3 text-sm leading-relaxed">
            Choose the option that best <br />
            describes how you use vehicles.
          </p>
        </div>

        {/* Options */}
        <div className="mt-10 space-y-4">
          
          {/* Vehicle */}
          

          
          <NavLink to="/superAdminDashboard">

          <button className="w-full  border border-green-500/20 hover:border-green-500/50 transition-all rounded-2xl px-5 py-5 flex items-center justify-between group">
            <div className="flex items-center gap-4">
              
              <div className="w-14 h-14 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center">
                <Bike className="w-7 h-7 text-green-400" />
              </div>

              <span className="font-semibold text-lg">Vehicle</span>
            </div>

            <ChevronRight className="w-5 h-5 text-green-400 group-hover:translate-x-1 transition-transform" />
          </button>
          </NavLink>
          
          

          {/* Vehicle with Job */}
          <button className="w-full mt-5 border border-green-500/20 hover:border-green-500/50 transition-all rounded-2xl px-5 py-5 flex items-center justify-between group">
            <div className="flex items-center gap-4">
              
              <div className="w-14 h-14 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center">
                <Briefcase className="w-7 h-7 text-green-400" />
              </div>

              <span className="font-semibold text-lg">
                Vehicle with Job
              </span>
            </div>

            <ChevronRight className="w-5 h-5 text-green-400 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Footer Note */}
        <div className="mt-12 flex flex-col items-center text-center">
          <div className="w-10 h-10 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center">
            <Shield className="w-5 h-5 text-green-400" />
          </div>

          <p className="text-gray-400 text-sm mt-3 leading-relaxed">
            You can change this later <br />
            in settings.
          </p>
        </div>
      </div>
    </div>
  );
}


export default SelectRole;