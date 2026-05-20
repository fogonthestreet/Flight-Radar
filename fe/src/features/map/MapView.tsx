import { useEffect, useEffectEvent, useRef } from "react";
import {
  Map,
  type AddLayerObject,
  type SourceSpecification,
} from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { mapService } from "@features/map/MapService";
import { isGeoJSONSource } from "@features/map/guards";
import style from "@features/map/MapView.module.css";

type MapViewProps = {
  objectsForRender: Array<{
    source: string;
    sourceSpecification: SourceSpecification;
    layerObject: AddLayerObject;
  }>;
  onSelectObject: (id: string) => void;
};

export const MapView = ({ objectsForRender, onSelectObject }: MapViewProps) => {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const mapReadyRef = useRef(false);

  const onSelectObjectHandler = useEffectEvent((id: string) => {
    onSelectObject(id);
  });

  const handleLoad = useEffectEvent((mapInstance: maplibregl.Map) => {
    objectsForRender.forEach(({ source, sourceSpecification, layerObject }) => {
      if (!mapInstance.getSource(source)) {
        mapInstance.addSource(source, sourceSpecification);
      }

      if (!mapInstance.getLayer(layerObject.id)) {
        mapInstance.addLayer(layerObject);
      }

      mapInstance.on("click", layerObject.id, (e) => {
        const mapSource = mapInstance.getSource(source);

        if (e.features && isGeoJSONSource(mapSource)) {
          const [feature] = e.features;

          onSelectObjectHandler(feature.properties.id);
        }
      });

      mapInstance.on("mouseenter", layerObject.id, () => {
        mapInstance.getCanvas().style.cursor = "pointer";
      });

      mapInstance.on("mouseleave", layerObject.id, () => {
        mapInstance.getCanvas().style.cursor = "";
      });

      mapInstance.on("dblclick", (e) => {
        const features = mapInstance.queryRenderedFeatures(e.point);
        const clickedOnObject = features.some((f) =>
          objectsForRender.some((o) => o.layerObject.id === f.layer?.id),
        );
        if (clickedOnObject) {
          e.preventDefault();
        }
      });
    });

    mapReadyRef.current = true;
  });

  useEffect(() => {
    if (!mapContainerRef.current) return;

    const mapInstance = new Map({
      container: mapContainerRef.current,
      style: "https://demotiles.maplibre.org/style.json",
    });

    mapRef.current = mapInstance;
    mapService.setMap(mapInstance);

    mapInstance.on("load", () => {
      handleLoad(mapInstance);
    });

    return () => {
      mapInstance.remove();
      mapService.destructMap();
      mapRef.current = null;
      mapReadyRef.current = false;
    };
  }, []);

  return <div ref={mapContainerRef} className={style.map} />;
};
