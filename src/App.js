import './App.css';
import { useState } from 'react';

function App() {
  let [cnt, quantity] = useState(0);
  return (
    <div id="ctr">
      <h1>Counter App</h1>
      <div id="num">
        <button className="plus" onClick={() => quantity(cnt + 1)}>+</button>
        {cnt}
        <button className="minus" disabled={cnt === 0} onClick={() => quantity(cnt - 1)}>-</button>
      </div>
    </div>
  );
}

export default App;
