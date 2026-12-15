
import { useState } from 'react';

export const App = () => {
  const [count, setCount] = useState(0);

  const addOne = () => {
<<<<<<< HEAD
    setCount(valorAtual => valorAtual + 1);
  };

  const add100 = () => {
    setCount(valorAtual => valorAtual + 100);
=======
    setCount(countatual => countatual + 1);
  };

  const add100 = () => {
    setCount(countatual => countatual + 100);
>>>>>>> 8d78b1c (Corrige regra ESLint)
  };

  // DON'T change the code below
  const increase = () => {
    if (count % 5 === 0) {
      add100();
    }

    addOne();
  };

  return (
    <div className="App">
      <h1 className="App__title">Count: {count}</h1>

      <button type="button" className="App__add-one" onClick={addOne}>
        Add 1
      </button>

      <button type="button" className="App__add-100" onClick={add100}>
        Add 100
      </button>

      <button type="button" className="App__increase" onClick={increase}>
        Increase
      </button>
    </div>
  );
};
