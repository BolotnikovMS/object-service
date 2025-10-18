/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

const DistrictsController = () => import('#districts/controllers/districts_controller')
import router from '@adonisjs/core/services/router'
import openapi from '@foadonis/openapi/services/main'

openapi.registerRoutes('api/v1.0/docs')

router
  .group(() => {
    router.get('/', [DistrictsController, 'index'])
  })
  .prefix('api/v/1.0/districs')
