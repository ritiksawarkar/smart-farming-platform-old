import GrowRoomCard from "./GrowRoomCard";
import EmptyState from "./EmptyState";

export default function GrowRoomGrid({ rooms, searchQuery, filterStatus }) {
  if (rooms.length === 0) {
    return <EmptyState searchQuery={searchQuery} filterStatus={filterStatus} />;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      {rooms.map((room) => (
        <GrowRoomCard key={room.id} room={room} />
      ))}
    </div>
  );
}
