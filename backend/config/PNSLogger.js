/* eslint-disable no-param-reassign */
const { createLogger, format, transports } = require('winston')
const split = require('split')

const PNSLogger = createLogger({
  level: 'debug',
  defaultMeta: { service: 'PNS' },
  format: format.combine(
    format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    format(function dynamicContent(info) {
      info.level = `[${PNSLogger.defaultMeta.service}] [${info.timestamp}] [${info.level}]`
      return info
    })(),
    format.simple(),
    format.errors({ stack: true }),
    format.colorize(),
    format.splat(),
    format.json(),
    format.printf(info => {
      let str = `${info.level}: ${info.message}`
      if (info.level.match('error')) {
        str = `${info.level}: \x1b[31m${info.message}\x1b[0m`
      }
      return str
    })
  ),

  transports: [
    // - Write to all logs with level `info` and below to `quick-start-combined.log`.
    // - Write all logs error (and below) to `quick-start-error.log`.
    new transports.File({ filename: 'app.log', dirname: './logs/', level: 'error' }),
    new transports.File({ filename: 'app-combined.log', dirname: './logs/' }),
    new transports.Console()
  ]
})

/*
    //
    // If we're not in production then **ALSO** log to the `console`
    // with the colorized simple format.
    //
    if (process.env.NODE_ENV !== 'production') {
      DpLogger.add();
    }
    */

// create a stream object with a 'write' function that will be used by `morgan`
PNSLogger.stream = split().on('data', message => {
  PNSLogger.info(message)
})
/*PNSLogger.stream = {
  write(message) {
    // use the 'info' log level so the output will be picked up by both transports (file and console)
    PNSLogger.info(message)
  }
}*/

module.exports = PNSLogger

/* DpLogger.info('Hello, this is a logging event with a custom pretty print');
      DpLogger.log('silly', "127.0.0.1 - there's no place like home");
      DpLogger.log('debug', "127.0.0.1 - there's no place like home");
      DpLogger.log('verbose', "127.0.0.1 - there's no place like home");
      DpLogger.log('info', "127.0.0.1 - there's no place like home");
      DpLogger.log('warn', "127.0.0.1 - there's no place like home");
      DpLogger.log('error', "127.0.0.1 - there's no place like home");
      DpLogger.info("127.0.0.1 - there's no place like home");
      DpLogger.warn("127.0.0.1 - there's no place like home");
      DpLogger.error("127.0.0.1 - there's no place like home"); */
