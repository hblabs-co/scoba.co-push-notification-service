import { PNSLogger } from '../config'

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
}

export default PNSServerManagerHelper
