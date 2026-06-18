export interface FilterOption {
  label: string;
  value: string | number | boolean;
  count?: number;
  disabled?: boolean;
}

export type FilterObject =
  | {
      type: 'range';
      key: string;
      label: string;
      order: number;
      value: { min: number; max: number };
    }
  | {
      type: 'select' | 'multi-select' | 'boolean';
      key: string;
      label: string;
      order: number;
      options: FilterOption[];
    };