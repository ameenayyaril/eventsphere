import { Calendar, MapPin, Users } from "lucide-react";

export default function EventCard({ event }: any) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-5 hover:-translate-y-1 transition">

      <h3 className="text-xl font-semibold text-white">
        {event.title}
      </h3>

      <p className="text-sm text-slate-400 mt-1">
        {event.description}
      </p>

      <div className="mt-4 space-y-2 text-sm text-slate-300">

        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-red-400" />
          {event.location}
        </div>

        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-blue-400" />
          {event.date}
        </div>

        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 text-cyan-400" />
          {event.attendees} Attendees
        </div>

      </div>

      <button className="mt-5 w-full rounded-xl bg-gradient-to-r from-blue-600 to-red-500 py-2 text-white">
        Book Ticket - ₹{event.price}
      </button>

    </div>
  );
}