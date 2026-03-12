import { useRef, useState } from 'react';

export const useCalculator = () => {
  const [formula, setFormula] = useState('');
  const [number, setNumber] = useState('0');
  const [prevNumber, setPrevNumber] = useState('0');
  const lastOperation = useRef('');

  const buildNumber = (numberString: string) => {
    if (number.includes('.') && numberString === '.') return;

    if (number === '0' || number === '-0') {
      if (numberString === '.') {
        setNumber(number + numberString);
      } else {
        setNumber(numberString);
      }
    } else {
      setNumber(number + numberString);
    }
  };

  const clean = () => {
    setNumber('0');
    setPrevNumber('0');
    setFormula('');
    lastOperation.current = '';
  };

  const toggleSign = () => {
    if (number.includes('-')) {
      setNumber(number.replace('-', ''));
    } else {
      setNumber('-' + number);
    }
  };

  const deleteLast = () => {
    if (number.length === 1 || (number.length === 2 && number.includes('-'))) {
      setNumber('0');
      return;
    }
    setNumber(number.slice(0, -1));
  };

  const setOperation = (op: string, symbol: string) => {
  if (prevNumber !== '0' && number !== '0') {
    const prev = parseFloat(prevNumber);
    const curr = parseFloat(number);
    let result = 0;
    switch (lastOperation.current) {
      case '+': result = prev + curr; break;
      case '-': result = prev - curr; break;
      case '*': result = prev * curr; break;
      case '/': result = prev / curr; break;
    }
    setPrevNumber(String(result));
    setFormula(String(result) + ' ' + symbol);
    setNumber('0');
  } else {
    setPrevNumber(number);
    setFormula(number + ' ' + symbol);
    setNumber('0');
  }
  lastOperation.current = op;
};

  const divideOperation = () => setOperation('/', '÷');
  const multiplyOperation = () => setOperation('*', '×');
  const subtractOperation = () => setOperation('-', '-');
  const addOperation = () => setOperation('+', '+');

  const calculateResult = () => {
    const prev = parseFloat(prevNumber);
    const curr = parseFloat(number);
    let result = 0;

    switch (lastOperation.current) {
      case '+': result = prev + curr; break;
      case '-': result = prev - curr; break;
      case '*': result = prev * curr; break;
      case '/': result = prev / curr; break;
      default: return;
    }

    setFormula(`${prevNumber} ${lastOperation.current} ${number}`);
    setNumber(String(result));
    setPrevNumber('0');
    lastOperation.current = '';
  };

  return {
    formula,
    number,
    prevNumber,
    buildNumber,
    clean,
    toggleSign,
    deleteLast,
    divideOperation,
    multiplyOperation,
    subtractOperation,
    addOperation,
    calculateResult,
  };
};