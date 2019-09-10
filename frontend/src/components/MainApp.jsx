import React from 'react'
import { Provider } from 'react-redux'
import { ReduxStore } from '../actions'

export default class MainApp extends React.Component {
  hola = () => {
    console.log('hola')
  }

  render() {
    return (
      <Provider store={ReduxStore.getStore()}>
        <div className="hola">Hola Mundo desde React Components</div>
      </Provider>
    )
  }
}
