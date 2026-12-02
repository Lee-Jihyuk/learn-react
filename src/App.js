import Counter from "./components/Counter";
import GameCard from "./components/GameCard";
import Greeting from "./components/Greeting";

function App() {
  //logic
  const handleDuo = (playerName, tierName) => {
    console.log(`${playerName}(${tierName})님에게 듀오를 신청하였습니다.`);
  };

  //view
  return (
    <div className="App">
      <GameCard
        playerName={"이지혁"}
        level={3}
        tierName={"🥈실버"}
        tier={"silver"}
        onDuo={handleDuo}
      />
      <Greeting
        playerName={"이지혁"}
        level={3}
        tierName={"🥈실버"}
        tier={"silver"}
      />

      <GameCard
        playerName={"홍진호"}
        level={17}
        tierName={"🥇골드"}
        tier={"gold"}
        onDuo={handleDuo}
      />
      <Greeting
        playerName={"홍진호"}
        level={17}
        tierName={"🥇골드"}
        tier={"gold"}
      />

      <GameCard
        playerName={"강민"}
        level={25}
        tierName={"💎다이아"}
        tier={"diamond"}
        onDuo={handleDuo}
      />
      <Greeting
        playerName={"강민"}
        level={25}
        tierName={"💎다이아"}
        tier={"diamond"}
      />

      <GameCard
        playerName={"페이커"}
        level={50}
        tierName={"👑챌린저"}
        tier={"challenger"}
        onDuo={handleDuo}
      />
      <Greeting
        playerName={"페이커"}
        level={50}
        tierName={"👑챌린저"}
        tier={"challenger"}
      />
      <Counter />
    </div>
  );
}

export default App;
