import Substation from '#substations/models/substation'
import { BaseModelDto } from '@adocasts.com/dto/base'

export default class SubstationShortListDto extends BaseModelDto {
  declare id: number
  declare name: string

  constructor(substation: Substation) {
    super()

    this.id = substation.id
    this.name = substation.fullNameSubstation
  }
}
