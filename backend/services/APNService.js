const http2 = require('http2')
const fs = require('fs');
const path = require("path");
import { PNSConfig } from '../config/index'
import APNServiceHelper from './APNServiceHelper'
import { PNSLogger } from '../config'
import { PNSServerManager } from '../system';

export default class APNService extends APNServiceHelper {

    constructor() {
        super()
        PNSLogger.info(`\x1b[35m[${this.constructor.name}]\x1b[0m Creating a Instance of APNService`)
        this._mobileApps = []
        this.setAppleTeamID('7M85385XWX')
        this.setApplePublicKey('323KQD779F')
        this.setApplePrivateKey(fs.readFileSync(this.getAppleKeyFile()))
        this.setAppleClient(http2.connect(this.getAppleServer()))   
        this.configAppleAPNSClient()
        this.addNewApp('PNSTest', 'org.reactjs.native.example.PNSApp', true)
        this.initTokenGenerationTask()
    }

    getInstance = () => this

    getAppleKeyFile = () => {
        const keyPath = path.resolve(__dirname, '../keys/apns/AuthKey_323KQD779F.p8')
        PNSLogger.info(`\x1b[35m[${this.constructor.name}]\x1b[0m Getting APNS private key from -> \x1b[35m${keyPath}\x1b[0m`)
        return keyPath
    }
    
    getAppleServer = () => {
        const address = this.getAppleDevelopmentServerAddress()
        if (PNSConfig.isProductionMode()){
            address = this.getAppleProductionServerAddress()
            PNSLogger.info(`\x1b[35m[${this.constructor.name}]\x1b[0m Getting APNS production server address -> \x1b[35m${address}\x1b[0m`)
            return address
        }
        PNSLogger.info(`\x1b[35m[${this.constructor.name}]\x1b[0m Getting APNS development server address -> \x1b[35m${address}\x1b[0m`)
        return address
    }

    configAppleAPNSClient = () => {
        this.getAppleClient().on('connect', (session, socket) => {
            PNSLogger.info(`\x1b[35m[${this.constructor.name}]\x1b[0m APNS Client successfully connected`)
        })

        this.getAppleClient().on('stream', (stream, reqHeader) => {
            PNSLogger.info(`\x1b[35m[${this.constructor.name}]\x1b[0m APNS Client new stream from APNS Server`)
            var data = []
            stream.on('data', (chunk) => this.handleStreamData(chunk, data))
            stream.on('push', this.handleStreamPush)
            stream.on('end', () => this.handleStreamEnd(data))
        })

        this.getAppleClient().on('error', (err) => {
            PNSLogger.info(`\x1b[35m[${this.constructor.name}]\x1b[0m APNS Client connection error. Session will be closed. Error -> ${err}`)
            this.getAppleClient().close()
        })
    }

    createRequest = (payload, deviceToken, appName) => {
        const req =  this.getAppleClient().request({
            ':method': 'POST', 
            ':path': `/3/device/${deviceToken}`,
            'authorization' : this.getActualAppleAPNSToken(),
            'apns-topic': this.getRegisteredApp(appName).bundleID,
            'apns-push-type' : 'alert', // it could be 'background',
            //'apns-expiration' : UNIX TIMESTAMP
        })

        req.on('response', (headers, flags) => {
            let nofitication = { 
                apnsResponseStatus: headers[':status'], 
                notificationID : headers['apns-id']
            }

            for (const name in headers) {
                PNSLogger.info(`\x1b[35m[${this.constructor.name}]\x1b[0m APNS Request Response-Headers ${name}: ${headers[name]}`)
            }

            PNSServerManager.getAPNSManager().addNotification(nofitication)
        })

        req.setEncoding('utf8')
        let data = ''
        req.on('data', (chunk) => { data += chunk; })
        req.on('error', (err) => {
            PNSLogger.info(`\x1b[35m[${this.constructor.name}]\x1b[0m APNS Request Error -> ${err}`)
        })
        req.on('end', () => {
            PNSLogger.info(`\x1b[35m[${this.constructor.name}]\x1b[0m APNS Request End ${data}`)
            req.destroy()
        })
        req.end(JSON.stringify(payload))
    }

    addNewApp = (appName, bundleID, ios = false, android = false) => {
        if (!appName || !bundleID || (!ios && !android)){
            return new Error('verify the passed params at addNewApp function on APNService class')
        }
        this._mobileApps.push({ appName, bundleID, ios, android })
    }

    getRegisteredApp = (appName) => {
        let appFound = null
        for (let i = 0; i < this._mobileApps.length; i++){
            if (this._mobileApps[i].appName === appName){
                appFound = this._mobileApps[i]
                break;
            }
        }
        return appFound
    } 
}
