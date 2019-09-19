import { APNService } from '../services'
import { PNSLogger } from '../config'

class APNSManager {
  constructor() {
    // TODO: error cada 30 minutos nuevo token no se esta generando correctamente
    this.apnService = new APNService()
    this.notifications = []
  }

  getAPNService = () => this.apnService

  addNotification = notification => {
    this.notifications.push(notification)
    PNSLogger.info(`\x1b[35m[${this.constructor.name}]\x1b[0m New Notification added.`)
  }
}

export default APNSManager
