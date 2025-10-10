import District from '#districts/models/district'
import { BaseModelDto } from '@adocasts.com/dto/base'

export default class DistrictListDto extends BaseModelDto {
  declare id: number
  declare name: string

  constructor(district: District) {
    super()

    this.id = district.id
    this.name = district.name
  }
}
