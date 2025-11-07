// Resolución base optimizada para móviles (relación de aspecto 9:16 común)
export const GAME_WIDTH = 360;
export const GAME_HEIGHT = 640;

// Configuración base del juego (sin constantes de Phaser que requieren importación)
// Usamos 'any' para evitar problemas con SSR de Next.js
export const GAME_CONFIG_BASE: any = {
  width: GAME_WIDTH,
  height: GAME_HEIGHT,
  parent: 'game-container',
  backgroundColor: '#1a1a2e',
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { x: 0, y: 0 }, // Sin gravedad para mundo isométrico plano
      debug: false,
    },
  },
  scene: [],
};

// Función helper para crear la configuración completa con Phaser
export function createGameConfig(Phaser: any): any {
  return {
    ...GAME_CONFIG_BASE,
    type: Phaser.AUTO,
    scale: {
      mode: Phaser.Scale.RESIZE, // Se adapta al tamaño de la pantalla
      autoCenter: Phaser.Scale.CENTER_BOTH,
      width: GAME_WIDTH,
      height: GAME_HEIGHT,
      min: {
        width: GAME_WIDTH,
        height: GAME_HEIGHT,
      },
      max: {
        width: GAME_WIDTH * 2,
        height: GAME_HEIGHT * 2,
      },
    },
    input: {
      touch: true, // Habilitar entrada táctil
      activePointers: 3, // Permitir múltiples toques
    },
  };
}

// Configuración de assets
export const ASSETS_CONFIG = {
  images: {
    logo: '/assets/images/logo.png',
    background: '/assets/images/background.png',
    // Usa una clave distinta para la imagen estática del player
    // para no colisionar con el spritesheet "player"
    playerImg: '/assets/images/player.png',
    // Assets de carreteras isométricas
    roadStraight: '/assets/images/road_straight.png',
    roadIntersection: '/assets/images/road_intersection.png',
  },
  sprites: {
    player: {
      key: 'player',
      path: '/assets/sprites/player.png',
      frameConfig: {
        // Ajusta estos valores según tu spritesheet
        // Si tu imagen es 192x176, posibles configuraciones:
        // - 4 frames horizontales: frameWidth: 48, frameHeight: 44 (4x4)
        // - 6 frames horizontales: frameWidth: 32, frameHeight: 32 (6x5 aprox)
        // - O cualquier otra combinación que divida 192 y 176
        frameWidth: 12,  // Ajusta según tu spritesheet
        frameHeight: 12, // Ajusta según tu spritesheet
      },
    },
    roads: {
      key: 'roads',
      path: '/assets/sprites/roads.png',
      frameConfig: {
        // Spritesheet de 1x4 tiles (4 frames horizontales)
        // Frame 0: Cruce hacia abajo
        // Frame 1: Camino horizontal
        // Frame 2: Cruce hacia arriba
        // Frame 3: Camino vertical
        frameWidth: 208,  // Ajustar según el tamaño real del spritesheet
        frameHeight: 120, // Ajustar según el tamaño real del spritesheet
      },
    },
  },
  audio: {
    backgroundMusic: '/assets/audio/background.mp3',
    jumpSound: '/assets/audio/jump.wav',
  },
};

// Configuración de escenas
export const SCENES = {
  BOOT: 'BootScene',
  PRELOAD: 'PreloadScene',
  MAIN_MENU: 'MainMenuScene',
  GAME: 'GameScene',
} as const;

