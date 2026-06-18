export interface BreadcrumbItem {
  label: string;
  url: string | null;
  params?: string[],
  queryParams?: Record<string, string>
}