import District from '#districts/models/district'
import ObjectType from '#object_types/models/object_type'
import VoltageClass from '#voltage_classes/models/voltage_class'
import { slugify } from '@adonisjs/lucid-slugify'
import { BaseModel, belongsTo, column, computed } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import { DateTime } from 'luxon'

export default class Substation extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare createdUserId: number

  @column()
  declare updatedUserId: number

  @column()
  declare districtId: number

  @column()
  declare voltageClassId: number

  @column()
  declare objectTypeId: number

  @column()
  declare name: string

  @column()
  @slugify({
    strategy: 'shortId',
    fields: ['name'],
  })
  declare slug: string | null

  @column()
  declare rdu: boolean

  @column()
  declare note: string | null

  @column()
  declare active: boolean

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @computed()
  get fullNameSubstation() {
    return `${this.object_type?.shortName} ${this.voltage_class?.name} кВ ${this.name}`
  }

  @belongsTo(() => District)
  declare district: BelongsTo<typeof District>

  @belongsTo(() => VoltageClass, {
    localKey: 'id',
    foreignKey: 'voltageClassId',
  })
  declare voltage_class: BelongsTo<typeof VoltageClass>

  @belongsTo(() => ObjectType)
  declare object_type: BelongsTo<typeof ObjectType>
}
