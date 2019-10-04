const INITIAL_STATE = {
  settings: {
    ios: []
  }
}

const TestReducer = (state = INITIAL_STATE, action) => {
  switch (action.type) {
    case 'NEW_IOS_CONFIG_DATA':
      return {
        ...state,
        id: action.id,
        settings: {
          ios: {
            ...state.settings.ios,
            apnsToken: action.payload.apnsToken,
            teamID: action.payload.teamID,
            publicKey: action.payload.publicKey
          }
        }
      }
    case 'NEW_APPLE_TEAM_ID':
      return { ...state, id: action.id, settings: { ios: { ...state.settings.ios, teamID: action.payload } } }
    case 'NEW_APPLE_PUBLIC_KEY':
      return { ...state, id: action.id, settings: { ios: { ...state.settings.ios, publicKey: action.payload } } }
    case 'NEW_APNS_TOKEN':
      return { ...state, id: action.id, settings: { ios: { ...state.settings.ios, apnsToken: action.payload } } }
    /*case 'FETCH_DATA':
        //console.log('FETCH_DATA was triggered' )
        return {...state, id: action.id, data: action.payload }
      case 'DATA_CHANGE':
          //console.log('DATA_CHANGE was triggered' )
        return {...state, id: action.id, data: action.payload }
      case 'FETCH_PUBLICATION_DATA':
        return {...state, id: action.id, publications: action.payload }
      case 'FETCH_ISSUE_DATA':
          return {...state, id: action.id, issueList: action.payload }*/
    default:
      return state
  }
}

export default TestReducer
