// app/api/payment-methods/route.ts
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const res = await fetch(
      "https://mocki.io/v1/3a4f61c6-1f5b-4cf1-a8bb-eb733def9bc5",
      {
        headers: { "Content-Type": "application/json" },
        cache: "no-store", // disable caching
      }
    );

    if (!res.ok) {
      return NextResponse.json({ error: "Failed to fetch" }, { status: 500 });
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error:unknown) {
    console.log(error)
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
