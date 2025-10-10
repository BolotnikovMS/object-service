import { IQueryParams } from '#shared/interfaces/query_params'
import { INewSubstation, IUpdSubstation } from '#substations/interfaces/substation'
import Substation from '#substations/models/substation'

export class SubstationService {
  static async findAll(filters: IQueryParams) {
    const { page, limit, sort = 'name', order = 'asc', search } = filters
    const substations = await Substation.query()
      .if(search, (query) => query.whereILike('name', `%${search!}%`))
      .if(sort && limit, (query) => query.orderBy(sort!, order))
      .preload('voltage_class')
      .preload('object_type')
      .paginate(page!, limit)

    return substations
  }

  static async findById(id: number): Promise<Substation> {
    const substation = await Substation.findOrFail(id)

    return substation
  }

  static async create(data: INewSubstation): Promise<Substation> {
    const substation = await Substation.create(data)

    return substation
  }

  static async update(id: number, data: IUpdSubstation): Promise<Substation> {
    const substation = await Substation.findOrFail(id)
    const updSubstation = await substation.merge(data).save()

    return updSubstation
  }

  static async delete(id: number): Promise<void> {
    const substation = await Substation.findOrFail(id)

    await substation.delete()

    return
  }
}
