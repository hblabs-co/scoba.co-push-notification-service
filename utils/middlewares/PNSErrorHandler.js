import {
    PNSConfig
} from '../../config/index'

const boom = require('@hapi/boom')

const withErrorStack = (error, stack) => {
    if (PNSConfig.isProductionMode()) {
        // spread operatiopn pues el error traeria oros campos desde boom
        return { ...error, stack } 
    }
    return error
}

export const errorHandler = (err, req, res, next) => {
    const { output: { statusCode, payload } } = err
    res.status(statusCode)
    res.json(withErrorStack(payload, err.stack))
}

export const wrapErrors = (err, req, res, next) => {
    !err.isBoom ? next(boom.badImplementation(err)) : next(err)
} 