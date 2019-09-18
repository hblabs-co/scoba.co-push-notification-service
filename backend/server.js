/*const os = require('os')
console.log(os.networkInterfaces().en0[0].address)
console.log(process.pid)*/

import { PNSServerManager, PNSServerHelper } from './system'
import { PNSMainAPI } from './routers'

class PNSServer extends PNSServerHelper {

  constructor() {
    super()
    PNSServerManager.setApp(this.createApp())
    PNSServerManager.configAppCors()
    PNSServerManager.setServer(this.createServer())
    PNSServerManager.addRouter('mainRouter', new PNSMainAPI())
    PNSServerManager.serveReactApp()
    PNSServerManager.configSockets()
    PNSServerManager.configMiddlewares()
    PNSServerManager.start()
  }
}

export default new PNSServer()
