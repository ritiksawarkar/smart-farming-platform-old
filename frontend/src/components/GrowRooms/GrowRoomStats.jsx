import { Home, CheckCircle, WifiOff, Thermometer } from "lucide-react";

const statConfig = [
  {
    label: "Total Rooms",
    key: "total",
    icon: Home,
    color: "text-green-600",
    bg: "bg-green-50",
    border: "border-green-100",
  },
  {
    label: "Active Rooms",
    key: "active",
    icon: CheckCircle,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-100",
  },
  {
    label: "Offline Rooms",
    key: "offline",
    icon: WifiOff,
    color: "text-red-500",
    bg: "bg-red-50",
    border: "border-red-100",
  },
  {
    label: "Avg Temperature",
    key: "avgTemp",
    icon: Thermometer,
    color: "text-orange-500",
    bg: "bg-orange-50",
    border: "border-orange-100",
  },
];

export default function GrowRoomStats({ stats }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {statConfig.map(({ label, key, icon: Icon, color, bg, border }) => (
        <div
          key={key}
          className={`bg-white rounded-xl shadow-sm border ${border} p-5 flex items-center gap-4 transition-all hover:shadow-md`}
        >
          <div className={`${bg} rounded-lg p-3`}>
            <Icon className={`w-6 h-6 ${color}`} />
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-800">{stats[key]}</p>
            <p className="text-sm text-gray-500">{label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
