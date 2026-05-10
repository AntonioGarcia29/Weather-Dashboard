import { NextRequest, NextResponse } from "next/server";
import { getCurrentWeather } from "@/lib/container";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const lat = parseFloat(searchParams.get("lat") ?? "");
  const lon = parseFloat(searchParams.get("lon") ?? "");

  if (isNaN(lat) || isNaN(lon)) {
    return NextResponse.json(
      { error: "lat and lon query parameters are required and must be numbers" },
      { status: 400 }
    );
  }

  try {
    const weather = await getCurrentWeather.execute(lat, lon);
    return NextResponse.json(weather);
  } catch (error) {
    console.error("Failed to fetch current weather:", error);
    return NextResponse.json(
      { error: "Failed to fetch weather data" },
      { status: 502 }
    );
  }
}
