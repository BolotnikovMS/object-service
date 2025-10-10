/* eslint-disable @typescript-eslint/naming-convention */

interface ISubstation {
  districtId: number
  voltageClassId: number
  objectTypeId: number
  name: string
  rdu: boolean
  note?: string | null
  active: boolean
}

export interface INewSubstation extends ISubstation {
  createdUserId: number
  updatedUserId: number
}

export interface IUpdSubstation extends ISubstation {
  updatedUserId: number
}
