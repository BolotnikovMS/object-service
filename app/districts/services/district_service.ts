import { INewDistrict, IUpdDistrict } from '#districts/interfaces/district'
import District from '#districts/models/district'
import { IQueryParams } from '#shared/interfaces/query_params'

export class DistrictService {
  static async findAll(filters: IQueryParams) {
    const { page, limit, sort = 'id', order = 'asc', search } = filters
    const district = await District.query()
      .if(search, (query) => query.whereILike('name', `%${search!}%`))
      .if(sort && order, (query) => query.orderBy(sort!, order))
      .paginate(page!, limit)

    return district
  }

  static async findById(id: number): Promise<District> {
    const district = await District.findOrFail(id)

    return district
  }

  static async create(data: INewDistrict): Promise<District> {
    const district = await District.create(data)

    return district
  }

  static async update(id: number, data: IUpdDistrict): Promise<District> {
    const district = await District.findOrFail(id)
    const updDistrict = await district.merge(data).save()

    return updDistrict
  }

  static async delete(id: number): Promise<void> {
    const district = await District.findOrFail(id)

    await district.delete()

    return
  }
}
