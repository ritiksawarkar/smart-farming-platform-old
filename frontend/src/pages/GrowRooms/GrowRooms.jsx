import { useState, useMemo } from "react";
import { Plus, Leaf } from "lucide-react";
import GrowRoomSearch from "../../components/GrowRooms/GrowRoomSearch";
import GrowRoomFilter from "../../components/GrowRooms/GrowRoomFilter";
import GrowRoomStats from "../../components/GrowRooms/GrowRoomStats";
import GrowRoomGrid from "../../components/GrowRooms/GrowRoomGrid";

const DUMMY_ROOMS = [
  {
    id: "1",
    name: "Alpha Grow Room",
    crop: "Lettuce",
    status: "active",
    temperature: 24,
    humidity: 65,
    soilMoisture: 55,
    lastUpdated: "2 mins ago",
  },
  {
    id: "2",
    name: "Beta Grow Room",
    crop: "Basil",
    status: "active",
    temperature: 26,
    humidity: 70,
    soilMoisture: 60,
    lastUpdated: "5 mins ago",
  },
  {
    id: "3",
    name: "Gamma Grow Room",
    crop: "Spinach",
    status: "offline",
    temperature: 18,
    humidity: 45,
    soilMoisture: 30,
    lastUpdated: "2 hrs ago",
  },
  {
    id: "4",
    name: "Delta Grow Room",
    crop: "Tomatoes",
    status: "active",
    temperature: 28,
    humidity: 75,
    soilMoisture: 68,
    lastUpdated: "1 min ago",
  },
  {
    id: "5",
    name: "Epsilon Grow Room",
    crop: "Cucumber",
    status: "maintenance",
    temperature: 22,
    humidity: 58,
    soilMoisture: 50,
    lastUpdated: "30 mins ago",
  },
  {
    id: "6",
    name: "Zeta Grow Room",
    crop: "Strawberries",
    status: "active",
    temperature: 23,
    humidity: 62,
    soilMoisture: 57,
    lastUpdated: "8 mins ago",
  },
  {
    id: "7",
    name: "Eta Grow Room",
    crop: "Herbs Mix",
    status: "offline",
    temperature: 20,
    humidity: 40,
    soilMoisture: 25,
    lastUpdated: "4 hrs ago",
  },
  {
    id: "8",
    name: "Theta Grow Room",
    crop: "Kale",
    status: "active",
    temperature: 25,
    humidity: 68,
    soilMoisture: 62,
    lastUpdated: "3 mins ago",
  },
];

function computeStats(rooms) {
  const total = rooms.length;
  const active = rooms.filter((r) => r.status === "active").length;
  const offline = rooms.filter((r) => r.status === "offline").length;
  const avgTemp =
    total > 0
      ? (rooms.reduce((sum, r) => sum + r.temperature, 0) / total).toFixed(1)
      : 0;
  return { total, active, offline, avgTemp: `${avgTemp}°C` };
}

export default function GrowRooms() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const filteredRooms = useMemo(() => {
    return DUMMY_ROOMS.filter((room) => {
      const matchesSearch =
        room.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        room.crop.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter =
        filterStatus === "all" || room.status === filterStatus;
      return matchesSearch && matchesFilter;
    });
  }, [searchQuery, filterStatus]);

  const stats = useMemo(() => computeStats(DUMMY_ROOMS), []);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
              <Leaf className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Grow Rooms</h1>
              <p className="text-sm text-gray-500 mt-0.5">
                Monitor and manage all your cultivation spaces
              </p>
            </div>
          </div>
          <button className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold px-4 py-2.5 rounded-lg shadow-sm transition-all duration-200 hover:shadow-md active:scale-95">
            <Plus className="w-4 h-4" />
            Add Room
          </button>
        </div>

        {/* Search & Filter Row */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <GrowRoomSearch value={searchQuery} onChange={setSearchQuery} />
          <GrowRoomFilter value={filterStatus} onChange={setFilterStatus} />
        </div>

        {/* Statistics Cards */}
        <GrowRoomStats stats={stats} />

        {/* Results Count */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-gray-500">
            Showing{" "}
            <span className="font-semibold text-gray-700">{filteredRooms.length}</span>{" "}
            of{" "}
            <span className="font-semibold text-gray-700">{DUMMY_ROOMS.length}</span>{" "}
            rooms
          </p>
          {(searchQuery || filterStatus !== "all") && (
            <button
              onClick={() => {
                setSearchQuery("");
                setFilterStatus("all");
              }}
              className="text-xs text-green-600 hover:text-green-800 font-medium transition-colors"
            >
              Clear filters
            </button>
          )}
        </div>

        {/* Room Grid */}
        <GrowRoomGrid
          rooms={filteredRooms}
          searchQuery={searchQuery}
          filterStatus={filterStatus}
        />
      </div>
    </div>
  );
}
