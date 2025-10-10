import { apiV1 } from '#shared/constants/index'
import { IQueryParams } from '#shared/interfaces/query_params'
import { TUrlParamId } from '#shared/types/params'
import { urlParamIdValidator } from '#shared/validators/params'
import { queryParamsValidator } from '#shared/validators/query_params'
import SubstationDto from '#substations/dtos/substation'
import SubstationShortListDto from '#substations/dtos/substation_short_list'
import { SubstationService } from '#substations/services/substation_service'
import { createSubstationValidator } from '#substations/validators/substation_create'
import { updateSubstationValidator } from '#substations/validators/substation_update'
import { Delete, Get, Group, Patch, Post } from '@adonisjs-community/girouette'
import type { HttpContext } from '@adonisjs/core/http'

@Group({ name: 'substations', prefix: `${apiV1}/substations` })
export default class SubstationsController {
  @Get('/')
  async index({ request, response }: HttpContext) {
    const filters = request.qs() as IQueryParams
    const validatedFilters = await queryParamsValidator.validate(filters)
    const data = await SubstationService.findAll(validatedFilters)
    const substations = SubstationShortListDto.fromPaginator(data)

    return response.status(200).json(substations)
  }

  @Get('/:id')
  async getSubstationById({ response, params }: HttpContext) {
    const { id }: TUrlParamId = await urlParamIdValidator.validate(params)
    const data = await SubstationService.findById(id)
    const substation = new SubstationDto(data)

    return response.status(200).json(substation)
  }

  @Post('/')
  async store({ request, response }: HttpContext) {
    const validatedData = await request.validateUsing(createSubstationValidator)
    const substation = await SubstationService.create(validatedData)

    return response.status(201).json(substation)
  }

  @Patch('/:id')
  async update({ request, response, params }: HttpContext) {
    const { id }: TUrlParamId = await urlParamIdValidator.validate(params)
    const validatedData = await request.validateUsing(updateSubstationValidator)
    const updSubstation = await SubstationService.update(id, validatedData)

    return response.status(200).json(updSubstation)
  }

  @Delete('/:id')
  async destroy({ response, params }: HttpContext) {
    const { id }: TUrlParamId = await urlParamIdValidator.validate(params)

    await SubstationService.delete(id)

    return response.status(204)
  }
}
