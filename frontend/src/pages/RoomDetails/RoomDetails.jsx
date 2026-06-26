import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import RoomHeader from "../../components/RoomDetails/RoomHeader";
import EnvironmentCards from "../../components/RoomDetails/EnvironmentCards";
import RoomInformation from "../../components/RoomDetails/RoomInformation";
import DeviceControls from "../../components/RoomDetails/DeviceControls";
import SensorOverview from "../../components/RoomDetails/SensorOverview";
import RecentAlerts from "../../components/RoomDetails/RecentAlerts";
import ActivityTimeline from "../../components/RoomDetails/ActivityTimeline";

// ─── Dummy Data ─────────────────────────────────────────────────────────────
const DUMMY_ROOMS = {
  1: {
    id: "GR-001",
    name: "Alpha Grow Room",
    status: "active",
    lastUpdated: "2 minutes ago",
    sensors: {
      temperature: 24,
      humidity: 65,
      soilMoisture: 55,
      lightIntensity: 6200,
    },
    info: {
      id: "GR-001",
      crop: "Lettuce",
      location: "Building A, Floor 1",
      area: "48 m²",
      plantCount: "320 plants",
      createdDate: "Jan 15, 2024",
    },
    deviceStates: {
      waterPump: false,
      growLights: true,
      coolingFan: true,
      ventilation: false,
    },
    alerts: [
      { id: 1, title: "High humidity detected", time: "10 mins ago", severity: "warning", status: "active" },
      { id: 2, title: "Water pump maintenance due", time: "2 hrs ago", severity: "info", status: "acknowledged" },
      { id: 3, title: "Temperature spike resolved", time: "Yesterday 3:20 PM", severity: "critical", status: "resolved" },
      { id: 4, title: "Soil moisture low alert", time: "Yesterday 9:00 AM", severity: "warning", status: "resolved" },
    ],
    activities: [
      { event: "Water Pump Started", time: "Today, 8:15 AM", type: "pump" },
      { event: "Temperature Increased to 26°C", time: "Today, 7:50 AM", type: "temperature" },
      { event: "Grow Lights Turned On", time: "Today, 6:00 AM", type: "light" },
      { event: "Humidity Stable at 65%", time: "Yesterday, 11:30 PM", type: "status" },
      { event: "Cooling Fan Activated", time: "Yesterday, 9:00 PM", type: "pump" },
      { event: "Daily sensor calibration", time: "Yesterday, 6:00 AM", type: "status" },
    ],
  },
  2: {
    id: "GR-002",
    name: "Beta Grow Room",
    status: "active",
    lastUpdated: "5 minutes ago",
    sensors: { temperature: 26, humidity: 70, soilMoisture: 60, lightIntensity: 7100 },
    info: {
      id: "GR-002",
      crop: "Basil",
      location: "Building A, Floor 2",
      area: "32 m²",
      plantCount: "210 plants",
      createdDate: "Feb 3, 2024",
    },
    deviceStates: { waterPump: true, growLights: true, coolingFan: false, ventilation: true },
    alerts: [
      { id: 1, title: "Light intensity optimal", time: "5 mins ago", severity: "info", status: "active" },
      { id: 2, title: "pH level slightly high", time: "1 hr ago", severity: "warning", status: "acknowledged" },
    ],
    activities: [
      { event: "Ventilation System Turned On", time: "Today, 9:00 AM", type: "pump" },
      { event: "Humidity Stable at 70%", time: "Today, 8:30 AM", type: "status" },
      { event: "Grow Lights Turned On", time: "Today, 6:00 AM", type: "light" },
    ],
  },
};

// Fallback for unknown IDs
function generateFallbackRoom(id) {
  return {
    id: `GR-00${id}`,
    name: `Grow Room ${id}`,
    status: "offline",
    lastUpdated: "Unknown",
    sensors: { temperature: 20, humidity: 50, soilMoisture: 40, lightIntensity: 3000 },
    info: {
      id: `GR-00${id}`,
      crop: "Unknown",
      location: "Unknown",
      area: "—",
      plantCount: "—",
      createdDate: "—",
    },
    deviceStates: { waterPump: false, growLights: false, coolingFan: false, ventilation: false },
    alerts: [],
    activities: [],
  };
}

// ─── Page ────────────────────────────────────────────────────────────────────
export default function RoomDetails() {
  const { id } = useParams();
  const room = DUMMY_ROOMS[id] || generateFallbackRoom(id);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back button */}
        <Link
          to="/grow-rooms"
          className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-green-600 transition-colors mb-1 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
          Back to Grow Rooms
        </Link>

        {/* Header */}
        <RoomHeader room={room} />

        {/* Environment Cards */}
        <EnvironmentCards sensors={room.sensors} />

        {/* Main Grid: 3 cols on lg, 1 col on mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column (2/3 width) */}
          <div className="lg:col-span-2 space-y-6">
            <DeviceControls initialStates={room.deviceStates} />
            <SensorOverview sensors={room.sensors} />
            <RecentAlerts alerts={room.alerts} />
          </div>

          {/* Right Column (1/3 width) */}
          <div className="space-y-6">
            <RoomInformation info={room.info} />
            <ActivityTimeline activities={room.activities} />
          </div>
        </div>
      </div>
    </div>
  );
}
