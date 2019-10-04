import React from 'react'
import { connect } from 'react-redux'
import * as AllActions from '../actions'
import '../assets/styles/MainApp.scss'
import { MainHeader, LeftSideMenu, TopDropDownMenu, Dashboard, Statistics, Settings } from './index'
import { ScreenDimensions } from '../helpers'

const dashboardIcon = require('../assets/img/dashboard.png')
const statisticsIcon = require('../assets/img/statistics.png')
const settingsIcon = require('../assets/img/settings.png')

class MainApp extends React.Component {
  constructor(props) {
    super(props)
    this._maxMenuWidth = '250px'
    this._minMenuWidth = '70px'
    this.screenMonitor = new ScreenDimensions(this)
    this.mainDropDownMenu = React.createRef()
    this.dafaultHeaderTitle = 'Default App Header Title'
    this.state = {
      _menuVisible: true,
      headerTitle: this.dafaultHeaderTitle
    }
    this._staticMenus = [
      { title: 'Dashboard', icon: dashboardIcon },
      { title: 'Estadísticas', icon: statisticsIcon },
      { title: 'Configuraciones', icon: settingsIcon }
    ]
  }

  componentDidMount() {
    this.setState({ headerTitle: this._staticMenus[2].title }) // first settings
    this.props.listenServer()
  }

  componentWillUnmount() {
    this.screenMonitor.deleteInstace()
    delete this.screenMonitor
  }

  handleOpenOrClose = event => {
    this.setState((prevState, props) => ({
      _menuVisible: !prevState._menuVisible
    }))
  }

  handleMenuSelection = (event, menu) => {
    if (this.state.headerTitle !== this.dafaultHeaderTitle) {
      this.setState({ headerTitle: menu.title })
    }
  }

  switchContent = () => {
    switch (this.state.headerTitle) {
      case 'Dashboard':
        return <Dashboard />
      /*case 'Estadísticas':
        return <Statistics />*/
      case 'Configuraciones':
        return <Settings />
      default:
        return <Dashboard />
    }
  }

  render() {
    const { headerTitle, _menuVisible } = this.state

    return (
      <div className="App">
        {!this.screenMonitor.isSmallScreen() && (
          <LeftSideMenu
            menus={this._staticMenus}
            menuVisible={_menuVisible}
            openOrClose={this.handleOpenOrClose}
            onMenuSelect={(event, menu) => this.handleMenuSelection(event, menu)}
          />
        )}

        <div className="mainAppContainer">
          <MainHeader
            menuVisible={_menuVisible}
            openOrClose={this.handleOpenOrClose}
            dropDownMenuRef={this.mainDropDownMenu}
            title={headerTitle}
          />
          {this.screenMonitor.isSmallScreen() && (
            <TopDropDownMenu
              ref={this.mainDropDownMenu}
              menus={this._staticMenus}
              menuVisible={_menuVisible}
              openOrClose={this.handleOpenOrClose}
              onMenuSelect={(event, menu) => this.handleMenuSelection(event, menu)}
            />
          )}
          {this.switchContent()}
        </div>
      </div>
    )
  }
}

export default connect(
  null,
  AllActions
)(MainApp)
