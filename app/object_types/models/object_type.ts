import Substation from '#substations/models/substation'
import { slugify } from '@adonisjs/lucid-slugify'
import { BaseModel, column, hasMany } from '@adonisjs/lucid/orm'
import type { HasMany } from '@adonisjs/lucid/types/relations'
import { DateTime } from 'luxon'

export default class ObjectType extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare createdUserId: number

  @column()
  declare updatedUserId: number

  @column()
  declare name: string

  @column()
  declare shortName: string

  @column()
  @slugify({
    strategy: 'shortId',
    fields: ['name'],
  })
  declare slug: string | null

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @hasMany(() => Substation)
  declare substations: HasMany<typeof Substation>
}
