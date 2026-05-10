import { NextRequest, NextResponse } from "next/server";
import { getHourlyForecast } from "@/lib/container";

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
    const hourly = await getHourlyForecast.execute(lat, lon);
    return NextResponse.json(hourly);
  } catch (error) {
    console.error("Failed to fetch hourly forecast:", error);
    return NextResponse.json(
      { error: "Failed to fetch hourly forecast data" },
      { status: 502 }
    );
  }
}
