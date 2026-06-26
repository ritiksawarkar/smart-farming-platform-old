import { Thermometer, Droplets, Sprout, Sun } from "lucide-react";

const SENSORS = [
  {
    key: "temperature",
    label: "Temperature",
    icon: Thermometer,
    iconColor: "text-orange-500",
    max: 50,
    unit: "°C",
    barColor: "bg-orange-400",
    trackColor: "bg-orange-100",
  },
  {
    key: "humidity",
    label: "Humidity",
    icon: Droplets,
    iconColor: "text-blue-500",
    max: 100,
    unit: "%",
    barColor: "bg-blue-400",
    trackColor: "bg-blue-100",
  },
  {
    key: "soilMoisture",
    label: "Soil Moisture",
    icon: Sprout,
    iconColor: "text-green-600",
    max: 100,
    unit: "%",
    barColor: "bg-green-500",
    trackColor: "bg-green-100",
  },
  {
    key: "lightIntensity",
    label: "Light Intensity",
    icon: Sun,
    iconColor: "text-yellow-500",
    max: 10000,
    unit: " lux",
    barColor: "bg-yellow-400",
    trackColor: "bg-yellow-100",
  },
];

export default function SensorOverview({ sensors }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h2 className="text-base font-semibold text-gray-800 mb-5">Sensor Overview</h2>
      <div className="space-y-5">
        {SENSORS.map(({ key, label, icon: Icon, iconColor, max, unit, barColor, trackColor }) => {
          const value = sensors[key];
          const pct = Math.min((value / max) * 100, 100);
          return (
            <div key={key}>
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <Icon className={`w-4 h-4 ${iconColor}`} />
                  <span className="text-sm text-gray-600">{label}</span>
                </div>
                <span className="text-sm font-semibold text-gray-700">
                  {value}{unit}
                </span>
              </div>
              <div className={`w-full h-2 rounded-full ${trackColor}`}>
                <div
                  className={`h-2 rounded-full ${barColor} transition-all duration-700`}
                  style={{ width: `${pct}%` }}
                />
              </div>
              <div className="flex justify-between mt-0.5">
                <span className="text-xs text-gray-300">0</span>
                <span className="text-xs text-gray-300">{max}{unit}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
