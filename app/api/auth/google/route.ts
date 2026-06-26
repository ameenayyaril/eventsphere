import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { User } from "@/models/User";
import { signToken } from "@/lib/auth";

export async function POST() {
  try {
    await connectDB();

    // Use a fixed mock Google user
    const email = "google-user@eventsphere.com";
    let user = await User.findOne({ email });

    if (!user) {
      // Create user if not exists
      user = await User.create({
        name: "Google User",
        email,
        password: "google-mock-password-12345", // dummy password since it's oauth
        role: "client",
      });
    }

    const token = signToken({ id: user._id, role: user.role, name: user.name });

    const response = NextResponse.json(
      { message: "Logged in via Google successfully", user: { id: user._id, name: user.name, role: user.role } },
      { status: 200 }
    );

    response.cookies.set({
      name: "eventsphere_token",
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24, // 1 day
    });

    return response;
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
