import React from "react"

class GreetClassBased extends React.Component{
    render(){
        return(
            <h1>Welcome {this.props.user} from Class Based COMPONETS</h1>
        )
    }
}
export default GreetClassBased