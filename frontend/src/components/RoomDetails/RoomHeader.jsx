import { Link } from "react-router-dom";
import { ChevronRight, Home, Clock, Wifi, WifiOff } from "lucide-react";

const STATUS_STYLES = {
  active: {
    badge: "bg-green-100 text-green-700 border-green-200",
    dot: "bg-green-500",
    Icon: Wifi,
  },
  offline: {
    badge: "bg-red-100 text-red-600 border-red-200",
    dot: "bg-red-500",
    Icon: WifiOff,
  },
  maintenance: {
    badge: "bg-yellow-100 text-yellow-700 border-yellow-200",
    dot: "bg-yellow-500",
    Icon: WifiOff,
  },
};

export default function RoomHeader({ room }) {
  const style = STATUS_STYLES[room.status] || STATUS_STYLES.offline;
  const { Icon } = style;

  return (
    <div className="mb-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-sm text-gray-400 mb-4">
        <Link to="/dashboard" className="hover:text-green-600 transition-colors flex items-center gap-1">
          <Home className="w-3.5 h-3.5" />
          <span>Home</span>
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link to="/grow-rooms" className="hover:text-green-600 transition-colors">
          Grow Rooms
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-gray-600 font-medium">{room.name}</span>
      </nav>

      {/* Title Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">{room.name}</h1>
          <p className="text-sm text-gray-400 mt-1">Room ID: {room.id}</p>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <span
            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-sm font-medium ${style.badge}`}
          >
            <span className={`w-2 h-2 rounded-full animate-pulse ${style.dot}`} />
            <Icon className="w-3.5 h-3.5" />
            {room.status.charAt(0).toUpperCase() + room.status.slice(1)}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-gray-400">
            <Clock className="w-3.5 h-3.5" />
            Last updated: {room.lastUpdated}
          </span>
        </div>
      </div>
    </div>
  );
}
