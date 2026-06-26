import { Thermometer, Droplets, Sprout, Sun } from "lucide-react";

const CARD_CONFIG = [
  {
    key: "temperature",
    label: "Temperature",
    icon: Thermometer,
    unit: "°C",
    iconColor: "text-orange-500",
    bg: "bg-orange-50",
    border: "border-orange-100",
    getStatus: (v) => (v > 30 ? "High" : v < 18 ? "Low" : "Normal"),
    statusColor: (v) =>
      v > 30
        ? "text-red-600 bg-red-50"
        : v < 18
        ? "text-blue-600 bg-blue-50"
        : "text-green-600 bg-green-50",
  },
  {
    key: "humidity",
    label: "Humidity",
    icon: Droplets,
    unit: "%",
    iconColor: "text-blue-500",
    bg: "bg-blue-50",
    border: "border-blue-100",
    getStatus: (v) => (v > 80 ? "High" : v < 40 ? "Low" : "Normal"),
    statusColor: (v) =>
      v > 80
        ? "text-red-600 bg-red-50"
        : v < 40
        ? "text-yellow-600 bg-yellow-50"
        : "text-green-600 bg-green-50",
  },
  {
    key: "soilMoisture",
    label: "Soil Moisture",
    icon: Sprout,
    unit: "%",
    iconColor: "text-green-600",
    bg: "bg-green-50",
    border: "border-green-100",
    getStatus: (v) => (v > 75 ? "Wet" : v < 30 ? "Dry" : "Optimal"),
    statusColor: (v) =>
      v > 75
        ? "text-blue-600 bg-blue-50"
        : v < 30
        ? "text-yellow-600 bg-yellow-50"
        : "text-green-600 bg-green-50",
  },
  {
    key: "lightIntensity",
    label: "Light Intensity",
    icon: Sun,
    unit: "lux",
    iconColor: "text-yellow-500",
    bg: "bg-yellow-50",
    border: "border-yellow-100",
    getStatus: (v) => (v > 8000 ? "Bright" : v < 2000 ? "Dim" : "Normal"),
    statusColor: (v) =>
      v > 8000
        ? "text-orange-600 bg-orange-50"
        : v < 2000
        ? "text-gray-600 bg-gray-100"
        : "text-green-600 bg-green-50",
  },
];

export default function EnvironmentCards({ sensors }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {CARD_CONFIG.map(({ key, label, icon: Icon, unit, iconColor, bg, border, getStatus, statusColor }) => {
        const value = sensors[key];
        const status = getStatus(value);
        return (
          <div
            key={key}
            className={`bg-white rounded-xl shadow-sm border ${border} p-5 flex flex-col gap-3 hover:shadow-md transition-all`}
          >
            <div className={`${bg} w-10 h-10 rounded-lg flex items-center justify-center`}>
              <Icon className={`w-5 h-5 ${iconColor}`} />
            </div>
            <div>
              <p className="text-xs text-gray-400 mb-0.5">{label}</p>
              <p className="text-2xl font-bold text-gray-800">
                {value}
                <span className="text-sm font-normal text-gray-400 ml-1">{unit}</span>
              </p>
            </div>
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full w-fit ${statusColor(value)}`}>
              {status}
            </span>
          </div>
        );
      })}
    </div>
  );
}
