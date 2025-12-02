import Button from "./Button"
const Buttons = ( { clickHandler, sendHandler, clearHandler}) => {
    return (
        <div id="buttonPanel">
            <Button handleClick={clickHandler} isOperator='True' label='+' />
            <Button handleClick={clickHandler} label='7' />
            <Button handleClick={clickHandler} label='8' />
            <Button handleClick={clickHandler} label='9' />
            
            <Button handleClick={clickHandler} isOperator='True' label='-' />
            <Button handleClick={clickHandler} label='4' />
            <Button handleClick={clickHandler} label='5' />
            <Button handleClick={clickHandler} label='6' />
            
            <Button handleClick={clickHandler} isOperator='True' label='*' />
            <Button handleClick={clickHandler} label='1' />
            <Button handleClick={clickHandler} label='2' />
            <Button handleClick={clickHandler} label='3' />
            
            <Button handleClick={clickHandler} isOperator='True' label='/' />
            <Button handleClick={clickHandler} label='0' />
            <Button handleClick={clickHandler} label='.' />
            <Button handleClick={sendHandler} isOperator='True' label='=' />
            
            <Button handleClick={clearHandler} isOperator='True' label='C' />
        </div>
    );

}

export default Buttons;
