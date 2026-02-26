import React, { useState, useEffect } from 'react';
import type { Character } from '../types';

interface TopBarProps {
    money: number;
    setMoney: React.Dispatch<React.SetStateAction<number>>;
    character: Character;
    setCharacter: React.Dispatch<React.SetStateAction<Character>>;
}

export const TopBar: React.FC<TopBarProps> = ({ money, setMoney, character, setCharacter }) => {
    const [timeLeft, setTimeLeft] = useState(0);

    useEffect(() => {
        if (character.isWorking && timeLeft > 0) {
            const timer = setTimeout(() => setTimeLeft(prev => prev - 1), 1000);
            return () => clearTimeout(timer);
        } else if (character.isWorking && timeLeft === 0) {
            // Work done
            setCharacter(prev => ({ ...prev, isWorking: false }));
            setMoney(prev => prev + 10);
        }
    }, [character.isWorking, timeLeft, setCharacter, setMoney]);

    const goWorking = () => {
        if (!character.isWorking) {
            setCharacter(prev => ({ ...prev, isWorking: true }));
            setTimeLeft(10);
        }
    };

    return (
        <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '10px 20px',
            background: '#1a1a1a',
            borderBottom: '4px solid #000',
        }}>
            <div style={{ fontSize: '24px', color: '#ffd700' }}>
                💰 {money}u
            </div>
            <div>
                <button
                    onClick={goWorking}
                    disabled={character.isWorking}
                >
                    {character.isWorking ? `Đang làm việc (${timeLeft}s)` : 'Đi làm (+10u / 10s)'}
                </button>
            </div>
        </div>
    );
};
