import React from 'react'
import '../../assets/styles/iOSSettings.scss'
import { connect } from 'react-redux'

class iOSSettings extends React.Component {
  componentDidMount() {
    console.log(this.props)
  }

  componentDidUpdate(prevProps, prevState, snapshot) {
    console.log(this.props)
  }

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
          <div className="config_label">
            <p className="config_text">{teamID || 'Unset'}</p>
          </div>
        </div>

        <div className="ios_settings_container">
          <div className="config_label">Public Key</div>
          <div className="config_label">
            <p className="config_text">{publicKey || 'Unset'}</p>
          </div>
        </div>

        <div className="ios_settings_container">
          <div className="config_label">Private Key</div>
          <input type="text" name="name" />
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
/*

{!apnsToken ? (
            <div className="config_label">Unset</div>
          ) : (

          )}

*/
