'use client';

import { useEffect, useRef } from 'react';
import { createGameConfig } from '../config/gameConfig';

export default function Game() {
  const gameRef = useRef<HTMLDivElement>(null);
  const phaserGameRef = useRef<any>(null);

  useEffect(() => {
    if (!gameRef.current || phaserGameRef.current) return;

    // Importación dinámica de Phaser y las escenas para evitar problemas con SSR
    Promise.all([
      import('phaser'),
      import('../scenes/BootScene'),
      import('../scenes/PreloadScene'),
      import('../scenes/MainMenuScene'),
      import('../scenes/GameScene'),
    ]).then(([phaserModule, bootSceneModule, preloadSceneModule, mainMenuSceneModule, gameSceneModule]) => {
      // Phaser puede venir como default export o como named export
      const Phaser = phaserModule.default || phaserModule;
      
      // Obtener las clases de las escenas
      const BootScene = bootSceneModule.BootScene;
      const PreloadScene = preloadSceneModule.PreloadScene;
      const MainMenuScene = mainMenuSceneModule.MainMenuScene;
      const GameScene = gameSceneModule.GameScene;
      
      // Crear configuración completa con las constantes de Phaser
      const config = {
        ...createGameConfig(Phaser),
        scene: [BootScene, PreloadScene, MainMenuScene, GameScene],
      };

      // Crear instancia de Phaser
      phaserGameRef.current = new Phaser.Game(config);
    });

    // Cleanup
    return () => {
      if (phaserGameRef.current) {
        phaserGameRef.current.destroy(true);
        phaserGameRef.current = null;
      }
    };
  }, []);

  return (
    <div
      id="game-container"
      ref={gameRef}
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        height: '100vh',
        backgroundColor: '#000000',
        touchAction: 'none', // Prevenir scroll en móviles
        overflow: 'hidden', // Prevenir scroll
        position: 'fixed', // Fijar posición
        top: 0,
        left: 0,
      }}
    />
  );
}

