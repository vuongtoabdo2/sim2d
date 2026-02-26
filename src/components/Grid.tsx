import React, { useState, useEffect, useCallback } from 'react';
import type { Character, ItemType, PlacedItem } from '../types';
import { getSpriteForItem, MALE_SPRITE_SHEET, FEMALE_SPRITE_SHEET, TILE_SPRITE } from '../assets/sprites';
import { ITEMS } from '../types';

interface GridProps {
    character: Character;
    setCharacter: React.Dispatch<React.SetStateAction<Character>>;
    placedItems: PlacedItem[];
    setPlacedItems: React.Dispatch<React.SetStateAction<PlacedItem[]>>;
    buildModeItem: ItemType | null;
    setBuildModeItem: React.Dispatch<React.SetStateAction<ItemType | null>>;
    money: number;
    setMoney: React.Dispatch<React.SetStateAction<number>>;
}

const GRID_SIZE = 10;
const TILE_WIDTH = 64;
const TILE_HEIGHT = 32;
const FPS = 30; // 30 frames per second for smooth movement

// Isometric projection math
const getIsometricPos = (x: number, y: number) => {
    const screenX = (x - y) * (TILE_WIDTH / 2);
    const screenY = (x + y) * (TILE_HEIGHT / 2);
    return { left: screenX, top: screenY };
};

export const Grid: React.FC<GridProps> = ({
    character, setCharacter, placedItems, setPlacedItems, buildModeItem, setBuildModeItem, money, setMoney
}) => {
    const [hoverTile, setHoverTile] = useState<{ x: number, y: number } | null>(null);

    // Character Animation State
    const [visualPos, setVisualPos] = useState({ x: character.x, y: character.y });
    const [targetPos, setTargetPos] = useState<{ x: number, y: number } | null>(null);
    const [isMoving, setIsMoving] = useState(false);
    const [walkFrame, setWalkFrame] = useState(0); // 0 = idle, 1 = walk1, 2 = idle, 3 = walk2

    const checkCollision = useCallback((x: number, y: number, itemWidth: number, itemHeight: number) => {
        // Check grid boundaries
        if (x < 0 || y < 0 || x + itemWidth > GRID_SIZE || y + itemHeight > GRID_SIZE) {
            return true;
        }
        // Check existing items
        for (const item of placedItems) {
            const placedItemDef = ITEMS[item.type];
            if (
                x < item.x + placedItemDef.width &&
                x + itemWidth > item.x &&
                y < item.y + placedItemDef.height &&
                y + itemHeight > item.y
            ) {
                return true;
            }
        }
        return false;
    }, [placedItems]);

    const handleTileClick = (x: number, y: number) => {
        if (buildModeItem) {
            const itemDef = ITEMS[buildModeItem];
            if (money >= itemDef.price) {
                if (!checkCollision(x, y, itemDef.width, itemDef.height)) {
                    setPlacedItems([...placedItems, { id: Date.now().toString(), type: buildModeItem, x, y }]);
                    setMoney(prev => prev - itemDef.price);
                    setBuildModeItem(null); // Exit build mode after placing
                } else {
                    // Play error sound or show alert
                    console.log("Collision detected!");
                }
            }
        } else {
            // Move character logic
            // Only move if not working
            if (!character.isWorking) {
                setTargetPos({ x, y });

                // Check if clicked on interactive item
                let foundInteraction = false;
                for (const item of placedItems) {
                    if (item.type === 'Chair' && x === item.x && y === item.y) {
                        setCharacter(prev => ({ ...prev, interactionState: 'sitting' }));
                        foundInteraction = true;
                        break;
                    }
                    if (item.type === 'Bed' && x >= item.x && x < item.x + 2 && y >= item.y && y < item.y + 2) {
                        setCharacter(prev => ({ ...prev, interactionState: 'sleeping' }));
                        foundInteraction = true;
                        break;
                    }
                }
                if (!foundInteraction) {
                    setCharacter(prev => ({ ...prev, interactionState: 'idle' }));
                }
            }
        }
    };

    // Animation Loop Effect
    useEffect(() => {
        if (!targetPos) {
            setIsMoving(false);
            setWalkFrame(0);
            return;
        }

        setIsMoving(true);

        const speed = 3; // Tiles per second
        const intervalTime = 1000 / FPS;
        const distancePerFrame = speed / FPS;

        let frameCount = 0;

        const intervalId = setInterval(() => {
            setVisualPos(prevPos => {
                const dx = targetPos.x - prevPos.x;
                const dy = targetPos.y - prevPos.y;
                const distanceString = Math.sqrt(dx * dx + dy * dy);

                if (distanceString <= distancePerFrame) {
                    // Reached target
                    setCharacter(prev => ({ ...prev, x: targetPos.x, y: targetPos.y }));
                    setTargetPos(null);
                    setIsMoving(false);
                    setWalkFrame(0);
                    return { x: targetPos.x, y: targetPos.y };
                }

                // Normalize and move
                const moveX = (dx / distanceString) * distancePerFrame;
                const moveY = (dy / distanceString) * distancePerFrame;

                // Update walk frame every 8 frames (approx 4 times a sec)
                frameCount++;
                if (frameCount % 6 === 0) {
                    setWalkFrame(f => (f + 1) % 4);
                }

                return {
                    x: prevPos.x + moveX,
                    y: prevPos.y + moveY
                };
            });
        }, intervalTime);

        return () => clearInterval(intervalId);
    }, [targetPos, setCharacter]);

    // Sync logical back to visual if sudden jump
    useEffect(() => {
        if (!isMoving) {
            setVisualPos({ x: character.x, y: character.y });
        }
    }, [character.x, character.y, isMoving]);

    // Render Grid Floor
    const renderTiles = () => {
        const tiles = [];
        for (let x = 0; x < GRID_SIZE; x++) {
            for (let y = 0; y < GRID_SIZE; y++) {
                const { left, top } = getIsometricPos(x, y);
                let tileColor = 'rgba(255, 255, 255, 0.1)';

                if (buildModeItem && hoverTile && hoverTile.x === x && hoverTile.y === y) {
                    const itemDef = ITEMS[buildModeItem];
                    const hasCollision = checkCollision(x, y, itemDef.width, itemDef.height);
                    const canAfford = money >= itemDef.price;
                    tileColor = hasCollision || !canAfford ? 'rgba(255, 0, 0, 0.5)' : 'rgba(0, 255, 0, 0.5)';
                } else if (hoverTile && hoverTile.x === x && hoverTile.y === y && !buildModeItem) {
                    tileColor = 'rgba(255, 255, 255, 0.3)';
                }

                tiles.push(
                    <div
                        key={`tile-${x}-${y}`}
                        style={{
                            position: 'absolute',
                            left: `${left}px`,
                            top: `${top}px`,
                            width: `${TILE_WIDTH}px`,
                            height: `${TILE_HEIGHT}px`,
                            cursor: buildModeItem ? 'crosshair' : 'pointer',
                            zIndex: 1,
                        }}
                        onClick={() => handleTileClick(x, y)}
                        onMouseEnter={() => setHoverTile({ x, y })}
                        onMouseLeave={() => setHoverTile(null)}
                    >
                        <img
                            src={TILE_SPRITE}
                            style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'contain',
                                filter: hoverTile && hoverTile.x === x && hoverTile.y === y && !buildModeItem ? 'brightness(1.2)' : 'none'
                            }}
                            alt="Tile"
                        />
                        {/* Highlight overlay */}
                        {hoverTile && hoverTile.x === x && hoverTile.y === y && buildModeItem && (
                            <div style={{
                                position: 'absolute',
                                top: 0, left: 0,
                                width: '100%', height: '100%',
                                clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
                                backgroundColor: tileColor,
                                pointerEvents: 'none'
                            }} />
                        )}
                    </div>
                );
            }
        }
        return tiles;
    };

    // Pre-calculate sorted items + character for Z-Index rendering
    const renderObjects = () => {
        const objectsToRender = [];

        // Add Placed Items
        placedItems.forEach(item => {
            const { left, top } = getIsometricPos(item.x, item.y);
            const itemDef = ITEMS[item.type];
            objectsToRender.push({
                type: 'item',
                key: item.id,
                x: item.x,
                y: item.y,
                zIndex: item.x + item.y + 2, // Base zIndex shift
                element: (
                    <img
                        key={item.id}
                        src={getSpriteForItem(item.type)}
                        style={{
                            position: 'absolute',
                            left: `${left + (TILE_WIDTH / 2) - (itemDef.width * TILE_WIDTH / 2)}px`,
                            top: `${top - (itemDef.height * TILE_HEIGHT / 2) - 16}px`, // Slight offset
                            width: `${itemDef.width * TILE_WIDTH}px`,
                            // height naturally scales
                            zIndex: item.x + item.y + 2,
                            pointerEvents: 'none',
                        }}
                        alt={item.type}
                    />
                )
            });
        });

        // Add Character Visually
        if (!character.isWorking) {
            const charLeftTop = getIsometricPos(visualPos.x, visualPos.y);

            let spriteIndex = 0;
            if (isMoving) {
                if (walkFrame === 1) spriteIndex = 1;
                else if (walkFrame === 3) spriteIndex = 2;
            }
            const backgroundPosX = spriteIndex === 0 ? '0%' : (spriteIndex === 1 ? '50%' : '100%');
            const charSpriteSheet = character.gender === 'Male' ? MALE_SPRITE_SHEET : FEMALE_SPRITE_SHEET;

            let transformStyle = 'translate(-50%, -100%)';
            let offsetTop = 16;
            let offsetLeft = TILE_WIDTH / 2;

            if (character.interactionState === 'sitting') {
                offsetTop = 0; // sink down into chair
            } else if (character.interactionState === 'sleeping') {
                transformStyle = 'translate(-50%, -100%) rotate(90deg)';
                offsetTop = 16;
                offsetLeft = TILE_WIDTH / 2 + 16; // shift right slightly to lay flat
            }

            objectsToRender.push({
                type: 'character',
                key: 'char',
                x: visualPos.x,
                y: visualPos.y,
                zIndex: Math.floor(visualPos.x) + Math.floor(visualPos.y) + 3, // slightly above tiles
                element: (
                    <div
                        key="character"
                        style={{
                            position: 'absolute',
                            left: `${charLeftTop.left + offsetLeft}px`,
                            top: `${charLeftTop.top + offsetTop}px`,
                            width: '96px',
                            height: '96px',
                            backgroundImage: `url("${charSpriteSheet}")`,
                            backgroundSize: '300% 100%',
                            backgroundPosition: `${backgroundPosX} 0`,
                            backgroundRepeat: 'no-repeat',
                            transform: transformStyle,
                            zIndex: Math.floor(visualPos.x) + Math.floor(visualPos.y) + 3,
                            pointerEvents: 'none',
                            transition: 'transform 0.2s', // smooth rotating into bed mostly
                        }}
                    />
                )
            });
        }

        // Add Build Preview
        if (buildModeItem && hoverTile) {
            const itemDef = ITEMS[buildModeItem];
            if (!checkCollision(hoverTile.x, hoverTile.y, itemDef.width, itemDef.height) && money >= itemDef.price) {
                const { left, top } = getIsometricPos(hoverTile.x, hoverTile.y);
                objectsToRender.push({
                    type: 'preview',
                    key: 'preview',
                    x: hoverTile.x,
                    y: hoverTile.y,
                    zIndex: hoverTile.x + hoverTile.y + 4,
                    element: (
                        <img
                            key="build-preview"
                            src={getSpriteForItem(buildModeItem)}
                            style={{
                                position: 'absolute',
                                left: `${left + (TILE_WIDTH / 2) - (itemDef.width * TILE_WIDTH / 2)}px`,
                                top: `${top - (itemDef.height * TILE_HEIGHT / 2) - 16}px`,
                                width: `${itemDef.width * TILE_WIDTH}px`,
                                opacity: 0.6,
                                zIndex: hoverTile.x + hoverTile.y + 4,
                                pointerEvents: 'none',
                            }}
                            alt="Preview"
                        />
                    )
                });
            }
        }

        // Sort by zIndex painter's algorithm
        objectsToRender.sort((a, b) => a.zIndex - b.zIndex);
        return objectsToRender.map(obj => obj.element);
    };

    return (
        <div style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            // We don't need perspective transformations for purely mathematically calculated isometric views
            marginTop: '20vh',
        }}>
            {/* Center container based on grid math */}
            <div style={{
                position: 'absolute',
                left: '50%',
                top: '0',
                transform: 'translateX(-50%)',
                width: '0', height: '0' // anchoring point
            }}>
                {renderTiles()}
                {renderObjects()}
            </div>
        </div>
    );
};
