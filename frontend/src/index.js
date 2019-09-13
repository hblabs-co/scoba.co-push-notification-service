import React from 'react'
import ReactDOM from 'react-dom'
import { Provider } from 'react-redux'
import { MainApp } from './components'
import { ReduxStore } from './actions'


ReactDOM.render(
    <Provider store={ReduxStore.getStore()}>
        <MainApp />
    </Provider>
, document.getElementById('root'))
