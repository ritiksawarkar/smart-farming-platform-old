import { Hash, Sprout, MapPin, LayoutGrid, Flower2, Calendar } from "lucide-react";

const INFO_ROWS = [
  { key: "id", label: "Room ID", icon: Hash },
  { key: "crop", label: "Crop", icon: Sprout },
  { key: "location", label: "Location", icon: MapPin },
  { key: "area", label: "Area", icon: LayoutGrid },
  { key: "plantCount", label: "Plant Count", icon: Flower2 },
  { key: "createdDate", label: "Created Date", icon: Calendar },
];

export default function RoomInformation({ info }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h2 className="text-base font-semibold text-gray-800 mb-5">Room Information</h2>
      <div className="space-y-3">
        {INFO_ROWS.map(({ key, label, icon: Icon }) => (
          <div
            key={key}
            className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0"
          >
            <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center flex-shrink-0">
              <Icon className="w-4 h-4 text-green-600" />
            </div>
            <div className="flex-1 flex items-center justify-between">
              <span className="text-sm text-gray-400">{label}</span>
              <span className="text-sm font-medium text-gray-700">{info[key]}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
