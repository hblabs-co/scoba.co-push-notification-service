/*const os = require('os')
console.log(os.networkInterfaces().en0[0].address)
console.log(process.pid)*/
const socketIO = require('socket.io')({ path: '/socket_connection' })
const https = require('https')
const bodyParser = require('body-parser')
const path = require("path");

import { PNSConfig } from './config';
import * as Middlewares from './utils';
import { PNSMainAPI } from './routers';
import webpack from 'webpack'
const express = require('express');
const cors = require('cors');

// PushNotificationsServiceMainServer
class PNSMainServer {
  constructor() {
    this.app = express();
    this.corsOptions = { origin: 'https://example.com' }; // change on production
    this.app.use(this.getCors());
    this.app.use(bodyParser.json())
    this.mainAPIRouter = new PNSMainAPI(this.app);

    if (!PNSConfig.isProductionMode()){
      console.log('Development mode init')
      const webpackConfig = require('../webpack.config')
      const webpackDevMiddleware = require('webpack-dev-middleware');
      const webpackHotMiddleware = require('webpack-hot-middleware');
      const compiler = webpack(webpackConfig);
      const serverConfig = {
        contentBase: `https://localhost${PNSConfig.getAppPort()}`,
        port: PNSConfig.getAppPort(),
        publicPath: webpackConfig.output.publicPath,
        hot: true,
        historyApiFallback: true,
        stats: { colors: true },
      }

      this.app.use(webpackDevMiddleware(compiler, serverConfig))
      this.app.use(webpackHotMiddleware(compiler))
    }

    this.start();
  }

  getCors = () => {
    if (PNSConfig.isProductionMode()) {
      return cors(this.corsOptions);
    }
    return cors();
  };

  start = () => {
    // middleware to log error still missing
    this.app.use(Middlewares.wrapErrors);
    this.app.use(Middlewares.errorHandler);
    this.app.use(express.json());

    this.app.use(express.static(path.resolve(__dirname, './static')));
    this.app.get('/', (req, res) => {
      res.send(`<!DOCTYPE html>
      <html>
      
      <head>
          <title>Frontend App</title>
          <meta name="viewport" content="width=device-width; initial-scale=1.0; maximum-scale=1.0; user-scalable=no"></meta>
          <link rel='stylesheet' href='assets/app.css' type='text/css'></link>
      </head>
      
      <body>
          <div class='root' id='root'></div>
          <script src='assets/app.js' type='text/javascript'></script>
      </body>
      
      </html>`);
    });
    
    this.app.use(Middlewares.notFoundHandler);

    const mainServer = https.createServer(PNSConfig.getHttpsOptions(), this.app)
    this.socketsHandler = socketIO.attach(mainServer)

    this.socketsHandler.on('connection', socket => {
      console.log('new socket connection ' , socket.id)
    })

    mainServer.listen(PNSConfig.getAppPort(), () => {
      console.log(`Listenning on Locallhost ${PNSConfig.getAppPort()}`);
    });
  };
}

export default new PNSMainServer();
