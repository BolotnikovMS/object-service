import Substation from '#substations/models/substation'
import { BaseModelDto } from '@adocasts.com/dto/base'

export default class SubstationShortListDto extends BaseModelDto {
  declare id: number
  declare name: string
  declare objectType: string
  declare rdu: boolean

  constructor(substation: Substation) {
    super()

    this.id = substation.id
    this.name = substation.fullNameSubstation
    this.objectType = substation.object_type.name
    this.rdu = substation.rdu
  }
}
