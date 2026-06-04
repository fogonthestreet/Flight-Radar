import { useEffect, useEffectEvent, useRef } from "react";
import {
  Map,
  type AddLayerObject,
  type SourceSpecification,
} from "maplibre-gl";
import { useMap } from "@features/map/useMap";
import "maplibre-gl/dist/maplibre-gl.css";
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
  const { mapService } = useMap();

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
  });

  useEffect(() => {
    if (!mapContainerRef.current) return;

    const mapInstance = new Map({
      container: mapContainerRef.current,
      style: "https://demotiles.maplibre.org/style.json",
    });

    mapService.setMap(mapInstance);

    mapInstance.on("load", () => {
      handleLoad(mapInstance);
    });

    return () => {
      mapInstance.remove();
      mapService.destructMap();
    };
  }, [mapService]);

  return <div ref={mapContainerRef} className={style.map} />;
};
