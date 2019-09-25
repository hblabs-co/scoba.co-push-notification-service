import { PNSLogger, PNSConfig } from '../config'
import getManifest from '../utils/getManifest'

class PNSServerManagerHelper {
  constructor() {
    this.manifest = getManifest()
  }

  handleWebpackCompiler = stats => {
    if (stats.hasErrors()) {
      const error = 'Webpack compiler errors found while serving React App.'
      PNSLogger.error(`[${this.constructor.name}] ${error}`)
    } else {
      PNSLogger.info(
        `\x1b[35m[${this.constructor.name}]\x1b[0m React App was successfully initialized and is ready for being served`
      )
    }
  }

  getHost = headerHost => {
    if (PNSConfig.isProductionMode()) {
      return headerHost
    }
    // TODO change localhost for the local IP Address of pc
    // para poder aaceder a esta instacia de la app desde otras pcs
    return `${PNSConfig.getLocalhost()}:${PNSConfig.getAppSecurePort()}`
  }

  getIndexAsString = () => {
    return `
    <!DOCTYPE html>
    <html>
    
    <head>
        <title>Frontend App</title>
        <meta name="viewport" content="width=device-width; initial-scale=1.0; maximum-scale=1.0; user-scalable=no">
        </meta>
        <link rel='stylesheet' href='${this.manifest['main.css']}' type='text/css'>
        </link>
    </head>
    
    <body>
        <div class='root' id='root'></div>
        <script src='${this.manifest['main.js']}' type='text/javascript'></script>
        <script src='${this.manifest['vendors.js']}' type='text/javascript'></script>
    
    </body>
    
    </html>`
  }
}

export default PNSServerManagerHelper
