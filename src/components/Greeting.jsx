import React from 'react'

const Greeting = () => {
  // logic
  const username = "이지혁";

  /**
   * 코드 컨벤션
   * my data
   * - camelCase: myData
   * - snake-case: my-data (html)
   * - PascalCase: MyData
   */

  // view
  return (
    <div className='greeting'>
      <h2>{username}님 로그인 성공</h2>
      <p>Lv.3, 💎등급</p>
      <p>❤️{username}님, 반갑습니다.❤️</p>
    </div>
  )
}

export default Greeting