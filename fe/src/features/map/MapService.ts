import { Map } from "maplibre-gl";

class MapService {
  private map: Map | null = null;

  destructMap() {
    this.map = null;
  }

  setMap(map: Map) {
    this.map = map;
  }

  getMap() {
    return this.map;
  }
}

export const mapService = new MapService();