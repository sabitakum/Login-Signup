function Heading(props){
    return <>
        <h1>{props.title}</h1>
        <input type="text"placeholder={props.input1}/>
        <input type="text"placeholder={props.input2} />


      {/*<input type="text"placeholder={props.input3} /> 
         <input type="text"placeholder={props.input4} />   */}


        {props.input3 &&(<input type="txt"placeholder={props.input3}/>)}
        {props.input4 &&(<input type="txt"placeholder={props.input4}/>)}

        <button>{props.button}</button>
        <p>{props.text}</p> 

        </>;
    
}
export default Heading;