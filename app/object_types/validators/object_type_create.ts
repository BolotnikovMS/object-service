import vine from '@vinejs/vine'

export const updateObjectTypeValidator = vine.compile(
  vine.object({
    updatedUserId: vine.number({ strict: true }).positive().withoutDecimals().min(1),
    name: vine.string().trim().minLength(2).maxLength(50).escape(),
    shortName: vine.string().trim().minLength(2).maxLength(25).escape(),
  })
)
