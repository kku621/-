
import { WeightRow } from './types';

export const INITIAL_ROWS: WeightRow[] = [
  { id: '1', category: '분골', subCategory: '팁', weight: 1.023, unitWeight: null },
  { id: '2', category: '분골', subCategory: '교질', weight: 1.200, unitWeight: null },
  { id: '3', category: '분골', subCategory: '분골', weight: 0, unitWeight: null },
  { id: '4', category: '분골', subCategory: '가지', weight: 0, unitWeight: null },
  { id: '5', category: '분골', subCategory: '파용', weight: 0, unitWeight: null },
  { id: '6', category: '상대', subCategory: '상대', weight: 1.003, unitWeight: null },
  { id: '7', category: '상대', subCategory: '가지', weight: 0, unitWeight: null },
  { id: '8', category: '중대', subCategory: '중대', weight: 0, unitWeight: null },
  { id: '9', category: '중대', subCategory: '가지', weight: 0, unitWeight: null },
  { id: '10', category: '하대', subCategory: '하대', weight: 0, unitWeight: null },
  { id: '11', category: '파용', subCategory: '파용', weight: 0, unitWeight: null },
];

export const NYANG_TO_KG = 0.0375;
export const TWO_NYANG_KG = NYANG_TO_KG * 2; // 0.075kg
