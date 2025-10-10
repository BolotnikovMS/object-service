import vine from '@vinejs/vine'

export const updateVoltageClassValidator = vine.compile(
  vine.object({
    updatedUserId: vine.number({ strict: true }).positive().withoutDecimals().min(1),
    name: vine.string().trim().minLength(2).maxLength(40).escape(),
  })
)
