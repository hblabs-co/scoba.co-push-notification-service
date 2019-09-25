FROM node:11

# Create app directory
WORKDIR /usr/src/push-notification-service

# Copy package.json and package-lock.json 
# for Installing dependencies
COPY ["package.json", "package-lock.json", "/usr/src/push-notification-service/"]

RUN npm cache clean --force
RUN npm install
# If you are building your code for production
# RUN npm ci --only=production

# Copy app documents // Bind mount. This copy
# all docs on Path "./" to container "/usr/src/push-notification-service"
# this also allows a mirror efect and then hot code reload can be use
COPY [".", "/usr/src/push-notification-service"]

# Rebuild node-sass after bind mount
# RUN npm rebuild node-sass

# Expose container port
# HTTPS Port
EXPOSE 3000  
# HTTP Port
EXPOSE 8081

# build project for serving static files from bundled react app 
RUN npm run build

# Execute App in Development Mode
CMD [ "npm", "run", "start:prod" ]

