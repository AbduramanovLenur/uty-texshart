import type { TMapTileType } from './map-type';
import type { TMapLayerFilters } from './layer-filters';

export interface IState {
  tileType: TMapTileType;
  selectedRegion?: string;
  layerFilters: TMapLayerFilters;
}
