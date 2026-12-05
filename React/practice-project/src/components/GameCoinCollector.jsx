import React, { useReducer } from 'react'

const initialState = {
    coin :0,
    level:1,
    bonus:0
}
function reducer(state,action){
    switch(action.type){
        case "COLLECT_COIN":
            return{...state,coin:state.coin+1}
        case "LOSS_COIN":
            return{...state ,coin:state.coin-1}
        case "COLLECT_5_COINS":
            return{...state,coin:state.coin+5}
        case "BONUS":
            return{...state,bonus:state.bonus+10}
        case "LEVEL_UP":
           state = {...state,coin:state.coin+state.bonus,bouns:0}
           if(state.coin >= 50){
                return{...state, level:state.level+1,coin}
           }
           else{
                state
           }
        default:
            return state
    }

}


export const GameCoinCollector = () => {
    const [state, dispatch] = useReducer(reducer,initialState)
    console.log(state)
    function handleLevelUP(){
        dispatch({type:"LEVEL_UP"})
    }
  return (
    <>
        <div style={{height:"90vh"}}>
            <h1>GameCoinCollector</h1>
            <h2>COIN : {state.coin}</h2>
            <h2>BONUS COINS : {state.bonus}</h2>
            <button onClick={()=>dispatch({type:"COLLECT_COIN"})}>Collect Coin</button>
            <button onClick={()=>dispatch({type:"LOSS_COIN"})}>Loss Coin</button>
            <button onClick={()=>dispatch({type:"COLLECT_5_COINS"})}>Collect 5 coins</button>
            <button onClick={()=>dispatch({type:"BONUS"})}>Bonus</button>
            <button onClick={handleLevelUp}>LEVEL UP</button>
            
        </div>
    </>
  )
}

export  default GameCoinCollector