import { NextResponse } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

const CITY_COORDS: Record<string, { name: string; lat: number; lon: number }> = {
  shimla: { name: "Jubbal / Shimla, Himachal Pradesh", lat: 31.1048, lon: 77.1734 },
  sonipat: { name: "Sonipat, Haryana", lat: 28.9931, lon: 77.0151 },
  kullu: { name: "Kullu, Himachal Pradesh", lat: 31.9579, lon: 77.1095 },
  kinnaur: { name: "Kinnaur, Himachal Pradesh", lat: 31.5892, lon: 78.2754 },
};

function describeWeatherCode(code: number): string {
  if (code === 0) return "Clear Sky";
  if (code <= 3) return "Partly Cloudy";
  if (code <= 48) return "Mist / Fog";
  if (code <= 67) return "Light Rain";
  if (code <= 77) return "Snow / Frost Risk";
  return "Showers";
}

export async function GET(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(`weather:${ip}`, 30, 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Weather rate limit reached. Please retry shortly." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } }
    );
  }

  const { searchParams } = new URL(request.url);
  const rawCity = (searchParams.get("city") || "Shimla").trim();
  const preset = CITY_COORDS[rawCity.toLowerCase()];

  let locationName = preset?.name || rawCity;
  let lat = preset?.lat ?? 31.1048;
  let lon = preset?.lon ?? 77.1734;

  try {
    if (!preset) {
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(rawCity)}&count=1&country=IN`,
        { next: { revalidate: 3600 } }
      );
      if (geoRes.ok) {
        const geo = await geoRes.json();
        const first = geo?.results?.[0];
        if (first) {
          lat = first.latitude;
          lon = first.longitude;
          locationName = `${first.name}, ${first.admin1 || "India"}`;
        }
      }
    }

    const weatherRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Asia%2FKolkata`,
      { next: { revalidate: 900 } }
    );

    if (!weatherRes.ok) {
      throw new Error("Open-Meteo unavailable");
    }

    const json = await weatherRes.json();
    const daily = (json.daily?.time || []).slice(0, 7).map((date: string, i: number) => ({
      date,
      maxTemp: json.daily.temperature_2m_max[i],
      minTemp: json.daily.temperature_2m_min[i],
      precipProb: json.daily.precipitation_probability_max[i] ?? 0,
    }));

    return NextResponse.json({
      location: locationName,
      updatedAt: new Date().toISOString(),
      fallback: false,
      current: {
        temperature: json.current?.temperature_2m ?? 20,
        windSpeed: json.current?.wind_speed_10m ?? 6,
        humidity: json.current?.relative_humidity_2m ?? 58,
        condition: describeWeatherCode(json.current?.weather_code ?? 1),
      },
      daily,
    });
  } catch {
    return NextResponse.json({
      location: locationName,
      updatedAt: new Date().toISOString(),
      fallback: true,
      current: {
        temperature: 19,
        windSpeed: 7,
        humidity: 60,
        condition: "Partly Cloudy",
      },
      daily: [
        { date: "Day 1", maxTemp: 21, minTemp: 11, precipProb: 10 },
        { date: "Day 2", maxTemp: 22, minTemp: 12, precipProb: 15 },
        { date: "Day 3", maxTemp: 20, minTemp: 10, precipProb: 25 },
        { date: "Day 4", maxTemp: 19, minTemp: 9, precipProb: 30 },
        { date: "Day 5", maxTemp: 21, minTemp: 11, precipProb: 10 },
        { date: "Day 6", maxTemp: 22, minTemp: 12, precipProb: 5 },
        { date: "Day 7", maxTemp: 23, minTemp: 12, precipProb: 10 },
      ],
    });
  }
}
