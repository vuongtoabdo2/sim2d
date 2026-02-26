import { useState } from 'react';
import './App.css';
import { Home } from './components/Home';
import { Gameplay } from './components/Gameplay';
import type { Character, Gender, PlacedItem } from './types';

function App() {
  const [screen, setScreen] = useState<'Home' | 'Gameplay'>('Home');
  const [money, setMoney] = useState(1000);
  const [character, setCharacter] = useState<Character | null>(null);
  const [placedItems, setPlacedItems] = useState<PlacedItem[]>([]);

  const handleStart = (gender: Gender) => {
    setCharacter({
      gender,
      x: 5, // Center start
      y: 5,
      isWorking: false,
      interactionState: 'idle',
    });
    setScreen('Gameplay');
  };

  return (
    <div className="app-container">
      {screen === 'Home' && <Home onStart={handleStart} />}
      {screen === 'Gameplay' && character && (
        <Gameplay
          money={money}
          setMoney={setMoney}
          character={character}
          setCharacter={setCharacter as React.Dispatch<React.SetStateAction<Character>>}
          placedItems={placedItems}
          setPlacedItems={setPlacedItems}
        />
      )}
    </div>
  );
}

export default App;
