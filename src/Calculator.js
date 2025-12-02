import React from 'react';
import Buttons from "./Buttons"
import Display from "./Display"

function Calculator() {
  const [display, setDisplay] = React.useState('');

  const [appending, setAppending] = React.useState(true);
  
  const appendToDisplay = (val) => {
    let temp;
    if (appending) {
        temp = display + val 
    } else {
        temp = val;
        setAppending(true);
     }
     setDisplay( temp );
  };

  const calculate = () => {
    let answer;
    try {
        answer = eval(display);
    } catch (e) {
        answer = "ERROR";
    }
    setDisplay( answer );
    setAppending(false);
  };

  const clear = () => {
      setDisplay( '' );
    };

  return (
    <div className="calculator">
      <Display txt={display} />
      <Buttons
        clickHandler={ appendToDisplay }
        sendHandler={ calculate }
        clearHandler={clear } />
    </div>
  );
}

export default Calculator;
