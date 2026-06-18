import { Component, computed, input, output } from '@angular/core';
import { VariantSummary } from '../../models/product-details.model';

type AttrKey = keyof NonNullable<VariantSummary['attributes']>;

interface AttributeOption {
  key: AttrKey;
  label: string;
  value: string;
  available: boolean;
  selected: boolean;
}

interface AttributeGroup {
  key: AttrKey;
  label: string;
  isColor: boolean;
  options: AttributeOption[];
}

const LABELS: Record<AttrKey, string> = {
  color: 'Color',
  size: 'Size',
  storage: 'Storage',
  ram: 'RAM',
  flavor: 'Flavor',
  model: 'Model',
  format: 'Format',
  volume: 'Volume',
};

const COLOR_MAP: Record<string, string> = {
  black: '#111111',
  white: '#f5f5f5',
  gray: '#9ca3af',
  grey: '#9ca3af',
  red: '#dc2626',
  blue: '#2563eb',
  green: '#16a34a',
  yellow: '#facc15',
  orange: '#f97316',
  pink: '#ec4899',
  purple: '#7c3aed',
  brown: '#78350f',
  beige: '#e7d8b1',
  navy: '#1e3a8a',
  silver: '#c0c0c0',
  gold: '#d4af37',
};

@Component({
  standalone: true,
  selector: 'app-variant-selector',
  templateUrl: './variant-selector.html',
})
export class VariantSelector {
  readonly variants = input.required<VariantSummary[]>();
  readonly selectedSku = input.required<string>();
  readonly variantSelected = output<string>();

  protected readonly groups = computed<AttributeGroup[]>(() => {
    const variants = this.variants();
    const selected = variants.find((v) => v.sku === this.selectedSku()) ?? variants[0];
    if (!selected) return [];

    const keys = new Set<AttrKey>();
    for (const v of variants) {
      for (const k of Object.keys(v.attributes ?? {}) as AttrKey[]) {
        if (v.attributes?.[k]) keys.add(k);
      }
    }

    const groups: AttributeGroup[] = [];
    for (const key of keys) {
      const seen = new Map<string, AttributeOption>();
      for (const v of variants) {
        const value = v.attributes?.[key];
        if (!value) continue;

        const matchesOthers = (Array.from(keys) as AttrKey[])
          .filter((k) => k !== key)
          .every(
            (k) => !selected.attributes?.[k] || v.attributes?.[k] === selected.attributes?.[k],
          );

        const stockOk = this.hasStock(v);
        const available = matchesOthers && stockOk;

        if (!seen.has(value) || (available && !seen.get(value)!.available)) {
          seen.set(value, {
            key,
            label: LABELS[key] ?? key,
            value,
            available,
            selected: selected.attributes?.[key] === value,
          });
        }
      }
      groups.push({
        key,
        label: LABELS[key] ?? key,
        isColor: key === 'color',
        options: Array.from(seen.values()),
      });
    }
    return groups;
  });

  protected select(group: AttributeGroup, option: AttributeOption): void {
    if (!option.available || option.selected) return;
    const current = this.variants().find((v) => v.sku === this.selectedSku());
    const target = this.variants().find((v) => {
      if (v.attributes?.[group.key] !== option.value) return false;
      for (const g of this.groups()) {
        if (g.key === group.key) continue;
        if (current?.attributes?.[g.key] && v.attributes?.[g.key] !== current.attributes[g.key]) {
          return false;
        }
      }
      return this.hasStock(v);
    });
    const fallback = this.variants().find(
      (v) => v.attributes?.[group.key] === option.value && this.hasStock(v),
    );
    const next = target ?? fallback;
    if (next) this.variantSelected.emit(next.sku);
  }

  protected swatch(value: string): string {
    return COLOR_MAP[value.toLowerCase()] ?? value;
  }

  private hasStock(v: VariantSummary): boolean {
    if (v.inventory.type === 'single') return (v.inventory.stock ?? 0) > 0;
    return (v.inventory.sizes ?? []).some((s) => s.stock > 0);
  }
}
