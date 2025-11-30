
export type PaginationType<T> = {
  data: T[]
  currentPage: number
  totalItem: number
  sizePerPage: number
}
