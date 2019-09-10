import React from 'react';
import { Provider } from 'react-redux';
import { ReduxStore } from '../actions';

export default class MainApp extends React.Component {
  render() {
    return (
      <Provider store={ReduxStore.getStore()}>
        <div>Hola Mundo desde React Component</div>
      </Provider>
    );
  }
}
