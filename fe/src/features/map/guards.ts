import type { GeoJSONSource, Source } from "maplibre-gl";

export function isGeoJSONSource(source: Source | undefined): source is GeoJSONSource {
  return !!source && source.type === "geojson";
};
