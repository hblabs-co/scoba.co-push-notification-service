class ScreenDimensionsMonitor {
    constructor(){
        this.width = 0
        this.height = 0
        this.isSmall = false
    }

    setHeight = (height) => {
        this.height = height
    }

    setWidth = (width) => {
        this.width = width
    }

    setSmallScreen = (isSmall) => {
        this.isSmall = isSmall
    }

    getHeight = () => this.height

    getWidth = () => this.width

    isSmallScreen = () => this.isSmall

}

export default new ScreenDimensionsMonitor()