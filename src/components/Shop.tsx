import React from 'react';
import { SHOP_ITEMS } from '../types';
import type { ItemType } from '../types';

interface ShopProps {
    buildModeItem: ItemType | null;
    setBuildModeItem: React.Dispatch<React.SetStateAction<ItemType | null>>;
    money: number;
}

export const Shop: React.FC<ShopProps> = ({ buildModeItem, setBuildModeItem, money }) => {
    return (
        <div style={{
            padding: '20px',
            background: '#222',
            borderTop: '4px solid #000',
            display: 'flex',
            gap: '15px',
            overflowX: 'auto',
            alignItems: 'center',
        }}>
            <div style={{ fontWeight: 'bold', marginRight: '20px' }}>
                🛒 Cửa hàng
            </div>

            {SHOP_ITEMS.map(item => (
                <button
                    key={item.id}
                    onClick={() => {
                        if (buildModeItem === item.id) {
                            setBuildModeItem(null); // Cancel
                        } else {
                            setBuildModeItem(item.id);
                        }
                    }}
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        background: buildModeItem === item.id ? '#4CAF50' : '#444',
                        opacity: money < item.price ? 0.5 : 1,
                        cursor: money < item.price ? 'not-allowed' : 'pointer',
                        padding: '10px',
                        border: buildModeItem === item.id ? '4px solid #fff' : '4px solid #111',
                    }}
                    disabled={money < item.price && buildModeItem !== item.id}
                >
                    <div style={{
                        width: `${item.width * 20}px`,
                        height: `${item.height * 20}px`,
                        backgroundColor: item.color,
                        marginBottom: '10px',
                        border: '2px solid #000'
                    }}></div>
                    <span>{item.name}</span>
                    <span style={{ color: '#ffd700', fontSize: '12px', marginTop: '5px' }}>{item.price}u</span>
                </button>
            ))}

            {buildModeItem && (
                <button
                    onClick={() => setBuildModeItem(null)}
                    style={{ background: '#f44336', marginLeft: 'auto' }}
                >
                    Hủy xây dựng
                </button>
            )}
        </div>
    );
};
