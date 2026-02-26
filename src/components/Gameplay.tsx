import React, { useState } from 'react';
import type { Character, PlacedItem, ItemType } from '../types';
import { TopBar } from './TopBar';
import { Grid } from './Grid';
import { Shop } from './Shop';

interface GameplayProps {
    money: number;
    setMoney: React.Dispatch<React.SetStateAction<number>>;
    character: Character;
    setCharacter: React.Dispatch<React.SetStateAction<Character>>;
    placedItems: PlacedItem[];
    setPlacedItems: React.Dispatch<React.SetStateAction<PlacedItem[]>>;
}

export const Gameplay: React.FC<GameplayProps> = ({
    money,
    setMoney,
    character,
    setCharacter,
    placedItems,
    setPlacedItems,
}) => {
    const [buildModeItem, setBuildModeItem] = useState<ItemType | null>(null);



    return (
        <div style={{
            width: '100vw',
            height: '100vh',
            display: 'flex',
            flexDirection: 'column',
            position: 'relative',
        }}>
            <TopBar
                money={money}
                setMoney={setMoney}
                character={character}
                setCharacter={setCharacter}
            />

            <div style={{ flex: 1, position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <Grid
                    character={character}
                    setCharacter={setCharacter}
                    placedItems={placedItems}
                    setPlacedItems={setPlacedItems}
                    buildModeItem={buildModeItem}
                    setBuildModeItem={setBuildModeItem}
                    money={money}
                    setMoney={setMoney}
                />
            </div>

            <Shop
                buildModeItem={buildModeItem}
                setBuildModeItem={setBuildModeItem}
                money={money}
            />
        </div>
    );
};
