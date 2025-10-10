import District from '#districts/models/district'
import { BaseDto } from '@adocasts.com/dto/base'

export default class DistrictDto extends BaseDto {
  declare id: number
  declare name: string
  declare shortName: string

  constructor(district: District) {
    super()

    this.id = district.id
    this.name = district.name
    this.shortName = district.shortName
  }
}
