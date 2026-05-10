import { NextRequest, NextResponse } from "next/server";
import { weatherRepository } from "@/lib/container";

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q") ?? "";

  if (query.length < 2) {
    return NextResponse.json([]);
  }

  try {
    const locations = await weatherRepository.searchLocations(query);
    return NextResponse.json(locations);
  } catch (error) {
    console.error("Failed to search locations:", error);
    return NextResponse.json(
      { error: "Failed to search locations" },
      { status: 502 }
    );
  }
}
