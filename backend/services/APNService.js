const http2 = require('http2')
const fs = require('fs');
const path = require("path");
import { PNSConfig } from '../config/index'
import APNSHelper from './APNSHelper'

class APNService extends APNSHelper {

    constructor() {
        super()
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

    getAppleKeyFile = () => path.resolve(__dirname, './AuthKey_323KQD779F.p8')
    
    getAppleServer = () => {
        if (PNSConfig.isProductionMode()){
            return this.getAppleProductionServerAddress()
        }
        return this.getAppleDevelopmentServerAddress()
    }

    configAppleAPNSClient = () => {
        this.getAppleClient().on('stream', (stream, reqHeader) => {
            var data = []
            stream.on('data', (chunk) => this.handleStreamData(chunk, data))
            stream.on('push', this.handleStreamPush)
            stream.on('end', () => this.handleStreamEnd(data))
        })

        this.getAppleClient().on('error', (err) => {
            console.log("error on Http2 Connection", err)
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
            for (const name in headers) {
                console.log('Req Response-Headers',`${name}: ${headers[name]}`)
            }
        })

        req.setEncoding('utf8')
        let data = ''
        req.on('data', (chunk) => { data += chunk; })
        req.on('error', (err) => {
            console.log('Req Error', `${err}`)
        })
        req.on('end', () => {
            console.log('Req End', `${data}`)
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
        console.log(this._mobileApps)
        for (let i = 0; i < this._mobileApps.length; i++){
            if (this._mobileApps[i].appName === appName){
                appFound = this._mobileApps[i]
                break;
            }
        }
        return appFound
    } 
}

export default new APNService()