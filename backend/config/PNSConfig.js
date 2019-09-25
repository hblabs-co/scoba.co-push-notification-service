const path = require('path')
const fs = require('fs')
const cors = require('cors')
const { execSync } = require('child_process')

class PNSConfig {
  constructor() {
    this.localHost = process.env.LOCALHOST
    console.log('loclahost ->>>>>>>>>>', this.localHost)
    this.appSecurePort = process.env.PORT || 3000 // for macOS ->> os.networkInterfaces().en0[0].address //configure ENV
    this.appPort = process.env.PORT || 8081
    this.corsOptions = { origin: 'https://example.com' } // change on production
    this.dev = process.env.NODE_ENV === 'development'
    this.httpsOptions = {
      cert: fs.readFileSync(path.resolve(__dirname, '../keys/barcos.co/fullchain1.pem'), 'utf8'),
      key: fs.readFileSync(path.resolve(__dirname, '../keys/barcos.co/privkey1.pem'), 'utf8')
    }
  }

  getAppSecurePort = () => this.appSecurePort

  getAppPort = () => this.appPort

  getHttpsOptions = () => this.httpsOptions

  isProductionMode = () => !this.dev

  getCorsConfig = () => this.corsOptions

  getCors = () => {
    if (this.isProductionMode()) {
      return cors(this.getCorsConfig())
    }
    return cors()
  }

  getLocalhost = () => this.localHost
}

export default new PNSConfig()
