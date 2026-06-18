export interface ViewState<T> {
  loading: boolean;
  data: T | null;
  error: string | null;
}