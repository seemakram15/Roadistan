import { NextResponse } from "next/server";
import { City, Country } from "country-state-city";

type CityRecord = {
  key: string;
  label: string;
  country: string;
};

let cachedCities: CityRecord[] | null = null;

function getCities() {
  if (cachedCities) return cachedCities;

  const countryNames = new Map(
    Country.getAllCountries().map((country) => [country.isoCode, country.name] as const),
  );

  const unique = new Map<string, CityRecord>();

  City.getAllCities()
    .filter((item) => typeof item?.name === "string" && typeof item?.countryCode === "string")
    .forEach((item) => {
      const key = [
        item.countryCode,
        item.stateCode ?? "",
        item.name,
        item.latitude ?? "",
        item.longitude ?? "",
      ].join("|");

      if (!unique.has(key)) {
        unique.set(key, {
          key,
          label: item.name as string,
          country: countryNames.get(item.countryCode as string) ?? item.countryCode,
        });
      }
    });

  cachedCities = [...unique.values()].sort((a, b) => a.label.localeCompare(b.label) || a.country.localeCompare(b.country));

  return cachedCities;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("query")?.trim().toLowerCase() ?? "";
  const source = getCities();

  const matches = query
    ? source
        .filter((item) => {
          return (
            item.label.toLowerCase().includes(query) ||
            item.country.toLowerCase().includes(query) ||
            `${item.label}, ${item.country}`.toLowerCase().includes(query)
          );
        })
        .slice(0, 12)
    : source.slice(0, 12);

  return NextResponse.json({ cities: matches });
}
