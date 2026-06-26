import { Leaf, Search } from "lucide-react";

export default function EmptyState({ searchQuery, filterStatus }) {
  const hasFilters = searchQuery || filterStatus !== "all";

  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-4">
        {hasFilters ? (
          <Search className="w-9 h-9 text-green-400" />
        ) : (
          <Leaf className="w-9 h-9 text-green-400" />
        )}
      </div>
      <h3 className="text-lg font-semibold text-gray-700 mb-1">
        {hasFilters ? "No rooms found" : "No grow rooms yet"}
      </h3>
      <p className="text-sm text-gray-400 max-w-xs">
        {hasFilters
          ? "Try adjusting your search or filter criteria to find what you're looking for."
          : "Add your first grow room to start monitoring your crops."}
      </p>
    </div>
  );
}
