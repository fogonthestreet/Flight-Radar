import { useEffect } from "react";
import {
  GeoJSONSource,
  type AddLayerObject,
  type SourceSpecification,
} from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { usePlanesStore } from "@features/planes/store";
import { useMap } from "@features/map/useMap";
import { isGeoJSONSource } from "@features/map/guards";

const source = "planes";
const sourceSpecification: SourceSpecification = {
  type: "geojson",
  data: {
    type: "FeatureCollection",
    features: [],
  },
};

const layerObject: AddLayerObject = {
  id: "planes-layer",
  type: "circle",
  source,
  paint: {
    "circle-radius": 10,
    "circle-color": ["get", "color"],
  },
};

export const usePlanes = () => {
  const { mapService } = useMap();

  useEffect(() => {
    const unsubscribe = usePlanesStore.subscribe((state) => {
      const map = mapService.getMap();

      if (!map) return;

      const mapSource: GeoJSONSource | undefined = map.getSource(source);

      if (!isGeoJSONSource(mapSource)) return;

      mapSource.setData({
        type: "FeatureCollection",
        features: Object.values(state.planes).map(
          ({ longitude, latitude, id, altitude, color }) => ({
            type: "Feature",
            geometry: {
              type: "Point",
              coordinates: [longitude, latitude],
            },
            properties: {
              id,
              altitude,
              color,
            },
          }),
        ),
      });
    });

    return () => unsubscribe();
  }, [mapService]);

  return {
    source,
    sourceSpecification,
    layerObject,
  };
};
