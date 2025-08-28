import React from 'react'

const reducer = (state: { text: string }, action: any) => {
    if (action.type === "SET_VALUE") {
        return { ...state, text: action.payload }
    }
    return state;
}

function Ex05() {
    const [state, dispatch] = React.useReducer(reducer, { text: "" });
  return (
    <div>
      <p>{state.text}</p>
      <input type="text" placeholder='Nhập gì đó...' onChange={(e) => dispatch({ type: "SET_VALUE", payload: e.target.value })} />
    </div>
  )
}

export default Ex05
