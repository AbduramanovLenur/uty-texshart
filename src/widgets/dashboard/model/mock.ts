import {
  NetworkTypes,
  type IApplicationPreview,
} from '@entities/application';

export const applications: IApplicationPreview[] = [
  {
    id: '1',
    code: 'AR-2026-000008',
    type: NetworkTypes.OIL_PIPELINE,
    title: 'Neft / neft mahsulotlari quvuri',
    subtitle: 'Samarkand-3-Kushbegi, 5230 km, 5pk',
    icon: '/images/test/oil.svg',
  },
  {
    id: '2',
    code: 'AR-2026-000009',
    type: NetworkTypes.POWER_LINE,
    title: 'Havo elektr uzatish liniyasi',
    subtitle: 'Samarkand-Bukhara, 120 km, 2pk',
    icon: '/images/test/oil.svg',
  },
  {
    id: '3',
    code: 'AR-2026-000012',
    type: NetworkTypes.FIBER_OPTIC,
    title: 'Optik tolali aloqa kabeli',
    subtitle: 'Tashkent-Khiva, 600 km, 1pk',
    icon: '/images/test/oil.svg',
  },
  {
    id: '4',
    code: 'AR-2026-000010',
    type: NetworkTypes.GAS_PIPELINE,
    title: 'Gaz quvuri',
    subtitle: 'Tashkent-Samarkand, 300 km, 5pk',
    icon: '/images/test/oil.svg',
  },
  {
    id: '5',
    code: 'AR-2026-000011',
    type: NetworkTypes.SEWAGE_PIPELINE,
    title: 'Kanalizatsiya quvuri',
    subtitle: 'Bukhara-Nukus, 540 km, 4pk',
    icon: '/images/test/oil.svg',
  },
  {
    id: '6',
    code: 'AR-2026-000011',
    type: NetworkTypes.OIL_PIPELINE,
    title: 'Neft / neft mahsulotlari quvuri',
    subtitle: 'Samarkand-3-Kushbegi, 5230 km, 5pk',
    icon: '/images/test/oil.svg',
  },
];
