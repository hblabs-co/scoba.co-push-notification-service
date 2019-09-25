import { PNSLogger, PNSConfig } from '../config'

class PNSServerManagerHelper {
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
    // negarlo si queremos testear en barcos.co pues aun no
    // configuramos el entorno de produccion
    if (!PNSConfig.isProductionMode()) {
      return headerHost
    }
    // TODO change localhost for the local IP Address of pc
    // para poder aaceder a esta instacia de la app desde otras pcs
    return `${PNSConfig.getLocalhost()}:${PNSConfig.getAppSecurePort()}`
  }
}

export default PNSServerManagerHelper
