export const Hola = () => {
  console.log('hola desde')
}

export const Hola2 = () => {
  console.log('hola 2')
}

export const sendNotification = (message = '') => dispatch => {
  console.log(message)
  dispatch({ type: 'NOTIFICATION_SCHEDULED', payload: null })
}
