import { useState,useRef } from "react";
import { Upload, Moon, Sun, Monitor } from "lucide-react";
import { Input, Select } from "./ui";
import { img } from "framer-motion/client";

export default function GeneralSettingsForm() {

  const handleLogoUpload = (e)=>{
    const file = e.target.file[0]
    if(file){
      setLogo(URL.createObjectURL(file))
    }

  }
  const logoInputRef = useRef(null)
  const [logo, setLogo] = useState(null)
  const [favIcon, setFavIcon] = useState(null)
  const [form, setForm] = useState({
    platformName: "Pravzo E-Bike Rental Platform",
    tagline: "Ride Green, Ride Smart",
    currency: "INR (₹) - Indian Rupee",
    language: "English",
    dateFormat: "DD MMM YYYY",
    timezone: "(GMT+05:30) Asia/Kolkata",
    supportEmail: "support@pravzo.com",
    supportPhone: "+91 98765 43210",
  });
  const [theme, setTheme] = useState("Dark");

  const set = (key) => (val) => setForm((p) => ({ ...p, [key]: val }));

  return (
    <div className="bg-[#111] border border-[#222] rounded-xl p-5">
      <h2 className="font-semibold text-base mb-0.5">General Settings</h2>
      <p className="text-xs text-gray-500 mb-5">
        Configure basic platform information and preferences
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_220px] gap-6">
        {/* ── Left: Form Fields ── */}
        <div className="flex flex-col gap-3">
          <Input
            label="Platform Name"
            value={form.platformName}
            onChange={set("platformName")}
          />

          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Platform Tagline"
              value={form.tagline}
              onChange={set("tagline")}
            />
            <div>
              <label className="text-xs text-gray-400 mb-1 block">
                Default Currency
              </label>
              <Select
                value={form.currency}
                options={[
                  "INR (₹) - Indian Rupee",
                  "USD ($) - US Dollar",
                  "EUR (€) - Euro",
                ]}
                onChange={set("currency")}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-gray-400 mb-1 block">
                Default Language
              </label>
              <Select
                value={form.language}
                options={["English", "Hindi", "Tamil", "Telugu"]}
                onChange={set("language")}
              />
            </div>
            <div>
              <label className="text-xs text-gray-400 mb-1 block">
                Date Format
              </label>
              <Select
                value={form.dateFormat}
                options={["DD MMM YYYY", "MM/DD/YYYY", "YYYY-MM-DD"]}
                onChange={set("dateFormat")}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-gray-400 mb-1 block">
                Time Zone
              </label>
              <Select
                value={form.timezone}
                options={[
                  "(GMT+05:30) Asia/Kolkata",
                  "(GMT+00:00) UTC",
                  "(GMT-05:00) EST",
                ]}
                onChange={set("timezone")}
              />
            </div>
            <Input
              label="Support Email"
              value={form.supportEmail}
              onChange={set("supportEmail")}
            />
          </div>

          <Input
            label="Support Phone"
            value={form.supportPhone}
            onChange={set("supportPhone")}
          />
        </div>

        {/* ── Right: Logo / Favicon / Theme ── */}
        <div className="flex flex-col gap-4">
          {/* Logo */}
          <div>
            <p className="text-xs text-gray-400 mb-2">Platform Logo</p>
            <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-4 flex flex-col items-center gap-3">
              <div className="w-16 h-16 rounded-2xl bg-green-600 flex items-center justify-center text-3xl font-black">
                {
                  logo ?(
                  <img src={logo}
                  alt="LOGO"
                  className="w-full h-full object-cover"/>
                  
                  ):(
                    "P"
                  )
                }
              </div>
              <input type="file" accept="image/png,image/jpeg" ref={logoInputRef} onChange={handleLogoUpload} className="hidden" />
              <button type="button"onClick={() => logoInputRef.current.click()} className="flex items-center gap-1.5 text-xs ..."> 
                <Upload className="w-3.5 h-3.5" />
                Change Logo
                </button>
              <p className="text-[10px] text-gray-500">PNG, JPG up to 2MB</p>
            </div>
          </div>

          {/* Favicon */}
          <div>
            <p className="text-xs text-gray-400 mb-2">Favicon</p>
            <div className=" border border-[#2a2a2a] rounded-xl p-3 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-green-600 flex items-center justify-center font-black shrink-0">
                {favIcon ?(
                  <img src={favIcon} alt="favIcon" className="w-full h-full object-cover"   />
                ) :(
               " P"
                )}
              </div>
              <div>
                <input type="file" name="" accept="image/png, iamge/jpeg" id="" onChange={handleLogoUpload} ref={logoInputRef} className="hidden" />
                <button type="button" onClick={()=>logoInputRef.current.click()} className="flex items-center gap-1 text-xs bg-[#2a2a2a] hover:bg-[#333] px-2 py-1 rounded-lg mb-1 transition-colors">
                  <Upload className="w-3 h-3" /> Change Favicon
                </button>
                <p className="text-[10px] text-gray-500">ICO, PNG up to 1MB</p>
              </div>
            </div>
          </div>

          {/* Theme */}
          <div>
            <p className="text-xs text-gray-400 mb-2">Platform Theme</p>
            <div className="flex gap-2">
              {[
                { label: "Dark", icon: <Moon className="w-4 h-4" /> },
                { label: "Light", icon: <Sun className="w-4 h-4" /> },
                { label: "Auto", icon: <Monitor className="w-4 h-4" /> },
              ].map((t) => (
                <button
                  key={t.label}
                  onClick={() => setTheme(t.label)}
                  className={`flex-1 flex flex-col items-center gap-1 py-2.5 rounded-xl text-xs border transition-all ${
                    theme === t.label
                      ? "border-blue-500 bg-blue-500/10 text-white"
                      : "border-[#2a2a2a] bg-[#1a1a1a] text-gray-400 hover:border-[#444]"
                  }`}
                >
                  {t.icon}
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}