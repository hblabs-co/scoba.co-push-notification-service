import { createStore, applyMiddleware } from 'redux';

import reduxThunk from 'redux-thunk';
import reducers from '../reducers';

class ReduxStore {
  constructor() {
    this.store = createStore(reducers, {}, applyMiddleware(reduxThunk));
  }

  getStore = () => {
    return this.store;
  };
}

export default new ReduxStore();
