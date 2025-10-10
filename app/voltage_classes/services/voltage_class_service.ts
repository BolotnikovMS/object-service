import { IQueryParams } from '#shared/interfaces/query_params'
import { INewVoltageClass, IUpdVoltageClass } from '#voltage_classes/interfaces/voltage_class'
import VoltageClass from '#voltage_classes/models/voltage_class'

export class VoltageClassService {
  static async findAll(filters: IQueryParams) {
    const { page, limit, sort, order } = filters
    const voltageClasses = await VoltageClass.query()
      .if(sort && order, (query) => query.orderBy(sort!, order))
      .paginate(page!, limit)

    return voltageClasses
  }

  static async findById(id: number): Promise<VoltageClass> {
    const voltageClass = await VoltageClass.findOrFail(id)

    return voltageClass
  }

  static async create(data: INewVoltageClass): Promise<VoltageClass> {
    const voltageClass = await VoltageClass.create(data)

    return voltageClass
  }

  static async update(id: number, data: IUpdVoltageClass): Promise<VoltageClass> {
    const voltageClass = await VoltageClass.findOrFail(id)
    const updVoltageClass = await voltageClass.merge(data).save()

    return updVoltageClass
  }

  static async delete(id: number): Promise<void> {
    const voltageClass = await VoltageClass.findOrFail(id)

    await voltageClass.delete()

    return
  }
}
