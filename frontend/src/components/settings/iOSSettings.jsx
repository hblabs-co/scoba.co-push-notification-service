/* eslint-disable react/button-has-type */
import React from 'react'
import '../../assets/styles/iOSSettings.scss'
import { connect } from 'react-redux'
import { AnimatedModal } from '../base'

const editSettingsImg = require('../../assets/img/edit.png')
const uploadSettingsImg = require('../../assets/img/upload.png')

class iOSSettings extends React.Component {
  constructor(props) {
    super(props)
    this.state = {}
  }

  componentDidMount() {
    //console.log(this.props)
  }

  componentDidUpdate(prevProps, prevState, snapshot) {
    //console.log(this.props)
  }

  changeTeamID = event => {
    this.iosSettingsModal.show()
    // THIS API ENDPOINT CALL works.
    /*fetch(`/pns/api/v1/change_apple_team/?id=${'HOLAHOL'}`, { method: 'POST' })
      .then(res => res.json())
      .then(res => console.log(res))
      .catch(err => console.log(err))*/
  }

  changePublicKey = event => {
    fetch(`/pns/api/v1/change_public_key/?key=${'newKey'}`, { method: 'POST' })
      .then(res => res.json())
      .then(res => console.log(res))
      .catch(err => console.log(err))
  }

  uploadPrivateKey = () => {}

  render() {
    const {
      settings: {
        ios: { teamID, publicKey, apnsToken }
      }
    } = this.props.testReducer

    return (
      <div className="settings_view_container">
        <div className="ios_settings_container">
          <div className="config_label">Apple Team ID</div>
          <div className="config_text_wrapper">
            <div className="config_text">{teamID || 'Unset'}</div>
            <img alt="edit team ID" className="edit-settings-img" src={editSettingsImg} onClick={this.changeTeamID} />
          </div>
        </div>

        <div className="ios_settings_container">
          <div className="config_label">Public Key</div>
          <div className="config_text_wrapper">
            <div className="config_text">{publicKey || 'Unset'}</div>
            <img
              alt="edit public key"
              className="edit-settings-img"
              src={editSettingsImg}
              onClick={this.changePublicKey}
            />
          </div>
        </div>

        <div className="ios_settings_container">
          <div className="config_label">Private Key</div>
          <div className="config_text_wrapper">
            <div className="config_text">Unset</div>
            <img
              alt="upload private key"
              className="edit-settings-img"
              src={uploadSettingsImg}
              onClick={this.uploadPrivateKey}
            />
          </div>
        </div>

        <div className="ios_settings_container">
          <div className="config_label">Actual Token</div>

          {!apnsToken ? (
            <div className="config_label">
              <p className="config_text">{publicKey || 'Unset'}</p>
            </div>
          ) : (
            <div className="config_label_token">
              <p className="token_text">{apnsToken}</p>
            </div>
          )}
        </div>
        <AnimatedModal
          ref={ref => {
            this.iosSettingsModal = ref
          }}
        />
      </div>
    )
  }
}

const mapStateToProps = reducers => {
  return { testReducer: reducers.TestReducer }
}

export default connect(
  mapStateToProps,
  null
)(iOSSettings)
