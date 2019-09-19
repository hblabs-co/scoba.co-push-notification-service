/* eslint-disable react/no-array-index-key */
/* eslint-disable jsx-a11y/no-static-element-interactions */
import React from 'react'
import '../assets/styles/TopDropDownMenu.scss'

const notificationLogo = require('../assets/img/notification.png')

export default class TopDropDownMenu extends React.Component {
  constructor(props) {
    super(props)
    this.logo = notificationLogo
    this.mainContainer = React.createRef()
  }

  componentDidUpdate(prevProps, prevState, snapshot) {
    const { menuVisible: actualMenuVisible } = this.props
    const { menuVisible: prevMenuVisible } = prevProps
    if (actualMenuVisible !== prevMenuVisible) {
      if (prevMenuVisible) {
        this.makeMenuVisible()
      } else {
        this.makeMenuUnvisible()
      }
    }
  }

  makeMenuVisible = () => {
    this.mainContainer.current.classList.add('menuOnAppear')
    this.mainContainer.current.classList.remove('menuOnDisappear')
  }

  makeMenu = () => {
    const { classList } = this.mainContainer.current
    classList.add('menuOnDisappear')
    classList.remove('menuOnAppear')
  }

  makeMenuUnvisible = () => {
    this.mainContainer.current.classList.add('menuOnDisappear')
    this.mainContainer.current.classList.remove('menuOnAppear')
  }

  handleclick = event => {
    this.props.openOrClose(event)
  }

  onMenuClick = (event, menu) => {
    this.props.openOrClose(event)
    this.props.onMenuSelect(event, menu)
  }

  renderMenus = () => {
    return this.props.menus.map((menu, index) => {
      return (
        <div key={`menu_${index}`} className="dd-menu-container" onClick={event => this.onMenuClick(event, menu)}>
          <img alt={`${menu.title}`} className="dd-menu-img" src={menu.icon} />
          <h4 className="dd-menu-title">{menu.title}</h4>
        </div>
      )
    })
  }

  render() {
    return (
      <div className="mainContainerDropDown" ref={this.mainContainer}>
        {this.renderMenus()}
      </div>
    )
  }
}
/*

    return (
        <div className="mainContainerLeftSide" style={{ width: this.getMenuWidth() }}>
            <div className="ls-up-container">
                <div className="ls-logo-container">
                    <div>
                        <img alt="logo" className="logo" src={this.logo} />
                    </div>
                    {menuVisible && <label className="logo-label">{this.appName}</label>}
                </div>

                <div className="ls-menus-container">{this.renderMenus()}</div>
            </div>

            <div className="ls-down-container">
                <button className="leftSideMenuButton" onClick={this.handleclick}>
                </button>
            </div>
        </div>
    )

*/
