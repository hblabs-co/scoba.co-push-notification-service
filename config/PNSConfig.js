class PNSConfig {
    constructor(){
        this.appPort = process.env.PORT || 3000
        this.dev = process.env.NODE_ENV !== 'production'
    }

    getAppPort = () => this.appPort
    isProductionMode = () => this.dev
}


export default new PNSConfig()