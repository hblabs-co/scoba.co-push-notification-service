import { PNSLogger } from '../config'
import { PNSServerManager } from '../system'

const cron = require('node-cron')
const jwt = require('jsonwebtoken')

export default class APNServiceHelper {
  constructor() {
    this._applePublicKey = null
    this._applePrivateKey = null
    this._appleTeamID = null

    this._appleTokenGenerationTask = null
    this._actualAppleAPNSToken = null

    this._appleProductionServer = 'https://api.push.apple.com:443'
    this._appleDevelopmentServer = 'https://api.sandbox.push.apple.com:443'

    this.appleAPNSClient = null

    this._startedAt = null
    this._canGenerateMoreTokens = false
    this._alreadySkipped = false
  }

  getActualAppleAPNSToken = () => this._actualAppleAPNSToken

  setActualAppleAPNSToken = token => {
    this._actualAppleAPNSToken = token
  }

  setAppleTeamID = teamID => {
    this._appleTeamID = teamID
    PNSLogger.info(
      `\x1b[35m[${this.constructor.name}]\x1b[0m Apple developer programm Team was set. Team ID -> \x1b[35m${teamID}\x1b[0m`
    )
    PNSServerManager.getSocketsManager()
      .getSocketsHandler()
      .emit('NEW_APPLE_TEAM_ID', { teamID: this._appleTeamID })
  }

  getAppleTeamID = () => this._appleTeamID

  setAppleClient = client => {
    this.appleAPNSClient = client
    PNSLogger.info(`\x1b[35m[${this.constructor.name}]\x1b[0m APNS HTTP2 client Session was successfully set`)
  }

  getAppleClient = () => this.appleAPNSClient

  getAppleProductionServerAddress = () => this._appleProductionServer

  getAppleDevelopmentServerAddress = () => this._appleDevelopmentServer

  setApplePublicKey = key => {
    this._applePublicKey = key
    PNSLogger.info(
      `\x1b[35m[${this.constructor.name}]\x1b[0m APNS public key was set. Public key -> \x1b[35m${key}\x1b[0m`
    )
    PNSServerManager.getSocketsManager()
      .getSocketsHandler()
      .emit('NEW_APPLE_PUBLIC_KEY', { publicKey: this._applePublicKey })
  }

  getApplePublicKey = () => this._applePublicKey

  setApplePrivateKey = key => {
    this._applePrivateKey = key
    PNSLogger.info(`\x1b[35m[${this.constructor.name}]\x1b[0m APNS private key was set.`)
  }

  getApplePrivateKey = () => this._applePrivateKey

  handleStreamEnd = data => {
    if (data) {
      PNSLogger.info(`\x1b[35m[${this.constructor.name}]\x1b[0m APNS EndStream -> ${data}`)
    }
    // LOG the end of this stream
  }

  handleStreamPush = resHeader => {
    PNSLogger.info(`\x1b[35m[${this.constructor.name}]\x1b[0m APNS resHeaders -> ${resHeader}`)
  }

  handleStreamData = (chunk, data) => {
    data.push(chunk)
  }

  createJSONWebToken = () => {
    const timestamp = new Date().getTime() / 1000
    const opts = { header: { kid: this.getApplePublicKey(), alg: 'ES256' } }
    const token = jwt.sign({ iss: this.getAppleTeamID(), iat: timestamp }, this.getApplePrivateKey(), opts)
    return token
  }

  generateRawAPNSToken = () => {
    this._actualAppleAPNSToken = `bearer ${this.createJSONWebToken()}`
    const message = `\x1b[35m[${this.constructor.name}]\x1b[0m APNS new token was generated and assigned -> \x1b[35m${this._actualAppleAPNSToken}\x1b[0m`
    PNSLogger.info(message)
    PNSServerManager.getSocketsManager()
      .getSocketsHandler()
      .emit('NEW_APNS_TOKEN', { apnsToken: this._actualAppleAPNSToken })
  }

  generateAPNSToken = () => {
    if (!this._actualAppleAPNSToken) {
      // first time token generation
      return this.generateRawAPNSToken()
    }

    if (!this._canGenerateMoreTokens) {
      const actual = new Date()
      // antes de XX:30
      if (actual.getMinutes() - this._startedAt.getMinutes() < 0 && this._alreadySkipped) {
        this._canGenerateMoreTokens = true
      } else {
        this._alreadySkipped = true
        const message = `\x1b[35m[${this.constructor.name}]\x1b[0m Token generation skipped. Last token was generated recently`
        PNSLogger.info(message)
      }
    }

    if (this._canGenerateMoreTokens) {
      this.generateRawAPNSToken()
    }
  }

  initTokenGenerationTask = () => {
    this._startedAt = new Date()
    this.generateAPNSToken()
    this._appleTokenGenerationTask = cron.schedule('*/30 * * * *', this.generateAPNSToken, { scheduled: false })
    this._appleTokenGenerationTask.start()
    const message = `\x1b[35m[${this.constructor.name}]\x1b[0m APNS token generation task was successfully started. New Token will be generated every 30 mins`
    PNSLogger.info(message)
  }
}
