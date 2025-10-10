import vine from '@vinejs/vine'

export const createSubstationValidator = vine.compile(
  vine.object({
    createdUserId: vine.number({ strict: true }).positive().withoutDecimals().min(1),
    updatedUserId: vine.number({ strict: true }).positive().withoutDecimals().min(1),
    districtId: vine
      .number({ strict: true })
      .positive()
      .withoutDecimals()
      .min(1)
      .exists({ table: 'districts', column: 'id' }),
    voltageClassId: vine
      .number({ strict: true })
      .positive()
      .withoutDecimals()
      .min(1)
      .exists({ table: 'voltage_classes', column: 'id' }),
    objectTypeId: vine
      .number({ strict: true })
      .positive()
      .withoutDecimals()
      .min(1)
      .exists({ table: 'object_types', column: 'id' }),
    name: vine.string().trim().minLength(2).maxLength(55).escape(),
    rdu: vine.boolean(),
    note: vine.string().minLength(2).maxLength(1000).escape().optional(),
    active: vine.boolean(),
  })
)
