import VoltageClass from '#voltage_classes/models/voltage_class'
import { BaseModelDto } from '@adocasts.com/dto/base'

export default class VoltageClassDto extends BaseModelDto {
  declare id: number
  declare name: string

  constructor(voltageClass: VoltageClass) {
    super()

    this.id = voltageClass.id
    this.name = voltageClass.name
  }
}
