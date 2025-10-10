import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'substations'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')
      table.integer('created_user_id', 11).notNullable()
      table.integer('updated_user_id', 11).notNullable()
      table
        .integer('district_id', 11)
        .notNullable()
        .index()
        .unsigned()
        .references('id')
        .inTable('districts')
      table
        .integer('voltage_class_id', 11)
        .notNullable()
        .index()
        .unsigned()
        .references('id')
        .inTable('voltage_classes')
      table
        .integer('object_type_id', 11)
        .notNullable()
        .index()
        .unsigned()
        .references('id')
        .inTable('object_types')
      table.string('name', 55).notNullable()
      table.string('slug', 110).nullable()
      table.boolean('rdu').defaultTo(false)
      table.text('note').nullable()
      table.boolean('active').defaultTo(true)
      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
