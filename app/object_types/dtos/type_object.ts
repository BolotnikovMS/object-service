import ObjectType from '#object_types/models/object_type'
import { BaseDto } from '@adocasts.com/dto/base'

export default class ObjectTypeDto extends BaseDto {
  declare id: number
  declare name: string
  declare shortName: string

  constructor(objectType: ObjectType) {
    super()

    this.id = objectType.id
    this.name = objectType.name
    this.shortName = objectType.shortName
  }
}
