import Substation from '#substations/models/substation'
import { slugify } from '@adonisjs/lucid-slugify'
import { BaseModel, column, hasMany } from '@adonisjs/lucid/orm'
import type { HasMany } from '@adonisjs/lucid/types/relations'
import { ApiProperty } from '@foadonis/openapi/decorators'
import { DateTime } from 'luxon'

export default class District extends BaseModel {
  @ApiProperty()
  @column({ isPrimary: true })
  declare id: number

  @ApiProperty()
  @column()
  declare createdUserId: number

  @ApiProperty()
  @column()
  declare updatedUserId: number

  @ApiProperty()
  @column()
  declare name: string

  @ApiProperty()
  @column()
  declare shortName: string

  @ApiProperty({ type: () => null, required: false })
  @column()
  @slugify({
    strategy: 'shortId',
    fields: ['name'],
  })
  declare slug: string | null

  @ApiProperty()
  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @ApiProperty()
  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @hasMany(() => Substation)
  declare substations: HasMany<typeof Substation>
}
