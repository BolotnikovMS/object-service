import { apiV1 } from '#shared/constants/index'
import { IQueryParams } from '#shared/interfaces/query_params'
import { TUrlParamId } from '#shared/types/params'
import { urlParamIdValidator } from '#shared/validators/params'
import { queryParamsValidator } from '#shared/validators/query_params'
import VoltageClassDto from '#voltage_classes/dtos/voltage_class'
import { VoltageClassService } from '#voltage_classes/services/voltage_class_service'
import { createVoltageClassValidator } from '#voltage_classes/validators/voltage_classes_create'
import { updateVoltageClassValidator } from '#voltage_classes/validators/voltage_classes_update'
import { Delete, Get, Group, Patch, Post } from '@adonisjs-community/girouette'
import type { HttpContext } from '@adonisjs/core/http'

@Group({ name: 'voltage.classes', prefix: `${apiV1}/voltage-classes` })
export default class VoltageClassesController {
  @Get('/')
  async index({ request, response }: HttpContext) {
    const filters = request.qs() as IQueryParams
    const validatedFilters = await queryParamsValidator.validate(filters)
    const data = await VoltageClassService.findAll(validatedFilters)
    const voltageClasses = VoltageClassDto.fromPaginator(data)

    return response.status(200).json(voltageClasses)
  }

  @Get('/:id')
  async getVoltageClassById({ response, params }: HttpContext) {
    const { id }: TUrlParamId = await urlParamIdValidator.validate(params)
    const data = await VoltageClassService.findById(id)
    const voltageClass = new VoltageClassDto(data)

    return response.status(200).json(voltageClass)
  }

  @Post('/')
  async store({ request, response }: HttpContext) {
    const validatedData = await request.validateUsing(createVoltageClassValidator)
    const voltageClass = await VoltageClassService.create(validatedData)

    return response.status(201).json(voltageClass)
  }

  @Patch('/:id')
  async update({ request, response, params }: HttpContext) {
    const { id }: TUrlParamId = await urlParamIdValidator.validate(params)
    const validatedData = await request.validateUsing(updateVoltageClassValidator)
    const updVoltageClass = await VoltageClassService.update(id, validatedData)

    return response.status(200).json(updVoltageClass)
  }

  @Delete('/:id')
  async destroy({ response, params }: HttpContext) {
    const { id }: TUrlParamId = await urlParamIdValidator.validate(params)

    await VoltageClassService.delete(id)

    return response.status(204)
  }
}
