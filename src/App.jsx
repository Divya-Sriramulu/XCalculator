import { useState } from 'react';
import './App.css';

function App(){
  const[expression, setExpression] = useState('');
  const[result, setResult] = useState('');

  const handleClick = (value) => {
    if(value === 'C') {
      setExpression('');
      setResult('');
    }else if(value === '='){
      try{
        const evalResult = eval(expression);
        setResult(evalResult.toString());
      }catch{
        setResult('Error');
      }
    }
    else{
      setExpression((prev) => prev + value);
    }
  };

  const buttons = [
     '7', '8', '9', '+',
    '4', '5', '6', '-',
    '1', '2', '3', '*',
    'C', '0', '=', '/'
  ];

  return (
    <div className="calculator">
      <h1>React Calculator</h1>
      <input type="text" value={expression} readOnly />
      {result && <div className="result">{result}</div>}
      <div className="buttons">
        {buttons.map((btn) => (
          <button key={btn} onClick={() => handleClick(btn)}>{btn}</button>
        ))}
      </div>
    </div>
  );
}

export default App;
