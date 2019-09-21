import React from 'react'
import '../assets/styles/Dashboard.scss'
import { connect } from 'react-redux'
import * as AllActions from '../actions'

class Dashboard extends React.Component {
  constructor(props) {
    super(props)
    this.defaultTitle = 'Dashboard View'
  }

  sendNotification = () => {
    this.props.sendNotification()
  }

  render() {
    return (
      <div className="mhome-container">
        <div className="helmer">{this.defaultTitle}</div>
        <div className="helmer">Helmer Made this with ♥ and React JS :) :)</div>
        <button type="button" onClick={this.sendNotification}>
          Send Notification
        </button>
      </div>
    )
  }
}

export default connect(
  null,
  AllActions
)(Dashboard)
