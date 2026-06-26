import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Event } from "@/models/Event";
import { getUserFromCookie } from "@/lib/auth";

export async function GET(req: Request) {
  try {
    await connectDB();
    const url = new URL(req.url);
    const category = url.searchParams.get("category");
    
    let query = {};
    if (category && category !== "All") {
      query = { category };
    }

    const events = await Event.find(query).sort({ date: 1 });
    return NextResponse.json(events, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const user = await getUserFromCookie();
    if (!user || user.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized. Admin only." }, { status: 401 });
    }

    await connectDB();
    const body = await req.json();

    const newEvent = await Event.create(body);
    return NextResponse.json(newEvent, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
