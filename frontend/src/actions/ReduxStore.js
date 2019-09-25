import { createStore, applyMiddleware, compose } from 'redux'

import reduxThunk from 'redux-thunk'
import reducers from '../reducers'

class ReduxStore {
  constructor() {
    this.composeEnhancers = this.getComposeEnhancer()
    this.store = createStore(reducers, {}, this.composeEnhancers(applyMiddleware(reduxThunk)))
  }

  getStore = () => {
    return this.store
  }

  getComposeEnhancer = () => {
    if (process.env.NODE_ENV === 'production') {
      return compose
    }
    return window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose
  }
}

export default new ReduxStore()
