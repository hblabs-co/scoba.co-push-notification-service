import React from 'react'
import '../assets/styles/Dashboard.scss'

export default class Settings extends React.Component {
  constructor(props) {
    super(props)
    this.defaultTitle = 'Settings View'
  }

  /*
    TODO
    1. public key
    2. Team ID
    3. App Bundle ID
    4. tipo de app android IOS?? posible soporte para browsers
    5. private KEy upload
    6. Connectar con base de datos. MongoDB
    8. Definir si es una nueva instancia o si hay datos guardados en MongoDB
    9. Ver si hay un token en la base de datos y cuando fue la ultima vez

  */

  render() {
    return (
      <div className="mhome-container">
        <div className="helmer">{this.defaultTitle}</div>
        <div className="helmer">Helmer Made this with ♥ and React JS</div>
      </div>
    )
  }
}
