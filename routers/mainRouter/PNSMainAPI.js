const express = require('express');

import { validationHandler, testEndpointSchema } from '../../utils';

export default class PNSMainAPI {
  constructor(expressApp) {
    this.ensureApp(expressApp);
    this.router = express.Router();
    expressApp.use('/pns/api/v1/test', this.router);

    // iniciar un servicio que procese la logica para las diferetntes subrutas
    // por ejmplo
    // const myService = new myService();
    // const movies = await myService.getMovies({ args });

    this.router.get('/', async function(req, res, next) {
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
  }

  ensureApp = expressApp => {
    if (!expressApp) {
      throw new Error(
        'Class named PNSMainAPI must be intiatate with an expressApp object as param'
      );
    }
  };
}
