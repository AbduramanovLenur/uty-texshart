import { MapLayerFilterKey } from '../constants/map-layer-filter-key';
import type { TMapLayerFilters } from '../types/layer-filters';

export const defaultMapLayerFilters: TMapLayerFilters = {
  [MapLayerFilterKey.RAILWAY_REGIONS]: true,
  [MapLayerFilterKey.REGIONS]: false,
  [MapLayerFilterKey.STATIONS]: true,
};
