var cron = require('node-cron')
var jwt = require('jsonwebtoken')

export default class APNSHelper {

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
    }

    getAppleTeamID = () => this._appleTeamID
 
    setAppleClient = (client) => {
        this.appleAPNSClient = client
    } 

    getAppleClient = () => this.appleAPNSClient

    getAppleProductionServerAddress = () => this._appleProductionServer

    getAppleDevelopmentServerAddress = () => this._appleDevelopmentServer

    setApplePublicKey = (key) => {
        this._applePublicKey = key 
    }

    getApplePublicKey = () => this._applePublicKey

    setApplePrivateKey = (key) => {
        this._applePrivateKey = key 
    }

    getApplePrivateKey = () => this._applePrivateKey

    handleStreamEnd = (data) => {
        if (data) {
            console.log('EndStream', this.data)
        }
        // LOG the end of this stream
    }

    handleStreamPush = (resHeader) => {
        console.log('resheaders', resHeader)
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
        this._appleTokenGenerationTask = cron.schedule('0 */30 * * * *', () => {
            this._actualAppleAPNSToken = 'bearer ' + this.createJSONWebToken()
            console.log(this._actualAppleAPNSToken)
            //DpLogger.info(`Data was successfully sent throw SocketIO to the client with socketID = ${socket.id}`)
        } , { scheduled: false })
        this._appleTokenGenerationTask.start()
    }

}