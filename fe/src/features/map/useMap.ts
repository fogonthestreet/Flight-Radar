import { Map } from "maplibre-gl";
import { mapService } from "@features/map/MapService";

export const useMap = () => {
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