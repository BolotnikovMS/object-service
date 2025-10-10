import ObjectTypeDto from '#object_types/dtos/type_object'
import ObjectTypeListDto from '#object_types/dtos/type_object_list'
import { ObjectTypeService } from '#object_types/services/object_type_service'
import { updateObjectTypeValidator } from '#object_types/validators/object_type_create'
import { createObjectTypeValidator } from '#object_types/validators/object_type_update'
import { apiV1 } from '#shared/constants/index'
import { IQueryParams } from '#shared/interfaces/query_params'
import { TUrlParamId } from '#shared/types/params'
import { urlParamIdValidator } from '#shared/validators/params'
import { queryParamsValidator } from '#shared/validators/query_params'
import { Delete, Get, Group, Patch, Post } from '@adonisjs-community/girouette'
import type { HttpContext } from '@adonisjs/core/http'

@Group({ name: 'object-types', prefix: `${apiV1}/object-types` })
export default class ObjectTypesController {
  @Get('/')
  async index({ request, response }: HttpContext) {
    const filters = request.qs() as IQueryParams
    const validatedFilters = await queryParamsValidator.validate(filters)
    const data = await ObjectTypeService.findAll(validatedFilters)
    const objectTypes = ObjectTypeListDto.fromPaginator(data)

    return response.status(200).json(objectTypes)
  }

  @Get('/:id')
  async getTypeObjectById({ response, params }: HttpContext) {
    const { id }: TUrlParamId = await urlParamIdValidator.validate(params)
    const data = await ObjectTypeService.findById(id)
    const typeObject = new ObjectTypeDto(data)

    return response.status(200).json(typeObject)
  }

  @Post('/')
  async store({ request, response }: HttpContext) {
    const validatedData = await request.validateUsing(createObjectTypeValidator)
    const objectType = await ObjectTypeService.create(validatedData)

    return response.status(201).json(objectType)
  }

  @Patch('/:id')
  async update({ request, response, params }: HttpContext) {
    const { id }: TUrlParamId = await urlParamIdValidator.validate(params)
    const validatedData = await request.validateUsing(updateObjectTypeValidator)
    const updObjectType = await ObjectTypeService.update(id, validatedData)

    return response.status(200).json(updObjectType)
  }

  @Delete('/:id')
  async destroy({ response, params }: HttpContext) {
    const { id }: TUrlParamId = await urlParamIdValidator.validate(params)

    await ObjectTypeService.delete(id)

    return response.status(204)
  }
}
