const INITIAL_STATE = {
  /*data: [],
  publications : [],
  issueList: []*/
};

const TestReducer = (state = INITIAL_STATE, action) => {
  switch (action.type) {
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
      return state;
  }
};

export default TestReducer;
