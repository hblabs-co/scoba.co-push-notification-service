import { PNSConfig, PNSLogger } from '../config'

import { PNSServerManager } from '.'

const https = require('https')
const bodyParser = require('body-parser')
const express = require('express')
const morgan = require('morgan')

export default class PNSServerHelper {
  createApp = () => {
    const app = express()
    const appMode = PNSConfig.isProductionMode() ? 'PPRODUCTION' : 'DEVELOPMENT'
    PNSLogger.info(
      `\x1b[35m[${this.constructor.name}]\x1b[0m \x1b[1m----------------- || Creating Express App in \x1b[35m${appMode} MODE\x1b[0m \x1b[1m|| -----------------\x1b[0m`
    )
    app.use(bodyParser.json())
    app.use(express.json())
    morgan.token('PNSServer', () => `\x1b[35m[${this.constructor.name}]\x1b[0m`)
    app.use(
      morgan(':PNSServer :method :url | Status :status | Tooks :response-time ms | RemoteAddr :remote-addr ', {
        stream: PNSLogger.stream
      })
    )
    PNSLogger.info(`\x1b[35m[${this.constructor.name}]\x1b[0m Setting the Express App Logger`)
    return app
  }

  createHTTPSServer = () => {
    PNSLogger.info(`\x1b[35m[${this.constructor.name}]\x1b[0m Creating the HTTPS server`)
    return https.createServer(PNSConfig.getHttpsOptions(), PNSServerManager.getApp())
  }
}
