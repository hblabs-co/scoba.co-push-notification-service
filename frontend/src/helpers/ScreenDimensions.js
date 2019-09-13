import ScreenDimensionsMonitor from './ScreenDimensionsMonitor'

class ScreenDimensions {
    constructor(appRef) {
      this.appRef = appRef
      this._isSmallScreen = false
      this.didSetSmall = false
      this.iOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream
      this.updateWindowDimensionsFirstTime()
      window.addEventListener('resize', this.updateWindowDimensions);
    }

    getInstace = () => this

    getScreenWidth = () => ScreenDimensionsMonitor.getWidth()

    getScreenHeight = () => ScreenDimensionsMonitor.getHeight()

    isSmallScreen = () => {
      return this._isSmallScreen
    }

    updateWindowDimensionsFirstTime = () => {
      if (this.iOS) {
        ScreenDimensionsMonitor.setWidth(screen.width)
        ScreenDimensionsMonitor.setHeight(screen.height)
      } else {
        ScreenDimensionsMonitor.setWidth(window.innerWidth)
        ScreenDimensionsMonitor.setHeight(window.innerHeight)
      }
      this._isSmallScreen = ScreenDimensionsMonitor.getWidth() < '600'
      ScreenDimensionsMonitor.setSmallScreen(this._isSmallScreen)
    }

    updateWindowDimensions = () => {

      this.updateWindowDimensionsFirstTime()

      if (this._isSmallScreen && !this.didSetSmall) {
        this.didSetSmall = true
        this.appRef.forceUpdate()
      }

      if (!this._isSmallScreen && this.didSetSmall) {
        this.didSetSmall = false
        this.appRef.forceUpdate()
      }
    }

    deleteInstace = () => {
      window.removeEventListener('resize', this.updateWindowDimensions);
    }
}

export default ScreenDimensions