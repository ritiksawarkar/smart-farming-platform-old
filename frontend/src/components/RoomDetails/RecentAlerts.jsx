import { AlertTriangle, Info, CheckCircle, Clock } from "lucide-react";

const SEVERITY_CONFIG = {
  critical: {
    badge: "bg-red-100 text-red-700 border-red-200",
    icon: AlertTriangle,
    iconColor: "text-red-500",
    dot: "bg-red-500",
  },
  warning: {
    badge: "bg-yellow-100 text-yellow-700 border-yellow-200",
    icon: AlertTriangle,
    iconColor: "text-yellow-500",
    dot: "bg-yellow-500",
  },
  info: {
    badge: "bg-blue-100 text-blue-700 border-blue-200",
    icon: Info,
    iconColor: "text-blue-500",
    dot: "bg-blue-400",
  },
};

const STATUS_CONFIG = {
  resolved: "bg-green-100 text-green-700",
  active: "bg-red-100 text-red-700",
  acknowledged: "bg-yellow-100 text-yellow-700",
};

export default function RecentAlerts({ alerts }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-base font-semibold text-gray-800">Recent Alerts</h2>
        <span className="text-xs text-gray-400">{alerts.length} total</span>
      </div>
      <div className="space-y-3">
        {alerts.map((alert) => {
          const sev = SEVERITY_CONFIG[alert.severity] || SEVERITY_CONFIG.info;
          const SevIcon = sev.icon;
          return (
            <div
              key={alert.id}
              className="flex items-start gap-3 p-3 rounded-lg border border-gray-100 bg-gray-50 hover:bg-white hover:shadow-sm transition-all"
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${sev.badge} border`}>
                <SevIcon className={`w-4 h-4 ${sev.iconColor}`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-medium text-gray-700 truncate">{alert.title}</p>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full flex-shrink-0 ${STATUS_CONFIG[alert.status] || "bg-gray-100 text-gray-600"}`}>
                    {alert.status.charAt(0).toUpperCase() + alert.status.slice(1)}
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <Clock className="w-3 h-3 text-gray-300" />
                  <span className="text-xs text-gray-400">{alert.time}</span>
                  <span className={`text-xs font-medium px-1.5 py-0.5 rounded border ${sev.badge}`}>
                    {alert.severity}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
