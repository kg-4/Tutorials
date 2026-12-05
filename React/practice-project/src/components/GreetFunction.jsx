function GreetFunction(props){
    console.log(props)
    return(
        <>
            <p>Welcome <b>{props.user}</b> to React World...</p>
        </>
    )
}
export default GreetFunction