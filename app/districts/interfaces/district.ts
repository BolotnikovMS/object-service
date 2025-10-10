/* eslint-disable @typescript-eslint/naming-convention */

interface IDistrict {
  name: string
  shortName: string
}

export interface INewDistrict extends IDistrict {
  createdUserId: number
  updatedUserId: number
}

export interface IUpdDistrict extends IDistrict {
  updatedUserId: number
}
