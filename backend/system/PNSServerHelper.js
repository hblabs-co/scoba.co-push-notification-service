
const https = require('https')
const bodyParser = require('body-parser')
const express = require('express')
var morgan = require('morgan')

import { PNSConfig, PNSLogger } from '../config'
import { PNSServerManager } from '../system'

export default class PNSServerHelper {
    constructor(){
    }

    createApp = () => {
        const app = express()
        const appMode = PNSConfig.isProductionMode() ?  'PPRODUCTION' : 'DEVELOPMENT'
        PNSLogger.info(`\x1b[35m[${this.constructor.name}]\x1b[0m \x1b[1m----------------- || Creating Express App in \x1b[35m${appMode} MODE\x1b[0m \x1b[1m|| -----------------\x1b[0m`)
        app.use(bodyParser.json())
        app.use(express.json())
        app.use(morgan('combined', { stream: PNSLogger.stream }))
        PNSLogger.info(`\x1b[35m[${this.constructor.name}]\x1b[0m Setting the Express App Logger`)
        return app
    }

    createServer = () => {
        PNSLogger.info(`\x1b[35m[${this.constructor.name}]\x1b[0m Creating the HTTPS server`)
        return https.createServer(PNSConfig.getHttpsOptions(), PNSServerManager.getApp())
    }

}