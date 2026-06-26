import { useState } from "react";
import { Droplets, Lightbulb, Wind, Fan } from "lucide-react";

const DEVICES = [
  {
    key: "waterPump",
    label: "Water Pump",
    desc: "Irrigation system",
    icon: Droplets,
    iconColor: "text-blue-500",
    iconBg: "bg-blue-50",
  },
  {
    key: "growLights",
    label: "Grow Lights",
    desc: "LED grow lighting",
    icon: Lightbulb,
    iconColor: "text-yellow-500",
    iconBg: "bg-yellow-50",
  },
  {
    key: "coolingFan",
    label: "Cooling Fan",
    desc: "Temperature regulation",
    icon: Fan,
    iconColor: "text-cyan-500",
    iconBg: "bg-cyan-50",
  },
  {
    key: "ventilation",
    label: "Ventilation",
    desc: "Air circulation system",
    icon: Wind,
    iconColor: "text-green-500",
    iconBg: "bg-green-50",
  },
];

function Toggle({ checked, onChange }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 focus:outline-none ${
        checked ? "bg-green-500" : "bg-gray-200"
      }`}
      role="switch"
      aria-checked={checked}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform duration-300 ${
          checked ? "translate-x-6" : "translate-x-1"
        }`}
      />
    </button>
  );
}

export default function DeviceControls({ initialStates = {} }) {
  const [devices, setDevices] = useState({
    waterPump: initialStates.waterPump ?? false,
    growLights: initialStates.growLights ?? true,
    coolingFan: initialStates.coolingFan ?? true,
    ventilation: initialStates.ventilation ?? false,
  });

  const toggle = (key) =>
    setDevices((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h2 className="text-base font-semibold text-gray-800 mb-5">Device Controls</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {DEVICES.map(({ key, label, desc, icon: Icon, iconColor, iconBg }) => (
          <div
            key={key}
            className="flex items-center justify-between p-4 rounded-lg border border-gray-100 bg-gray-50 hover:bg-white hover:shadow-sm transition-all"
          >
            <div className="flex items-center gap-3">
              <div className={`${iconBg} w-9 h-9 rounded-lg flex items-center justify-center`}>
                <Icon className={`w-4 h-4 ${iconColor}`} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">{label}</p>
                <p className="text-xs text-gray-400">{desc}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className={`text-xs font-medium ${devices[key] ? "text-green-600" : "text-gray-400"}`}>
                {devices[key] ? "On" : "Off"}
              </span>
              <Toggle checked={devices[key]} onChange={() => toggle(key)} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
