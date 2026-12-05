import Button from "./components/Button"
import { GameCoinCollector } from "./components/GameCoinCollector"
import GreetClassBased from "./components/GreetClassBased"
import GreetFunction from "./components/GreetFunction"

function App(){
  const paraDesign = {
    color:"#00f",
    backgroundColor:"#0f0"
  }

  return(
    <>
    <h1 style={{textAlign:"center",color:"#f00"}}>Hello World</h1>
    <p style={paraDesign}>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Delectus alias officiis ratione ipsum voluptate aliquid possimus accusamus, expedita mollitia eius, voluptas, atque asperiores eveniet impedit fugit! Tempore perferendis tempora ad?</p>
    <GreetFunction user="Komal"/>
    <GreetClassBased user="Snehal"/>
    <Button name1 = "Register"/>
    <Button name1 = "Login"/>
    <Button name1 = "ADD TO CART"/>
    <Button name1 = "BUY NOW"/>
     <GameCoinCollector/>
    </>
   
  )
}

export default App