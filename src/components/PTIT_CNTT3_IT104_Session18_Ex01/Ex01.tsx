import React from 'react'

function Ex01() {
    const InitialState = { count: 0 };
    const reducer = (state:{ count: number }, action:string) => {
        return { count: state.count + 1 };
    }
    const [state, dispatch] = React.useReducer(reducer, InitialState);
    return (
    <div>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch("")}>Increment</button>
    </div>
  )
}

export default Ex01
