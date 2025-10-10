/* eslint-disable @typescript-eslint/naming-convention */
interface IVoltageClass {
  name: string
}

export interface INewVoltageClass extends IVoltageClass {
  createdUserId: number
  updatedUserId: number
}

export interface IUpdVoltageClass extends IVoltageClass {
  updatedUserId: number
}
