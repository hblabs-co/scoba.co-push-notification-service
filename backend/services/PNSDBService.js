import { PNSLogger } from '../config'

const mongoose = require('mongoose')

class PNSDBService {
  constructor() {
    this.db = mongoose.connection
    this.db_user = process.env.DB_USER || 'root'
    this.db_password = process.env.DB_PASSWORD || 'example'
    this.db_name = process.env.DB_NAME || 'pnsdb'
    this.db_port = process.env.DB_PORT || 27017
    this.service_name = 'mongodb'
    this.exampleSchema = new mongoose.Schema({ name: String }) //schema
  }

  connect = () => {
    const dbURI = `mongodb://${this.db_user}:${this.db_password}@${this.service_name}:${this.db_port}/${this.db_name}`
    this.ensureParams()
      .then(() => mongoose.connect(dbURI, { useNewUrlParser: true }))
      .then(() => PNSLogger.info(`\x1b[35m[${this.constructor.name}]\x1b[0m connected to MongoDB Database `))
      .catch(err => PNSLogger.error(`[${this.constructor.name}]  ${err}`))
  }

  testSaveData = () => {
    const Kitten = mongoose.model('Kitten', this.exampleSchema) // model
    const fuffly = new Kitten({ name: 'Geraldine2' })
    return fuffly
      .save()
      .then(() =>
        PNSLogger.info(`\x1b[35m[${this.constructor.name}]\x1b[0m Data was succesfully saved. Test successfully `)
      )
      .catch(err => PNSLogger.error(`[${this.constructor.name}]  ${err}`))
  }

  ensureParams = () =>
    new Promise((resolve, reject) => {
      if (!this.db_user) {
        reject(new Error('Param db_user missing. DB couldn`t be connected'))
      } else if (!this.db_password) {
        reject(new Error('Param db_password missing. DB couldn`t be connected'))
      } else if (!this.service_name) {
        reject(new Error('Param service_name missing. DB couldn`t be connected'))
      } else if (!this.db_port) {
        reject(new Error('Param db_port missing. DB couldn`t be connected'))
      } else if (!this.db_name) {
        reject(new Error('Param db_name missing. DB couldn`t be connected'))
      }
      resolve()
    })
}

export default PNSDBService
