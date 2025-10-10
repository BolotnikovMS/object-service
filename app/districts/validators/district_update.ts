import vine from '@vinejs/vine'

export const updateDistrictValidator = vine.compile(
  vine.object({
    updatedUserId: vine.number({ strict: true }).positive().withoutDecimals().min(1),
    name: vine.string().trim().minLength(2).maxLength(60).escape(),
    shortName: vine.string().trim().minLength(2).maxLength(30).escape(),
  })
)
