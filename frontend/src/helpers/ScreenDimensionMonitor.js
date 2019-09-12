
class ScreenDimensionsMonitor {
    constructor(appRef) {
      this.appRef = appRef
      this.width = 0
      this.height = 0
      this._isSmallScreen = false
      this.didSetSmall = false
      this.iOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream
      this.updateWindowDimensionsFirstTime()
      window.addEventListener('resize', this.updateWindowDimensions);
    }

    getInstace = () => this

    getScreenWidth = () =>  this.width

    getScreenHeight = () => this.height

    isSmallScreen = () => {
      return this._isSmallScreen
    }

    updateWindowDimensionsFirstTime = () => {
      if (this.iOS) {
        this.width = screen.width
        this.height = screen.height
      } else {
        this.width = window.innerWidth
        this.height = window.innerHeight
      }
      this._isSmallScreen = this.width < '600'
      console.log(this.width)
    }

    updateWindowDimensions = () => {

      if (this.iOS) {
        this.width = screen.width
        this.height = screen.height
      } else {
        this.width = window.innerWidth
        this.height = window.innerHeight
      }
      
      this._isSmallScreen = this.width < '600'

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

export default ScreenDimensionsMonitor