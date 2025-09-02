import React, { useReducer } from "react";

export default function Ex7() {
  const initialState = {
    count: 0,
  };
  const countReducer = (state: any, action: any) => {
    switch (action.type) {
      case "INCREASE":
        return { count: state.count + action.payload };
      case "DECREASE":
        return { count: state.count - action.payload };
      default:
        return state;
    }
  };
  const [state, dispatch] = useReducer(countReducer, initialState);
  const increase = () => {
    dispatch({ type: "INCREASE", payload: 1 });
  };
  const decrease = () => {
    dispatch({ type: "DECREASE", payload: 1 });
  };
  return (
    <div>
      <h1> UseReducer</h1>
      <p> giá trị count: {state.count}</p>
      <button onClick={increase}>tăng </button>
      <button onClick={decrease}>giảm</button>
    </div>
  );
}
