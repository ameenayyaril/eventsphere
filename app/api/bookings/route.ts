import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Booking } from "@/models/Booking";
import { Event } from "@/models/Event";
import { getUserFromCookie } from "@/lib/auth";

export async function GET(req: Request) {
  try {
    const user = await getUserFromCookie();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    
    let bookings;
    if (user.role === "admin") {
      bookings = await Booking.find().populate("eventId").populate("userId", "name email").sort({ createdAt: -1 });
    } else {
      bookings = await Booking.find({ userId: user.id }).populate("eventId").sort({ createdAt: -1 });
    }

    return NextResponse.json(bookings, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const user = await getUserFromCookie();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const { eventId, ticketsCount } = await req.json();

    const event = await Event.findById(eventId);
    if (!event) {
      return NextResponse.json({ error: "Event not found" }, { status: 404 });
    }

    if (event.attendees + ticketsCount > event.capacity) {
      return NextResponse.json({ error: "Event is full or not enough tickets available" }, { status: 400 });
    }

    const totalPrice = event.price * ticketsCount;

    const newBooking = await Booking.create({
      userId: user.id,
      eventId,
      ticketsCount,
      totalPrice,
    });

    // Update attendees count
    event.attendees += ticketsCount;
    await event.save();

    return NextResponse.json(newBooking, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
