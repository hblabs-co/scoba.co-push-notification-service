import React from 'react'
import '../assets/styles/LeftSideMenu.scss'
//import { DpSearchField } from './index'
import { ScreenDimensionMonitor } from '../helpers'


export default class LeftSideMenu extends React.Component {
  constructor(props) {
    super(props)
    this._maxMenuWidth = '252px'
    this._minMenuWidth = '70px'
    this.appName = 'Servicio de Notificaciones Push'
    this.logo = require(`../assets/img/notification.png`)
    this._staticMenus = [
      { title: 'Dashboard', icon: require(`../assets/img/dashboard.png`) },
      { title: 'Estadísticas', icon: require(`../assets/img/statistics.png`) },
      { title: 'Configuraciones', icon: require(`../assets/img/settings.png`) }
    ]
  }

  componentDidMount() {
    this.props.onMenuSelect(null, this._staticMenus[0])
  }

  getMenuWidth = () => {
    return this.props.menuVisible ? this._maxMenuWidth : this._minMenuWidth
  }

  getLogoDimensions = () => {
    return this.props.menuVisible
      ? { width: '80px', height: '80px' }
      : { width: '40px', height: '40px' }
  }

  handleclick = event => {
    this.props.openOrClose(event)
  }

  getExpandTitle = () => {
    return this.props.menuVisible ? 'Collapse' : '>'
  }

  renderMenus = () => {
    return this._staticMenus.map((menu, index) => {
      return (
        <div
          key={`menu_${index}`}
          className="ls-menu-container"
          onClick={event => this.props.onMenuSelect(event, menu)}
        >
          <img alt={`${menu.title}`} className="ls-menu-img" src={menu.icon} />
          {this.props.menuVisible ? <h4 className="ls-menu-title">{menu.title}</h4> : null}
        </div>
      )
    })
  }

  render() {
    const { menuVisible } = this.props
    return (
      <div className="mainContainerLeftSide" style={{ width: this.getMenuWidth() }}>
        <div className="ls-up-container">
          <div className="ls-logo-container">
            <div>
              <img alt="logo" className="logo" src={this.logo} style={this.getLogoDimensions()} />
            </div>
            {menuVisible && <label className="logo-label">{this.appName}</label>}
          </div>

          <div className="ls-search-container">{/*<DpSearchField width="90%" height="35px" />*/}</div>

          <div className="ls-menus-container">{this.renderMenus()}</div>
        </div>

        <div className="ls-down-container">
          <button className="leftSideMenuButton" onClick={this.handleclick}>
            {this.getExpandTitle()}
          </button>
        </div>
      </div>
    )
  }
}
