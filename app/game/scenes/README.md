# Escenas del Juego

Las escenas son las diferentes "pantallas" del juego. Cada escena maneja su propia lógica y renderizado.

## Escenas Incluidas

### BootScene
- Primera escena que se ejecuta
- Muestra un mensaje de carga inicial
- Transiciona automáticamente a PreloadScene

### PreloadScene
- Carga todos los assets del juego
- Muestra una barra de progreso
- Usa AssetLoader para cargar imágenes, sprites y audio
- Transiciona a MainMenuScene cuando termina

### MainMenuScene
- Menú principal del juego
- Botones interactivos
- Animaciones de título
- Transiciona a GameScene cuando se presiona "Iniciar"

### GameScene
- Escena principal del juego
- Contiene el gameplay
- Sistema de física configurado
- Controles de teclado (flechas/WASD)
- Sistema básico de puntuación

## Crear una Nueva Escena

1. Crea un nuevo archivo en `app/game/scenes/`:

```typescript
import { Scene } from 'phaser';
import { SCENES } from '../config/gameConfig';

export class MiNuevaEscena extends Scene {
  constructor() {
    super({ key: 'MiNuevaEscena' });
  }

  preload(): void {
    // Cargar assets específicos de esta escena
  }

  create(): void {
    // Inicializar objetos y configuración
  }

  update(): void {
    // Lógica que se ejecuta cada frame
  }
}
```

2. Agrega la escena a `SCENES` en `gameConfig.ts`
3. Registra la escena en `Game.tsx`

