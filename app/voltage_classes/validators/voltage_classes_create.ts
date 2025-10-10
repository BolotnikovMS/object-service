import vine from '@vinejs/vine'

export const createVoltageClassValidator = vine.compile(
  vine.object({
    createdUserId: vine.number({ strict: true }).positive().withoutDecimals().min(1),
    updatedUserId: vine.number({ strict: true }).positive().withoutDecimals().min(1),
    name: vine.string().trim().minLength(2).maxLength(40).escape(),
  })
)
