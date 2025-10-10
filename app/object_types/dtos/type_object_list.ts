import ObjectType from '#object_types/models/object_type'
import { BaseModelDto } from '@adocasts.com/dto/base'

export default class ObjectTypeListDto extends BaseModelDto {
  declare id: number
  declare name: string

  constructor(objectType: ObjectType) {
    super()

    this.id = objectType.id
    this.name = objectType.name
  }
}
