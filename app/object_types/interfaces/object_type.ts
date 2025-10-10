/* eslint-disable @typescript-eslint/naming-convention */
interface IObjectType {
  name: string
  shortName: string
}

export interface INewObjectType extends IObjectType {
  createdUserId: number
  updatedUserId: number
}

export interface IUpdObjectType extends IObjectType {
  updatedUserId: number
}
