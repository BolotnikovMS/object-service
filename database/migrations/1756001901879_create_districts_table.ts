import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'districts'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')
      table.integer('created_user_id', 11).notNullable()
      table.integer('updated_user_id', 11).notNullable()
      table.string('name', 60).notNullable()
      table.string('short_name', 30).notNullable()
      table.string('slug', 110).nullable()
      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
