import { UrlSegment, UrlMatchResult } from '@angular/router';

export function shopMatcher(segments: UrlSegment[]): UrlMatchResult | null {
  if (segments.length > 0 && segments[0].path === 'shop') {
    return {
      consumed: segments,
      posParams: {
        categoryPath: new UrlSegment(
          segments.slice(1).map(s => s.path).join('/'),
          {}
        ),
      },
    };
  }
  return null;
}