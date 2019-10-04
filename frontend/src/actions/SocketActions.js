import io from 'socket.io-client'
//import ReduxStore from './ReduxStore'

//let fetchs = 0
let socket

export const listenServer = () => dispatch => {
  if (!socket) {
    socket = io(`${window.location.host}`, {
      path: '/socket_connection'
    })
    socket.on('connect', () => {
      console.log(`client socket connection established connectionID = ${socket.id}`)
      socket.on('NEW_APPLE_TEAM_ID', ({ teamID }) => {
        dispatch({ type: 'NEW_APPLE_TEAM_ID', payload: teamID })
      })
      socket.on('NEW_APPLE_PUBLIC_KEY', ({ publicKey }) => {
        dispatch({ type: 'NEW_APPLE_PUBLIC_KEY', payload: publicKey })
      })
      socket.on('NEW_APNS_TOKEN', ({ apnsToken }) => {
        dispatch({ type: 'NEW_APNS_TOKEN', payload: apnsToken })
      })
      socket.on('NEW_IOS_CONFIG_DATA', data => {
        dispatch({ type: 'NEW_IOS_CONFIG_DATA', payload: data })
      })
    })
  }
}

export const logServer = () => {
  console.log(socket)
}
