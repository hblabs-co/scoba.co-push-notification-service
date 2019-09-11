import React from 'react'
import '../assets/styles/MainHeader.scss'

class MainHeader extends React.Component {
  constructor(props) {
    super(props)
    this.defaultTitle = 'Default Title'
    this.profilePicture = require(`../assets/img/profile_picture.png`)
  }

  render() {
    const { title } = this.props
    return (
      <div className="mainHeaderContainer">
        <div className="mh-title">{title}</div>
        <div className="mh-profile-img-container">
          <img alt="profilpic" src={this.profilePicture} className="mh-profile-img" />
        </div>
      </div>
    )
  }
}

export default MainHeader
