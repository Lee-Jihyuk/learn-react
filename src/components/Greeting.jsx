import React from 'react'

const Greeting = ({playerName, level, tierName, tier}) => {
  // logic
  const classData = `game-card tier-${tier}`

  /**
   * 코드 컨벤션
   * my data
   * - camelCase: myData
   * - snake-case: my-data (html)
   * - PascalCase: MyData
   */

  // view
  return (
    <div className={classData}>
      <h2>로그인 성공</h2>
      <p>Lv.{level}, {tierName}</p>
      <p>❤️{playerName}님❤️</p>
    </div>
  )
}

export default Greeting