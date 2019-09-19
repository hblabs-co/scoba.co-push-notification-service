var cron = require('node-cron')
var jwt = require('jsonwebtoken')

import { PNSLogger } from '../config'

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
    }

    getActualAppleAPNSToken = () => this._actualAppleAPNSToken

    setAppleTeamID = (teamID) => {
        this._appleTeamID = teamID
        PNSLogger.info(`\x1b[35m[${this.constructor.name}]\x1b[0m Apple developer programm Team was set. Team ID -> \x1b[35m${teamID}\x1b[0m`)
    }

    getAppleTeamID = () => this._appleTeamID
 
    setAppleClient = (client) => {
        this.appleAPNSClient = client
        PNSLogger.info(`\x1b[35m[${this.constructor.name}]\x1b[0m APNS HTTP2 client Session was successfully set`)
    } 

    getAppleClient = () => this.appleAPNSClient

    getAppleProductionServerAddress = () => this._appleProductionServer

    getAppleDevelopmentServerAddress = () => this._appleDevelopmentServer

    setApplePublicKey = (key) => {
        this._applePublicKey = key 
        PNSLogger.info(`\x1b[35m[${this.constructor.name}]\x1b[0m APNS public key was set. Public key -> \x1b[35m${key}\x1b[0m`)
    }

    getApplePublicKey = () => this._applePublicKey

    setApplePrivateKey = (key) => {
        this._applePrivateKey = key 
        PNSLogger.info(`\x1b[35m[${this.constructor.name}]\x1b[0m APNS private key was set.`)
    }

    getApplePrivateKey = () => this._applePrivateKey

    handleStreamEnd = (data) => {
        if (data) {
            PNSLogger.info(`\x1b[35m[${this.constructor.name}]\x1b[0m APNS EndStream -> ${data}`)
        }
        // LOG the end of this stream
    }

    handleStreamPush = (resHeader) => {
        PNSLogger.info(`\x1b[35m[${this.constructor.name}]\x1b[0m APNS resHeaders -> ${resHeader}`)
    } 

    handleStreamData = (chunk, data) => {
        data.push(chunk)
    }

    createJSONWebToken = () => {
        const timestamp = new Date().getTime() / 1000
        let opts = { header: { kid: this.getApplePublicKey(), alg : 'ES256' } }
        let token = jwt.sign({ iss: this.getAppleTeamID(), iat: timestamp }, this.getApplePrivateKey(), opts)
        return token
    }

    initTokenGenerationTask = () => {
        this._actualAppleAPNSToken = 'bearer ' + this.createJSONWebToken()
        PNSLogger.info(`\x1b[35m[${this.constructor.name}]\x1b[0m APNS new token was generated and assigned -> \x1b[35m${this._actualAppleAPNSToken}\x1b[0m`)
        this._appleTokenGenerationTask = cron.schedule('0 */30 * * * *', () => {
            this._actualAppleAPNSToken = 'bearer ' + this.createJSONWebToken()
            PNSLogger.info(`\x1b[35m[${this.constructor.name}]\x1b[0m APNS new token was generated and assigned -> \x1b[35m${this._actualAppleAPNSToken}\x1b[0m`)
        } , { scheduled: false })
        this._appleTokenGenerationTask.start()
        PNSLogger.info(`\x1b[35m[${this.constructor.name}]\x1b[0m APNS token generation task was successfully started. New Token will be generated every 30 mins`)

    }

}