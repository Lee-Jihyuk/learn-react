import React from 'react'

const GameCard = () => {
  // logic
  const username = "이지혁";
  // const classData = ["game-card"]

  /**
   * 코드 컨벤션
   * my data
   * - camelCase: myData
   * - snake-case: my-data (html)
   * - PascalCase: MyData
   */

  // view
  return (
    <div className='game-card'>
      <h2>{username}</h2>
      <p>{username}님 카드</p>
      <p>Lv.3, 💎등급</p>
    </div>
  )
}

export default GameCard