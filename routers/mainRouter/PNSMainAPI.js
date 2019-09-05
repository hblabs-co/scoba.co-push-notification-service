const express = require('express');

export default class PNSMainAPI {
    constructor (expressApp) {
        this.ensureApp(expressApp)
        this.router = express.Router()
        expressApp.use('/pns/api/v1/', this.router)

        // iniciar un servicio que procese la logica para las diferetntes subrutas 
        // por ejmplo   
        // const myService = new myService();
        // const movies = await myService.getMovies({ args });

        this.router.get('/', (req, res, next) => {
            res.status(200).json({
                data: 'movies',
                message: 'movies listed'
            });
        })

        this.router.get('/hola', (req, res, next) => {
            res.status(200).json({
                data: 'movies2',
                message: 'movies listed 2'
            });
        })
    }

    ensureApp = (expressApp) => {
        if (!expressApp) {
            throw new Error('Class named PNSMainAPI must be intiatate with an expressApp object as param')
        }
    }
}

