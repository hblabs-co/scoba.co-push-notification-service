const path = require("path");
const fs = require('fs');

class PNSConfig {
  constructor() {
    this.appPort = process.env.PORT || 3000;
    this.dev = process.env.NODE_ENV === 'development';
    this.httpsOptions = {
      cert: fs.readFileSync(path.resolve(__dirname, '../keys/barcos.co/fullchain1.pem'), 'utf8'),
      key: fs.readFileSync(path.resolve(__dirname, '../keys/barcos.co/privkey1.pem'), 'utf8'),
    }
  }

  getAppPort = () => this.appPort

  getHttpsOptions = () => this.httpsOptions

  isProductionMode = () => !this.dev
}

export default new PNSConfig();
