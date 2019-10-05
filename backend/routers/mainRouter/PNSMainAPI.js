import { validationHandler, testEndpointSchema } from '../../utils'
import { PNSServerManager } from '../../system'
import { PNSLogger } from '../../config'

const express = require('express')

export default class PNSMainAPI {
  constructor() {
    PNSLogger.info(`\x1b[35m[${this.constructor.name}]\x1b[0m Creating a new instance of PNSMainAPI`)
    this.ensureApp(PNSServerManager.getApp())
    PNSLogger.info(`\x1b[35m[${this.constructor.name}]\x1b[0m Creating the router`)
    this.router = express.Router()
    PNSLogger.info(`\x1b[35m[${this.constructor.name}]\x1b[0m Configuring the router`)
    PNSServerManager.getApp().use('/pns/api/v1', this.router)
    // iniciar un servicio que procese la logica para las diferetntes subrutas
    // por ejmplo
    // const myService = new myService();
    // const movies = await myService.getMovies({ args });
    this.router.get('/', async (req, res, next) => {
      console.log('path / alcnazado')
      try {
        res.status(200).json({
          data: 'data from /pns/api/v1/test without validations',
          message: 'message from /pns/api/v1/test, without validations'
        })
      } catch (err) {
        next(err)
      }
    })

    // test path
    this.router.get('/with_params_validations/', validationHandler(testEndpointSchema, 'params'), (req, res, next) => {
      //const { userID } = req.params;
      //const paramsAreEmpty = !Object.keys(req.params).length;
      res.status(200).json({
        data: 'data from /pns/api/v1/with_params_validations with validations',
        message: 'message from /pns/api/v1/with_params_validations, with validations'
      })
    })
    this.router.post('/schedule_notification', async (req, res, next) => {
      // 1. validate
      // 2. send request to APNs
      // 3. retrive a response to User
      const { body: rawBody } = req
      try {
        const payload = { aps: { alert: rawBody, category: 'TEST_NOTIFICATION' } }
        const deviceToken = '1b4d1acf8ae49075d0168330ac694b1d54820416cf4330f708657b54a619bd87'
        PNSServerManager.getAPNSManager()
          .getAPNService()
          .createRequest(payload, deviceToken, 'PNSTest')
        res.status(200).json({ message: 'New notification was successfully scheduled' })
      } catch (err) {
        next(err)
      }
    })

    this.router.post('/test_database', async (req, res, next) => {
      try {
        PNSServerManager.getDB()
          .testSaveData()
          .then(() => res.status(200).json({ message: 'Data was successfully saved' }))
      } catch (err) {
        next(err)
      }
    })

    this.router.post('/change_apple_team/', async (req, res, next) => {
      try {
        const { id } = req.query
        PNSServerManager.getAPNSManager()
          .getAPNService()
          .setAppleTeamID(id)
        res.status(200).json({ message: `Apple Team ID was successfully changed. New one >> ${id}` })
      } catch (err) {
        next(err)
      }
    })

    this.router.post('/change_public_key/', async (req, res, next) => {
      try {
        const { key } = req.query
        PNSServerManager.getAPNSManager()
          .getAPNService()
          .setApplePublicKey(key)
        res.status(200).json({ message: `Apple Public Key was successfully changed. New one >> ${key}` })
      } catch (err) {
        next(err)
      }
    })
  }

  ensureApp = expressApp => {
    if (!expressApp) {
      throw new Error('Class named PNSMainAPI must be intiatate with an expressApp object as param')
    }
  }
}
