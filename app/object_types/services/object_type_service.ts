import { INewObjectType, IUpdObjectType } from '#object_types/interfaces/object_type'
import ObjectType from '#object_types/models/object_type'
import { IQueryParams } from '#shared/interfaces/query_params'

export class ObjectTypeService {
  static async findAll(filters: IQueryParams) {
    const { page, limit, sort = 'id', order = 'asc' } = filters
    const objectTypes = await ObjectType.query()
      .if(sort && order, (query) => query.orderBy(sort!, order))
      .paginate(page!, limit)

    return objectTypes
  }

  static async findById(id: number): Promise<ObjectType> {
    const objectType = await ObjectType.findOrFail(id)

    return objectType
  }

  static async create(data: INewObjectType): Promise<ObjectType> {
    const objectType = await ObjectType.create(data)

    return objectType
  }

  static async update(id: number, data: IUpdObjectType): Promise<ObjectType> {
    const objectType = await ObjectType.findOrFail(id)
    const updObjectType = await objectType.merge(data).save()

    return updObjectType
  }

  static async delete(id: number): Promise<void> {
    const objectType = await ObjectType.findOrFail(id)

    await objectType.delete()

    return
  }
}
