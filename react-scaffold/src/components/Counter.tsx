import React, { useState } from 'react';

interface CounterProps {
  initialValue?: number;
  step?: number;
}

const Counter: React.FC<CounterProps> = ({ initialValue = 0, step = 1 }) => {
  const [count, setCount] = useState(initialValue);

  const increment = () => setCount(count + step);
  const decrement = () => setCount(count - step);
  const reset = () => setCount(initialValue);

  return (
    <div className="counter-section">
      <h2>计数器组件</h2>
      <p>当前计数: {count}</p>
      <div>
        <button onClick={increment}>增加 {step}</button>
        <button onClick={decrement}>减少 {step}</button>
        <button onClick={reset}>重置</button>
      </div>
    </div>
  );
};

export default Counter;