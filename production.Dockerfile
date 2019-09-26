FROM node:11

ENV AA=$BB

# Create app directory
WORKDIR /usr/src/push-notification-service
RUN echo $AA
# Copy package.json and package-lock.json 
# for Installing dependencies
COPY ["package.json", "package-lock.json", "/usr/src/push-notification-service/"]

RUN npm cache clean --force
# If you are building your code for production
RUN npm ci
RUN npm install 


# Copy app documents to container
COPY ["webpack.config.js", "postcss.config.js", ".babelrc", ".prettierrc.json", ".eslintrc.json", "/usr/src/push-notification-service/"]
COPY ["./frontend", "/usr/src/push-notification-service/frontend"]
COPY ["./backend", "/usr/src/push-notification-service/backend"]
COPY ["./bin", "/usr/src/push-notification-service/bin"]

# Expose container port
# HTTPS Port
EXPOSE 3000  
# HTTP Port
EXPOSE 8081

# List copied files
#RUN ls -1 -a

# build project for serving static files from bundled react app 
RUN npm run build

# Execute App in Development Mode
CMD [ "npm", "run", "start:prod" ]

