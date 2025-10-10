import { urlParamIdValidator } from '#shared/validators/params'
import { Infer } from '@vinejs/vine/types'

export type TUrlParamId = Infer<typeof urlParamIdValidator>
