import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filterpipe',
  standalone: false,
})
export class FilterPipe implements PipeTransform {
  transform(items: any[], filters: { [key: string]: string }): any[] {
    if (!items) return [];
    if (!filters) return items;

    const activeFilters = Object.keys(filters).filter(
      key => filters[key] && filters[key].trim() !== ''
    );

    if (activeFilters.length === 0) return items;

    return items.filter(item =>
      activeFilters.every(key =>
        String(item[key])
          .toLowerCase()
          .includes(filters[key].toLowerCase())
      )
    );
  }
}
