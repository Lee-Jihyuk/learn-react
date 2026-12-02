import React, { useEffect, useState } from 'react'

const Counter = () => {
  // logic
  // let num = 0;
  const [num, setNum] = useState(0);

  const handleIncrease = () => {
    // num = num + 1;
    // num += 1;
    setNum(num + 1)
  }
  const handleDecrease = () => {
    // num = num - 1;
    // num -= 1;
    
    setNum(num > 0 ? num - 1 : num);
  }

  // useState: state의 변경이 일어나면 실행할 로직
  useEffect(() => {
    // num이라는 state의 변경이 일어날때마다 실행될 로직
    console.log(`값이 변경되었습니다: ${num}`);
  }, [num]);


  // view
  return (
    <div style={{textAlign: "center"}}>
      <h1>{num}</h1>
      <div className='button-area'></div>
      <button type='button' onClick={handleIncrease}>+</button>
      <button type='button' onClick={handleDecrease}>-</button>
    </div>
  )
}

export default Counter