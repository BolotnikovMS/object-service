import { EOrders } from '#shared/enums/orders'

// eslint-disable-next-line @typescript-eslint/naming-convention
export interface IQueryParams {
  page?: number
  limit?: number
  sort?: string
  order?: EOrders
  search?: string
}
