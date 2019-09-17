import { validationHandler, testEndpointSchema } from '../../utils';
const express = require('express');
import { APNService } from '../../services/index'


export default class PNSMainAPI {
  constructor(expressApp) {
    this.ensureApp(expressApp)
    this.router = express.Router()
    expressApp.use('/pns/api/v1', this.router);
    // iniciar un servicio que procese la logica para las diferetntes subrutas
    // por ejmplo
    // const myService = new myService();
    // const movies = await myService.getMovies({ args });


    this.router.get('/', async function(req, res, next) {
      console.log('path / alcnazado')
      try {
        res.status(200).json({
          data: 'data from /pns/api/v1/test without validations',
          message: 'message from /pns/api/v1/test, without validations'
        });
      } catch (err) {
        next(err);
      }
    });

    // test path
    this.router.get(
      '/with_params_validations/',
      validationHandler(testEndpointSchema, 'params'),
      (req, res, next) => {
        //const { userID } = req.params;
        //const paramsAreEmpty = !Object.keys(req.params).length;
        res.status(200).json({
          data:
            'data from /pns/api/v1/with_params_validations with validations',
          message:
            'message from /pns/api/v1/with_params_validations, with validations'
        });
      }
    );


    this.router.post('/schedule_notification', async function(req, res, next) {
      // 1. validate
      // 2. send request to APNs
      // 3. retrive a response to User 
      const { body: rawBody } = req
      try {
        const payload = { aps : { alert : rawBody, category : 'TEST_NOTIFICATION' } }
        const deviceToken = '1b4d1acf8ae49075d0168330ac694b1d54820416cf4330f708657b54a619bd87'
        APNService.createRequest(payload, deviceToken, 'PNSTest')
        res.status(200).json({ message: 'New notification was successfully scheduled'})
      } catch (err) {
        next(err);
      }
    });
  }

  ensureApp = expressApp => {
    if (!expressApp) {
      throw new Error(
        'Class named PNSMainAPI must be intiatate with an expressApp object as param'
      );
    }
  };
}
