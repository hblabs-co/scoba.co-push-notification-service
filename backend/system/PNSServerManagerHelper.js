import { PNSLogger } from '../config'

class PNSServerManagerHelper {
  handleWebpackCompiler = stats => {
    if (stats.hasErrors()) {
      const error = 'Webpack compiler errors found while serving React App.'
      PNSLogger.error(`[${this.constructor.name}] ${error}`)
    }
  }
}

export default PNSServerManagerHelper
