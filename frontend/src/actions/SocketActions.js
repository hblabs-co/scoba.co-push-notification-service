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
      //dispatch()
    })

    socket.on('NEW_DUMMY_DATA', data => {
      console.log(data)
    })
  }
}

export const logServer = () => {
  console.log(socket)
}
