import DistrictDto from '#districts/dtos/district'
import DistrictListDto from '#districts/dtos/district_list'
import District from '#districts/models/district'
import { DistrictService } from '#districts/services/district_service'
import { createDistrictValidator } from '#districts/validators/district_create'
import { updateDistrictValidator } from '#districts/validators/district_update'
import { apiV1 } from '#shared/constants/index'
import { IQueryParams } from '#shared/interfaces/query_params'
import { TUrlParamId } from '#shared/types/params'
import { urlParamIdValidator } from '#shared/validators/params'
import { queryParamsValidator } from '#shared/validators/query_params'
import { Delete, Get, Group, Patch, Post } from '@adonisjs-community/girouette'
import type { HttpContext } from '@adonisjs/core/http'
import { ApiOperation, ApiResponse } from '@foadonis/openapi/decorators'

@Group({ name: 'districts', prefix: `${apiV1}/districts` })
export default class DistrictsController {
  @ApiOperation({ summary: 'Список районов.' })
  @ApiResponse({ type: [District] })
  @Get('/')
  async index({ request, response }: HttpContext) {
    const filters = request.qs() as IQueryParams
    const validatedFilters = await queryParamsValidator.validate(filters)
    const data = await DistrictService.findAll(validatedFilters)
    const districts = DistrictListDto.fromPaginator(data)

    return response.status(200).json(districts)
  }

  @Get('/:id')
  async getDistrictById({ response, params }: HttpContext) {
    const { id }: TUrlParamId = await urlParamIdValidator.validate(params)
    const data = await DistrictService.findById(id)
    const district = new DistrictDto(data)

    return response.status(200).json(district)
  }

  // @Get('/:id/substations')
  // async getSubstations({ response, params }: HttpContext) {
  //   const { id }: TUrlParamId = await urlParamIdValidator.validate(params)

  //   return response.status(200)
  // }

  @Post('/')
  async store({ request, response }: HttpContext) {
    const validatedData = await request.validateUsing(createDistrictValidator)
    const district = await DistrictService.create(validatedData)

    return response.status(201).json(district)
  }

  @Patch('/:id')
  async update({ request, response, params }: HttpContext) {
    const { id }: TUrlParamId = await urlParamIdValidator.validate(params)
    const validatedData = await request.validateUsing(updateDistrictValidator)
    const updDistrict = await DistrictService.update(id, validatedData)

    return response.status(200).json(updDistrict)
  }

  @Delete('/:id')
  async destroy({ response, params }: HttpContext) {
    const { id }: TUrlParamId = await urlParamIdValidator.validate(params)

    await DistrictService.delete(id)

    return response.status(204)
  }
}
