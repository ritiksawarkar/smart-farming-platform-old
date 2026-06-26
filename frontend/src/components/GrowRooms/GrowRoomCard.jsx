import { useNavigate } from "react-router-dom";
import {
  Thermometer,
  Droplets,
  Sprout,
  Clock,
  ArrowRight,
} from "lucide-react";

const STATUS_STYLES = {
  active: "bg-green-100 text-green-700 border-green-200",
  offline: "bg-red-100 text-red-600 border-red-200",
  maintenance: "bg-yellow-100 text-yellow-700 border-yellow-200",
};

const STATUS_DOT = {
  active: "bg-green-500",
  offline: "bg-red-500",
  maintenance: "bg-yellow-500",
};

function MetricBadge({ icon: Icon, label, value, color }) {
  return (
    <div className="flex items-center gap-1.5">
      <Icon className={`w-4 h-4 ${color}`} />
      <span className="text-xs text-gray-500">{label}</span>
      <span className="text-xs font-semibold text-gray-700">{value}</span>
    </div>
  );
}

export default function GrowRoomCard({ room }) {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col overflow-hidden group">
      {/* Card Header */}
      <div className="p-5 pb-3 border-b border-gray-50">
        <div className="flex items-start justify-between gap-2 mb-1">
          <div>
            <h3 className="font-semibold text-gray-800 text-base leading-tight group-hover:text-green-600 transition-colors">
              {room.name}
            </h3>
            <p className="text-xs text-gray-400 mt-0.5">ID: {room.id}</p>
          </div>
          <span
            className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full border ${STATUS_STYLES[room.status]}`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${STATUS_DOT[room.status]}`} />
            {room.status.charAt(0).toUpperCase() + room.status.slice(1)}
          </span>
        </div>
        <div className="flex items-center gap-1.5 mt-2">
          <Sprout className="w-3.5 h-3.5 text-green-500" />
          <span className="text-sm text-gray-600 font-medium">{room.crop}</span>
        </div>
      </div>

      {/* Sensor Metrics */}
      <div className="px-5 py-4 grid grid-cols-1 gap-2.5 flex-1">
        <MetricBadge
          icon={Thermometer}
          label="Temperature:"
          value={`${room.temperature}°C`}
          color="text-orange-500"
        />
        <MetricBadge
          icon={Droplets}
          label="Humidity:"
          value={`${room.humidity}%`}
          color="text-blue-500"
        />
        <MetricBadge
          icon={Sprout}
          label="Soil Moisture:"
          value={`${room.soilMoisture}%`}
          color="text-green-600"
        />
      </div>

      {/* Card Footer */}
      <div className="px-5 py-3 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-xs text-gray-400">
          <Clock className="w-3.5 h-3.5" />
          <span>{room.lastUpdated}</span>
        </div>
        <button
          onClick={() => navigate(`/room/${room.id}`)}
          className="inline-flex items-center gap-1 text-xs font-semibold text-green-600 hover:text-green-800 hover:gap-2 transition-all duration-200"
        >
          View Details
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
