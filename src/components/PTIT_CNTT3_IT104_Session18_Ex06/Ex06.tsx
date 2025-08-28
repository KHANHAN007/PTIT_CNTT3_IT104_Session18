import React from 'react'

const reducer = (state: { text: string }, action: any) => {
    if (action.type === "SET_VALUE") {
        return { ...state, text: action.payload }
    }
    return state;
}
function Ex06() {
  const [state, dispatch] = React.useReducer(reducer, { text: "" });
  return (
      <div>
          <p>Selected gender: {state.text}</p>
        <input type='radio' name="gender" id="male" value="male" onChange={(e)=>{dispatch({type:"SET_VALUE", payload: e.target.value})}} />
        <label htmlFor="male">Male</label>
        <input type='radio' name="gender" id="female" value="female" onChange={(e)=>{dispatch({type:"SET_VALUE", payload: e.target.value})}} />
        <label htmlFor="female">Female</label>
        <input type='radio' name="gender" id="other" value="other" onChange={(e)=>{dispatch({type:"SET_VALUE", payload: e.target.value})}} />
        <label htmlFor="other">Khác</label>
    </div>
  )
}

export default Ex06
