const path = require("path");
const fs = require('fs');
const cors = require('cors');

class PNSConfig {

  constructor() {
    this.appPort = process.env.PORT || 3000;
    this.corsOptions = { origin: 'https://example.com' }; // change on production
    this.dev = process.env.NODE_ENV === 'development';
    this.httpsOptions = {
      cert: fs.readFileSync(path.resolve(__dirname, '../keys/barcos.co/fullchain1.pem'), 'utf8'),
      key: fs.readFileSync(path.resolve(__dirname, '../keys/barcos.co/privkey1.pem'), 'utf8'),
    }
  }

  getAppPort = () => this.appPort

  getHttpsOptions = () => this.httpsOptions

  isProductionMode = () => !this.dev

  getCorsConfig = () => this.corsOptions

  getCors = () => {
    if (this.isProductionMode()) {
      return cors(this.getCorsConfig());
    }
    return cors();
  }

}

export default new PNSConfig();
