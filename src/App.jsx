import { useReducer, useState } from 'react'
import './App.css'



const initialState = {
  step: 1,
  formData:{
  userName:"",
  city: "",
  },
};

function reducer(state, action) {
  if (action.type === "name") {
  return {
    ...state,
    formData: {
      ...state.formData,
      userName: action.payload,
    },
  };
}
  if (action.type === "city") {
  return {
    ...state,
    formData: {
      ...state.formData,
      city: action.payload,
    },
  };
}

  if (action.type === "next") {
    return { ...state, step: state.step + 1 };
  }

  if (action.type === "back") {
    return { ...state, step: state.step - 1 };
  }

  if (action.type === "reset") {
    return initialState;
  }

  return state;
}

    
function App() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div>
      <h1>Multi Step Form</h1>

      {state.step === 1 && (
        <div>
        <h2>Step 1: Enter your name</h2>

        <input type="text"
        placeholder='enter name' 
        value={state.formData.userName}
        onChange={(e) => 
        dispatch({ type : "name", payload: e.target.value})
      } 
    />

      <button onClick={() => dispatch({type: "next"})}>Next</button>
    </div>
     )}

     {state.step === 2 && (
      <div>
        <h2>
          Enter your city
        </h2>

        <input type="text"
        placeholder='enter city' 
        value={state.city}
        onChange={(e) =>
        dispatch({ type: "city", payload: e.target.value })
        }
      />
      <button onClick={() => dispatch({ type: "back" })}>black</button>
      <button onClick={() => dispatch({ type: "next"})}>Submit</button>
      </div>
     )}

     {state.step === 3 && (
      <div>
        <h2> FOrm Submitted</h2>

        <p>Name: {state.userName}</p>
        <p>City: {state.city}</p>

        <button onClick={() => dispatch({ type: "reset"})}>Reset</button>
      </div>
     )}
    </div>
  );
}
export default App;

  