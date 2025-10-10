import Substation from '#substations/models/substation'
import { BaseDto } from '@adocasts.com/dto/base'

export default class SubstationDto extends BaseDto {
  declare id: number
  declare districtId: number
  declare voltageClassId: number
  declare objectTypeId: number
  declare name: string
  declare rdu: boolean
  declare note: string | null
  declare active: boolean

  constructor(substation: Substation) {
    super()

    this.id = substation.id
    this.districtId = substation.id
    this.voltageClassId = substation.voltageClassId
    this.objectTypeId = substation.objectTypeId
    this.name = substation.name
    this.rdu = substation.rdu
    this.note = substation.note
    this.active = substation.active
  }
}
