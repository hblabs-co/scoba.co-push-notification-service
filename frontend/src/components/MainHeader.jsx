import React from 'react'
import '../assets/styles/MainHeader.scss'
import { ScreenDimensionsMonitor } from '../helpers/index'

const profilePictureIcon = require('../assets/img/profile_picture.png')
const hamburgerMenuIcon = require('../assets/img/hamburger_menu_white.png')

class MainHeader extends React.Component {
  constructor(props) {
    super(props)
    this.defaultTitle = 'Default Title'
    this.profilePicture = profilePictureIcon
    this.hamburgerMenu = hamburgerMenuIcon
  }

  componentDidUpdate() {}

  handleclick = event => {
    this.props.openOrClose(event)
  }

  renderHamburgerMenu = () => {
    if (ScreenDimensionsMonitor.isSmallScreen()) {
      return (
        <div className="hambuger_menu_container">
          <img alt="menu" src={this.hamburgerMenu} onClick={this.handleclick} className="hambuger_menu" />
        </div>
      )
    }
    return null
  }

  render() {
    const { title } = this.props
    return (
      <div className="mainHeaderContainer">
        {this.renderHamburgerMenu()}
        <div className="mh-title">{title}</div>
        <div className="mh-profile-img-container">
          <img alt="profilpic" src={this.profilePicture} className="mh-profile-img" />
        </div>
      </div>
    )
  }
}

export default MainHeader
