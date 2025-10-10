import vine from '@vinejs/vine'

export const createDistrictValidator = vine.compile(
  vine.object({
    createdUserId: vine.number({ strict: true }).positive().withoutDecimals().min(1),
    updatedUserId: vine.number({ strict: true }).positive().withoutDecimals().min(1),
    name: vine.string().trim().minLength(2).maxLength(60).escape(),
    shortName: vine.string().trim().minLength(2).maxLength(30).escape(),
  })
)
