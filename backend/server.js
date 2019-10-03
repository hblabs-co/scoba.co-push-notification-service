import { PNSServerManager, PNSServerHelper } from './system'
import { PNSMainAPI } from './routers'
//console.log(process.pid)

class PNSServer extends PNSServerHelper {
  constructor() {
    super()
    PNSServerManager.setApp(this.createApp())
    PNSServerManager.configAppCors()
    PNSServerManager.setServer(this.createHTTPSServer())
    PNSServerManager.enableRedirectFromHTTPServer()
    PNSServerManager.addRouter('mainRouter', new PNSMainAPI())
    PNSServerManager.serveReactApp()
    PNSServerManager.configSockets()
    PNSServerManager.configMiddlewares()
    PNSServerManager.connectDataBase()
    PNSServerManager.start()
  }
}

export default new PNSServer()
