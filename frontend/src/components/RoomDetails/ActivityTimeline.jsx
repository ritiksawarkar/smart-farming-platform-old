import { Droplets, Thermometer, Lightbulb, CheckCircle } from "lucide-react";

const ICON_MAP = {
  Droplets,
  Thermometer,
  Lightbulb,
  CheckCircle,
};

const TYPE_STYLES = {
  pump: { bg: "bg-blue-100", iconColor: "text-blue-600", icon: "Droplets" },
  temperature: { bg: "bg-orange-100", iconColor: "text-orange-500", icon: "Thermometer" },
  light: { bg: "bg-yellow-100", iconColor: "text-yellow-600", icon: "Lightbulb" },
  status: { bg: "bg-green-100", iconColor: "text-green-600", icon: "CheckCircle" },
};

export default function ActivityTimeline({ activities }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h2 className="text-base font-semibold text-gray-800 mb-5">Activity Timeline</h2>
      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-4 top-2 bottom-2 w-px bg-gray-100" />
        <div className="space-y-4">
          {activities.map((activity, idx) => {
            const typeStyle = TYPE_STYLES[activity.type] || TYPE_STYLES.status;
            const Icon = ICON_MAP[typeStyle.icon];
            return (
              <div key={idx} className="flex gap-4 items-start">
                <div
                  className={`relative z-10 w-8 h-8 rounded-full ${typeStyle.bg} flex items-center justify-center flex-shrink-0`}
                >
                  <Icon className={`w-4 h-4 ${typeStyle.iconColor}`} />
                </div>
                <div className="flex-1 pb-4">
                  <p className="text-sm font-medium text-gray-700">{activity.event}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{activity.time}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
