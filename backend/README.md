# Push Notification Service

Microservice for sending Cross-platforms  Pushnotifications

# HOW to Create an SSL Certificate from letsencrypt.org

1. create a path named static on the root directory. `mkdir static && cd static`
2. create the folder where cerbot will comunicate with. `mkdir -p .well-known/acme-challenge`
3. set the path for serving on the express server. Add following code before server initialization. `app.use(express.static(path.resolve(__dirname, './static')))`. the static path will be served if a request comes from the client with a valid path routing.
4. create a test for served path `echo "this is a test" > static/.well-known/acme-challenge/9001` 
5. test if 'this is a test' comes back as response by executing `curl http://<the_domain_name>/.well-known/acme-challenge/9001`
6. go back to root directory where static path was added. `cd ..`
7. download the certificates `sudo certbot certonly --webroot -w ./static -d <the_domain_name>`
8. copy the certificates to a folder named `ssl` in the project directory. meake sure that folder or the files are ignored on gitingore. The files are in `/etc/letsencrypt/archive/<the_domain_name>/` path. that path is normally locked
9. make sure the incomming request comes on https and you foward 443 to 3000 or the app process port. Make also sure the code looks like following: 

```
    const https = require('https') 
    const express = require('express');
    const fs = require('fs');
    const path = require("path");

    const options = {
        cert: fs.readFileSync(path.resolve(__dirname, './ssl/fullchain.pem'), 'utf8'),
        key: fs.readFileSync(path.resolve(__dirname, './ssl/privkey.pem'), 'utf8'),
    };

    const app = express();
    app.use(express.static(path.resolve(__dirname, './static')))
    const server = https.createServer(options, app)

    server.listen(proccess.env.PORT || 3000, () => {
      console.log(`Listenning on Locallhost ${PNSConfig.getAppPort()}`);
    });

```


