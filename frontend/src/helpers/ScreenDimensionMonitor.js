class ScreenDimensionsMonitor {
    constructor() {
      this.state = { width: 0, height: 0 }
      this.updateWindowDimensions = this.updateWindowDimensions.bind(this);
    }
    
    componentDidMount() {
      this.updateWindowDimensions();
      window.addEventListener('resize', this.updateWindowDimensions);
    }
    
    componentWillUnmount() {
      window.removeEventListener('resize', this.updateWindowDimensions);
    }
    
    updateWindowDimensions = () => {
      this.setState({ width: window.innerWidth, height: window.innerHeight });
    }

    getScreenWidth = () =>  this.state.width

    getScreenHeight = () => this.state.height

    isSmallScreen = () => {
      return this.getScreenWidth > '600' ? true : false
    }

    rerenderOnResize = (app) => {
      
    }
}

export default new ScreenDimensionsMonitor()