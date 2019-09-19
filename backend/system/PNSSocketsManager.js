import { PNSServerManager } from '../system'
import { PNSLogger } from '../config'
const socketIO = require('socket.io')({ path: '/socket_connection' })

export default class PNSSocketsManager {
    constructor(){
        this.socketsHandler = socketIO.attach(PNSServerManager.getServer())
        this.socketsHandler.on('connection', socket => {
            PNSLogger.info(`\x1b[35m[${this.constructor.name}]\x1b[0m New socket connection established - socket ID >> \x1b[35m${socket.id}\x1b[0m`)
            
            socket.on('disconnect', () => {
                PNSLogger.info(`\x1b[35m[${this.constructor.name}]\x1b[0m Socket disconnected - socket ID >> \x1b[35m${socket.id}\x1b[0m`)
            })
        })
    }

    getSocketsHandler = () => this.socketsHandler
}