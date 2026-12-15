import React from "react";
import { WeatherForecastSection } from "@/components/WeatherForecastSection";

export default function WeatherPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <WeatherForecastSection headingAs="h1" />
    </div>
  );
}
