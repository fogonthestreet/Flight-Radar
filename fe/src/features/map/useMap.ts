import { Map } from "maplibre-gl";
import { mapService } from "@features/map/MapService";

export const useMap = () => {
  mapService.getMap();

  const setMap = (instance: Map) => {
    mapService.setMap(instance);
  };

  const destructMap = () => {
    mapService.destructMap();
  };

  return {
    mapService,
    setMap,
    destructMap,
  };
};