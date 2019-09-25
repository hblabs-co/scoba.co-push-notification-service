import { createStore, applyMiddleware, compose } from 'redux'

import reduxThunk from 'redux-thunk'
import reducers from '../reducers'

class ReduxStore {
  constructor() {
    this.composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose
    this.store = createStore(reducers, {}, this.composeEnhancers(applyMiddleware(reduxThunk)))
  }

  getStore = () => {
    return this.store
  }
}

export default new ReduxStore()
