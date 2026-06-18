import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'sortObject',
})
export class SortObjectPipe<T> implements PipeTransform {
  transform(value: T[], key: keyof T, ascending: boolean = true): T[] {
    if (typeof value !== 'object' || !key) return value;

    return value.sort((a, b) => {
      const aValue = typeof a[key] === 'string' ? (a[key] as string).toLowerCase() : a[key];
      const bValue = typeof b[key] === 'string' ? (b[key] as string).toLowerCase() : b[key];

      if (aValue < bValue) return ascending ? -1 : 1;
      if (aValue > bValue) return ascending ? 1 : -1;
      return 0;
    });
  }
}
