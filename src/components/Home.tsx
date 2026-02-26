import React from 'react';
import type { Gender } from '../types';

interface HomeProps {
    onStart: (gender: Gender) => void;
}

export const Home: React.FC<HomeProps> = ({ onStart }) => {
    return (
        <div style={{ textAlign: 'center', padding: '50px' }}>
            <h1>The Sims 2.5D</h1>
            <p>Chọn nhân vật của bạn</p>

            <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', marginTop: '40px' }}>
                <button onClick={() => onStart('Male')} style={{ fontSize: '24px', padding: '20px' }}>
                    Nam 👨
                </button>
                <button onClick={() => onStart('Female')} style={{ fontSize: '24px', padding: '20px' }}>
                    Nữ 👩
                </button>
            </div>
        </div>
    );
};
