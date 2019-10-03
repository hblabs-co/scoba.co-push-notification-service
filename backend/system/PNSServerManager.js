/* eslint-disable import/no-extraneous-dependencies */
/* eslint-disable global-require */
import webpack from 'webpack'
import helmet from 'helmet'
import { PNSConfig, PNSLogger } from '../config'
import { PNSSocketsManager, APNSManager } from '.'
import PNSServerManagerHelper from './PNSServerManagerHelper'
import * as Middlewares from '../utils'
import { PNSDBService } from '../services'

const http = require('http')
const express = require('express')
const path = require('path')

class PNSServerManager extends PNSServerManagerHelper {
  constructor() {
    super()
    this.app = null
    this.server = null
    this.socketsManager = null
    this.routers = []
    this.apnsManager = null
    this.dbService = new PNSDBService()
  }

  getApp = () => this.app

  setApp = expressApp => {
    if (!this.app || expressApp === null) {
      PNSLogger.info(`\x1b[35m[${this.constructor.name}]\x1b[0m Setting express app`)
      this.app = expressApp
    } else {
      throw new Error('An Express App instance was already set to PNSServerManager')
    }
  }

  getServer = () => this.server

  setServer = server => {
    if (!this.server || server === null) {
      PNSLogger.info(`\x1b[35m[${this.constructor.name}]\x1b[0m Setting the HTTPS server instance`)
      this.server = server
    } else {
      throw new Error('A server was already set.')
    }
  }

  serveReactApp = () => {
    PNSLogger.info(
      `\x1b[35m[${this.constructor.name}]\x1b[0m Serving the Frontend React App through the Express Server and a Webpack config`
    )
    if (!PNSConfig.isProductionMode()) {
      PNSLogger.info(
        `\x1b[35m[${this.constructor.name}]\x1b[0m React App will be served  in \x1b[34mDEVELOPMENT MODE\x1b[0m`
      )
      const webpackConfig = require('../../webpack.config')
      webpackConfig.plugins.push(new webpack.HotModuleReplacementPlugin())
      const webpackDevMiddleware = require('webpack-dev-middleware')
      const webpackHotMiddleware = require('webpack-hot-middleware')
      const compiler = webpack(webpackConfig)
      const serverConfig = {
        contentBase: `https://localhost${PNSConfig.getAppSecurePort()}`,
        port: PNSConfig.getAppSecurePort(),
        publicPath: webpackConfig.output.publicPath,
        historyApiFallback: true,
        hot: true,
        stats: { colors: true }
      }

      // Si desactivo las tres siguientes lineas de codigo, evito enviar dos Req
      // al cargar la pagina en modo desarollo. Ademas debo activar la siguiente.
      const webpackDevInstance = webpackDevMiddleware(compiler, serverConfig)
      webpackDevInstance.waitUntilValid(this.handleWebpackCompiler)
      this.getApp().use(webpackDevInstance)

      //this.getApp().use(webpackDevMiddleware(compiler, serverConfig))
      this.getApp().use(webpackHotMiddleware(compiler))
      this.getApp().get('/', (req, res) => {
        res.sendFile(path.resolve(__dirname, '../../frontend/public/express_index.html'))
      })
    } else {
      this.getApp().use(helmet())
      this.getApp().use(helmet.permittedCrossDomainPolicies())
      this.getApp().disable('x-powered-by')
      const publicPath = path.resolve(__dirname, '../public')
      this.getApp().use(express.static(publicPath))

      PNSLogger.info(
        `\x1b[35m[${this.constructor.name}]\x1b[0m React App will be served  in \x1b[34mPRODUCTION MODE\x1b[0m`
      )
      //throw new Error('Production Mode for serving React App was not configurated. ')
      this.getApp().get('/', (req, res) => {
        res.send(this.getIndexAsString())
      })
    }
  }

  getSocketsManager = () => this.socketsManager

  configSockets = () => {
    PNSLogger.info(`\x1b[35m[${this.constructor.name}]\x1b[0m Configurig SocketIO for biderectional comunication`)
    this.socketsManager = new PNSSocketsManager()
  }

  getAPNSManager = () => this.apnsManager

  start = () => {
    PNSLogger.info(`\x1b[35m[${this.constructor.name}]\x1b[0m Starting HTTPS App Server`)
    this.getServer().listen(PNSConfig.getAppSecurePort(), () => {
      PNSLogger.info(
        `\x1b[35m[${
          this.constructor.name
        }]\x1b[0m Server was successfully started and is\x1b[1m listenning on secure port ${PNSConfig.getAppSecurePort()}\x1b[0m`
      )

      // Conect APNS Manager
      this.apnsManager = new APNSManager()
    })
  }

  configMiddlewares = () => {
    PNSLogger.info(`\x1b[35m[${this.constructor.name}]\x1b[0m Configurig middlewares `)

    // middleware to log error still missing
    this.getApp().use(Middlewares.wrapErrors)
    this.getApp().use(Middlewares.errorHandler)
    PNSLogger.info(
      `\x1b[35m[${this.constructor.name}]\x1b[0m Error Wrapers and Error Handler Middlewares were successfully set`
    )
    const staticPath = path.resolve(__dirname, '../static')
    this.getApp().use(express.static(staticPath))
    PNSLogger.info(
      `\x1b[35m[${this.constructor.name}]\x1b[0m Serving static files from path \x1b[35m${staticPath}\x1b[0m`
    )
    this.getApp().use(Middlewares.notFoundHandler)
    PNSLogger.info(`\x1b[35m[${this.constructor.name}]\x1b[0m PathNotFound Middleware was successfully set`)
  }

  addRouter = (name, router) => {
    PNSLogger.info(
      `\x1b[35m[${this.constructor.name}]\x1b[0m Adding the router named \x1b[34m${name}\x1b[0m to ServerApp`
    )
    const r = { name, router }
    this.routers.push(r)
  }

  configAppCors = () => {
    if (this.getApp()) {
      PNSLogger.info(`\x1b[35m[${this.constructor.name}]\x1b[0m Configuring app cors policies`)
      this.getApp().use(PNSConfig.getCors())
    }
  }

  enableRedirectFromHTTPServer = () => {
    http
      .createServer((req, res) => {
        const url = `${this.getHost(req.headers['host'])}${req.url}`
        const insecureURL = PNSConfig.isProductionMode() ? `http://${url}` : `http://${req.headers['host']}${req.url}`
        PNSLogger.info(
          `\x1b[35m[${this.constructor.name}]\x1b[0m Redirecting insecure request from ${insecureURL} to https://${url}`
        )
        res.writeHead(301, { Location: `https://${url}` })
        res.end()
      })
      .listen(PNSConfig.getAppPort())
  }

  connectDataBase = () => {
    this.dbService.connect()
  }

  getDB = () => this.dbService
}

export default new PNSServerManager()
