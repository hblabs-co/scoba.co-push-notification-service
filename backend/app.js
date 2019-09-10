/*const os = require('os')
console.log(os.networkInterfaces().en0[0].address)
console.log(process.pid)*/
//const io = require('socket.io')
//const http = require('http')

import { PNSConfig } from './config';

import * as Middlewares from './utils';

import { PNSMainAPI } from './routers';

const express = require('express');
const cors = require('cors');

// PushNotificationsServiceMainServer
class PNSMainServer {
  constructor() {
    this.app = express();
    this.corsOptions = { origin: 'http://example.com' }; // change on production
    this.app.use(this.getCors());
    this.mainAPIRouter = new PNSMainAPI(this.app);
    this.start();
    //this.mainServer = http.createServer(this.app)
    //this.socketIO = io(this.mainServer);
    //this.app.set('socketio', this.socketIO);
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

    this.app.get('/', (req, res) => {
      res.send('Hello World');
    });

    this.app.use(Middlewares.notFoundHandler);

    this.app.listen(PNSConfig.getAppPort(), () => {
      console.log(`Listenning on Locallhost ${PNSConfig.getAppPort()}`);
    });
  };
}

export default new PNSMainServer();
