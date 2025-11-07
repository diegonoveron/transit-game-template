import { Scene } from 'phaser';
import { SCENES } from '../config/gameConfig';
import { TouchControlsManager } from '../components/TouchControls';

// Configuración del grid isométrico
const TILE_WIDTH = 64;
const TILE_HEIGHT = 32;

// Utilidades para conversión de coordenadas isométricas
class IsometricUtils {
  // Convertir coordenadas de tile (x, y) a coordenadas isométricas (pantalla)
  static tileToScreen(tileX: number, tileY: number): { x: number; y: number } {
    const x = (tileX - tileY) * (TILE_WIDTH / 2);
    const y = (tileX + tileY) * (TILE_HEIGHT / 2);
    return { x, y };
  }

  // Convertir coordenadas de pantalla a coordenadas de tile
  static screenToTile(screenX: number, screenY: number): { x: number; y: number } {
    const x = (screenX / (TILE_WIDTH / 2) + screenY / (TILE_HEIGHT / 2)) / 2;
    const y = (screenY / (TILE_HEIGHT / 2) - screenX / (TILE_WIDTH / 2)) / 2;
    return { x: Math.round(x), y: Math.round(y) };
  }
}

// Tipo para representar el mapa de caminos
type PathMap = boolean[][];

export class GameScene extends Scene {
  private player!: Phaser.GameObjects.Sprite;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private wasdKeys!: {
    up: Phaser.Input.Keyboard.Key;
    down: Phaser.Input.Keyboard.Key;
    left: Phaser.Input.Keyboard.Key;
    right: Phaser.Input.Keyboard.Key;
  };
  private pathMap!: PathMap; // Mapa de caminos válidos
  private mapWidth: number = 0; // Ancho del mapa en tiles (calculado dinámicamente)
  private mapHeight: number = 0; // Alto del mapa en tiles (calculado dinámicamente)
  private playerTileX: number = 0;
  private playerTileY: number = 0;
  private targetTileX: number = 0;
  private targetTileY: number = 0;
  private isMoving: boolean = false;
  private readonly moveSpeed: number = 200; // Velocidad de movimiento en pixels por segundo
  private touchControls!: TouchControlsManager;
  private isMobile: boolean = false;
  private worldGraphics!: Phaser.GameObjects.Graphics;
  private roadSprites: Phaser.GameObjects.Sprite[] = [];

  constructor() {
    super({ key: SCENES.GAME });
  }

  create(): void {
    const { width, height } = this.scale;

    // Detectar si es móvil
    this.isMobile = this.sys.game.device.input.touch;

    // Calcular tamaño del mapa basado en el tamaño de pantalla
    // Ajustar para que el mapa quepa en la pantalla
    this.mapWidth = Math.floor((width * 1.2) / TILE_WIDTH);
    this.mapHeight = Math.floor((height * 1.2) / TILE_HEIGHT);

    // Configurar el mundo del tamaño de pantalla
    this.physics.world.setBounds(
      0,
      0,
      this.mapWidth * TILE_WIDTH,
      this.mapHeight * TILE_HEIGHT * 2
    );

    // Crear mapa de caminos (solo un par de calles)
    this.createPathMap();

    // Crear gráficos para el mundo
    this.worldGraphics = this.add.graphics();
    this.drawIsometricWorld();

    // Crear player
    this.createPlayer();

    // Configurar cámara
    this.setupCamera();

    // Controles de teclado
    if (this.input.keyboard) {
      this.cursors = this.input.keyboard.createCursorKeys();
      this.wasdKeys = {
        up: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W),
        down: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S),
        left: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A),
        right: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D),
      };
    }

    // Controles táctiles
    if (this.isMobile) {
      this.touchControls = new TouchControlsManager(this);
      this.touchControls.create();
    }

    // Botón de volver al menú
    this.add
      .text(width - 20, 20, 'MENÚ', {
        fontSize: this.isMobile ? '18px' : '20px',
        color: '#ffffff',
        fontFamily: 'Arial',
        backgroundColor: '#333333',
        padding: { x: 10, y: 5 },
      })
      .setOrigin(1, 0)
      .setScrollFactor(0)
      .setInteractive({ useHandCursor: true })
      .setDepth(1000)
      .on('pointerdown', () => {
        this.scene.start(SCENES.MAIN_MENU);
      });

    // Instrucciones
    if (!this.isMobile) {
      this.add
        .text(width / 2, height - 30, 'Usa las flechas o WASD para moverte por los caminos', {
          fontSize: '14px',
          color: '#ffffff',
          fontFamily: 'Arial',
          backgroundColor: '#000000',
          padding: { x: 10, y: 5 },
        })
        .setOrigin(0.5)
        .setScrollFactor(0)
        .setDepth(1000);
    }
  }

  private createPathMap(): void {
    // Crear un mapa de caminos con solo un par de calles
    // true = camino válido, false = espacio (no caminable)
    this.pathMap = [];

    // Calcular posiciones de las calles (una horizontal y una vertical en el centro)
    const horizontalStreetY = Math.floor(this.mapHeight / 2);
    const verticalStreetX = Math.floor(this.mapWidth / 2);

    for (let y = 0; y < this.mapHeight; y++) {
      this.pathMap[y] = [];
      for (let x = 0; x < this.mapWidth; x++) {
        // Solo crear una calle horizontal en el centro y una vertical en el centro
        const isHorizontalStreet = y === horizontalStreetY || y === horizontalStreetY + 1;
        const isVerticalStreet = x === verticalStreetX || x === verticalStreetX + 1;
        
        // Los caminos son válidos solo en las calles
        this.pathMap[y][x] = isHorizontalStreet || isVerticalStreet;
      }
    }

    // Posicionar jugador en la intersección de las calles
    this.playerTileX = verticalStreetX;
    this.playerTileY = horizontalStreetY;
    this.targetTileX = this.playerTileX;
    this.targetTileY = this.playerTileY;
  }

  private drawIsometricWorld(): void {
    // Limpiar sprites de carreteras anteriores si existen
    this.roadSprites.forEach(sprite => sprite.destroy());
    this.roadSprites = [];
    
    // Limpiar gráficos del mundo
    this.worldGraphics.clear();

    // Calcular el offset para centrar el mapa en pantalla
    const centerScreenX = this.scale.width / 2;
    const centerScreenY = this.scale.height / 2;
    const centerTileX = Math.floor(this.mapWidth / 2);
    const centerTileY = Math.floor(this.mapHeight / 2);
    const centerTileScreenPos = IsometricUtils.tileToScreen(centerTileX, centerTileY);
    const offsetX = centerScreenX - centerTileScreenPos.x;
    const offsetY = centerScreenY - centerTileScreenPos.y;

    // Primero dibujar todos los tiles base (espacios)
    for (let tileY = 0; tileY < this.mapHeight; tileY++) {
      for (let tileX = 0; tileX < this.mapWidth; tileX++) {
        const screenPos = IsometricUtils.tileToScreen(tileX, tileY);
        const adjustedX = screenPos.x + offsetX;
        const adjustedY = screenPos.y + offsetY;
        const isPath = this.pathMap[tileY][tileX];

        // Dibujar tile base primero (tanto caminos como espacios)
        if (!isPath) {
          // Dibujar espacio/cuadra (verde oscuro) usando gráficos
          this.drawIsometricTile(
            adjustedX,
            adjustedY,
            0x2d5016, // Color verde oscuro para espacios
            0x3a6b1f // Borde más claro
          );
        }
      }
    }

    // Luego dibujar las carreteras encima (con sprites)
    for (let tileY = 0; tileY < this.mapHeight; tileY++) {
      for (let tileX = 0; tileX < this.mapWidth; tileX++) {
        const screenPos = IsometricUtils.tileToScreen(tileX, tileY);
        const adjustedX = screenPos.x + offsetX;
        const adjustedY = screenPos.y + offsetY;
        const isPath = this.pathMap[tileY][tileX];

        if (isPath) {
          // Determinar qué tipo de tile de carretera usar
          const roadType = this.getRoadType(tileX, tileY);
          this.drawRoadTile(adjustedX, adjustedY, roadType);
        }
      }
    }
  }

  private getRoadType(tileX: number, tileY: number): 'horizontal' | 'vertical' | 'intersection-down' | 'intersection-up' {
    // Calcular las posiciones de las calles (igual que en createPathMap)
    const horizontalStreetY = Math.floor(this.mapHeight / 2);
    const verticalStreetX = Math.floor(this.mapWidth / 2);
    
    // Verificar si este tile está en la calle horizontal (2 tiles de ancho)
    const isOnHorizontalStreet = tileY === horizontalStreetY || tileY === horizontalStreetY + 1;
    // Verificar si este tile está en la calle vertical (2 tiles de ancho)
    const isOnVerticalStreet = tileX === verticalStreetX || tileX === verticalStreetX + 1;
    
    // Si está en AMBAS calles, es una intersección en T (área de 2x2 tiles)
    if (isOnHorizontalStreet && isOnVerticalStreet) {
      // Fila superior de la intersección
      if (tileY === horizontalStreetY) {
        // Tile izquierdo (0,0): T hacia abajo (frame 0)
        if (tileX === verticalStreetX) {
          return 'intersection-down';
        }
        // Tile derecho (0,1): T hacia arriba (frame 2)
        if (tileX === verticalStreetX + 1) {
          return 'intersection-up';
        }
      }
      // Fila inferior de la intersección
      if (tileY === horizontalStreetY + 1) {
        // Tile izquierdo (1,0): T hacia arriba (frame 2)
        if (tileX === verticalStreetX) {
          return 'intersection-up';
        }
        // Tile derecho (1,1): T hacia abajo (frame 0)
        if (tileX === verticalStreetX + 1) {
          return 'intersection-down';
        }
      }
    }
    
    // Si solo está en la calle horizontal (no en la vertical), es horizontal
    if (isOnHorizontalStreet) {
      return 'horizontal';
    }
    
    // Si solo está en la calle vertical (no en la horizontal), es vertical
    if (isOnVerticalStreet) {
      return 'vertical';
    }
    
    // Por defecto (no debería llegar aquí si el tile es un camino válido)
    return 'horizontal';
  }

  private isValidRoad(tileX: number, tileY: number): boolean {
    // Reutilizar la lógica de canMoveTo
    return this.canMoveTo(tileX, tileY);
  }

  private drawRoadTile(x: number, y: number, roadType: 'horizontal' | 'vertical' | 'intersection-down' | 'intersection-up'): void {
    // Verificar si tenemos el spritesheet de carreteras
    const hasRoadsSpritesheet = this.textures.exists('roads');
    
    if (hasRoadsSpritesheet) {
      // Spritesheet 1x4 (4 frames horizontales)
      // Frame 0: T hacia abajo
      // Frame 1: Camino horizontal
      // Frame 2: T hacia arriba
      // Frame 3: Camino vertical
      let frameIndex: number;
      
      switch (roadType) {
        case 'horizontal':
          // Frame 1: Camino horizontal
          frameIndex = 1;
          break;
        case 'vertical':
          // Frame 3: Camino vertical
          frameIndex = 3;
          break;
        case 'intersection-down':
          // Frame 0: T hacia abajo
          frameIndex = 0;
          break;
        case 'intersection-up':
          // Frame 2: T hacia arriba
          frameIndex = 2;
          break;
        default:
          frameIndex = 1; // Por defecto usar horizontal
      }
      
      // Crear sprite de carretera usando el spritesheet
      const roadSprite = this.add.sprite(x, y, 'roads', frameIndex);
      roadSprite.setDepth(10); // Profundidad mayor que worldGraphics (0) para estar visible
      // Ajustar el tamaño si es necesario para que coincida con TILE_WIDTH y TILE_HEIGHT
      roadSprite.setDisplaySize(TILE_WIDTH, TILE_HEIGHT);
      // Guardar referencia para limpieza posterior si es necesario
      this.roadSprites.push(roadSprite);
    } else {
      // Fallback: dibujar camino usando gráficos si no hay assets
      this.drawIsometricTile(
        x,
        y,
        0x666666, // Color gris para caminos
        0x888888 // Borde más claro
      );
    }
  }

  private drawIsometricTile(x: number, y: number, fillColor: number, strokeColor: number): void {
    const halfWidth = TILE_WIDTH / 2;
    const halfHeight = TILE_HEIGHT / 2;

    // Dibujar rombo isométrico
    this.worldGraphics.fillStyle(fillColor, 0.8);
    this.worldGraphics.lineStyle(1, strokeColor, 1);

    this.worldGraphics.beginPath();
    this.worldGraphics.moveTo(x, y - halfHeight); // Arriba
    this.worldGraphics.lineTo(x + halfWidth, y); // Derecha
    this.worldGraphics.lineTo(x, y + halfHeight); // Abajo
    this.worldGraphics.lineTo(x - halfWidth, y); // Izquierda
    this.worldGraphics.closePath();
    this.worldGraphics.fillPath();
    this.worldGraphics.strokePath();
  }

  private drawIsometricBuilding(x: number, y: number): void {
    const buildingHeight = 20;
    const halfWidth = TILE_WIDTH / 2;
    const halfHeight = TILE_HEIGHT / 2;

    // Dibujar base del edificio
    this.worldGraphics.fillStyle(0x4a4a4a, 0.9);
    this.worldGraphics.fillRect(x - halfWidth / 2, y - halfHeight / 2, halfWidth, halfHeight);

    // Dibujar parte superior del edificio (3D)
    this.worldGraphics.fillStyle(0x5a5a5a, 0.9);
    this.worldGraphics.beginPath();
    this.worldGraphics.moveTo(x - halfWidth / 2, y - halfHeight / 2);
    this.worldGraphics.lineTo(x, y - halfHeight / 2 - buildingHeight);
    this.worldGraphics.lineTo(x + halfWidth / 2, y - halfHeight / 2);
    this.worldGraphics.closePath();
    this.worldGraphics.fillPath();
  }

  private createPlayer(): void {
    // Calcular el offset para centrar el mapa en pantalla
    const centerScreenX = this.scale.width / 2;
    const centerScreenY = this.scale.height / 2;
    const centerTileX = Math.floor(this.mapWidth / 2);
    const centerTileY = Math.floor(this.mapHeight / 2);
    const centerTileScreenPos = IsometricUtils.tileToScreen(centerTileX, centerTileY);
    const offsetX = centerScreenX - centerTileScreenPos.x;
    const offsetY = centerScreenY - centerTileScreenPos.y;

    // Crear sprite del jugador
    if (this.textures.exists('playerImg')) {
      this.player = this.add.sprite(0, 0, 'playerImg');
      this.player.setScale(2); // Personaje más grande
    } else {
      // Crear sprite temporal más grande
      const graphics = this.add.graphics();
      graphics.fillStyle(0x00ff00);
      graphics.fillCircle(0, 0, 20); // Círculo más grande
      graphics.generateTexture('temp-player', 40, 40);
      graphics.destroy();
      this.player = this.add.sprite(0, 0, 'temp-player');
      this.player.setScale(1.2);
    }

    // Posicionar jugador en el tile inicial
    const screenPos = IsometricUtils.tileToScreen(this.playerTileX, this.playerTileY);
    this.player.setPosition(screenPos.x + offsetX, screenPos.y + offsetY);
    this.player.setDepth(100); // Asegurar que esté sobre el mundo
  }

  private setupCamera(): void {
    // Como el mundo es del tamaño de pantalla, no necesitamos que la cámara siga al jugador
    // La cámara está fija en el centro de la pantalla
    this.cameras.main.setBounds(
      0,
      0,
      this.mapWidth * TILE_WIDTH,
      this.mapHeight * TILE_HEIGHT * 2
    );
    this.cameras.main.centerOn(this.scale.width / 2, this.scale.height / 2);
    this.cameras.main.setZoom(1);
  }

  private canMoveTo(tileX: number, tileY: number): boolean {
    // Verificar que el tile esté dentro de los límites
    if (tileX < 0 || tileX >= this.mapWidth || tileY < 0 || tileY >= this.mapHeight) {
      return false;
    }
    // Verificar que sea un camino válido
    return this.pathMap[tileY][tileX];
  }

  private movePlayer(direction: 'up' | 'down' | 'left' | 'right'): void {
    if (this.isMoving) return;

    let newTileX = this.playerTileX;
    let newTileY = this.playerTileY;

    switch (direction) {
      case 'up':
        newTileY--;
        break;
      case 'down':
        newTileY++;
        break;
      case 'left':
        newTileX--;
        break;
      case 'right':
        newTileX++;
        break;
    }

    // Verificar si el movimiento es válido
    if (this.canMoveTo(newTileX, newTileY)) {
      this.targetTileX = newTileX;
      this.targetTileY = newTileY;
      this.isMoving = true;

      // Calcular el offset para centrar el mapa
      const centerScreenX = this.scale.width / 2;
      const centerScreenY = this.scale.height / 2;
      const centerTileX = Math.floor(this.mapWidth / 2);
      const centerTileY = Math.floor(this.mapHeight / 2);
      const centerTileScreenPos = IsometricUtils.tileToScreen(centerTileX, centerTileY);
      const offsetX = centerScreenX - centerTileScreenPos.x;
      const offsetY = centerScreenY - centerTileScreenPos.y;

      // Calcular posición de destino
      const targetPos = IsometricUtils.tileToScreen(this.targetTileX, this.targetTileY);
      
      // Mover al jugador
      this.tweens.add({
        targets: this.player,
        x: targetPos.x + offsetX,
        y: targetPos.y + offsetY,
        duration: this.moveSpeed,
        ease: 'Linear',
        onComplete: () => {
          this.playerTileX = this.targetTileX;
          this.playerTileY = this.targetTileY;
          this.isMoving = false;
        },
      });
    }
  }

  update(): void {
    let up = false;
    let down = false;
    let left = false;
    let right = false;

    // Controles de teclado
    if (this.input.keyboard) {
      up = this.cursors?.up?.isDown || this.wasdKeys?.up.isDown || false;
      down = this.cursors?.down?.isDown || this.wasdKeys?.down.isDown || false;
      left = this.cursors?.left?.isDown || this.wasdKeys?.left.isDown || false;
      right = this.cursors?.right?.isDown || this.wasdKeys?.right.isDown || false;
    }

    // Controles táctiles
    if (this.isMobile && this.touchControls) {
      const touchControls = this.touchControls.getControls();
      up = up || touchControls.up;
      down = down || touchControls.down;
      left = left || touchControls.left;
      right = right || touchControls.right;
    }

    // Procesar movimiento
    if (!this.isMoving) {
      if (up) {
        this.movePlayer('up');
      } else if (down) {
        this.movePlayer('down');
      } else if (left) {
        this.movePlayer('left');
      } else if (right) {
        this.movePlayer('right');
      }
    }
  }
}
