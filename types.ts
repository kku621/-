
export interface WeightRow {
  id: string;
  category: string;
  subCategory: string;
  weight: number | null;
  unitWeight: number | null;
}

export interface CalculationResult {
  totalInitialWeight: number;
  totalCalculatedWeight: number;
  loss: number;
  lossRatio: number;
  eaCount: number;
}
