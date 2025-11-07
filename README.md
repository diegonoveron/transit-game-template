# 🎮 Template Base Hackathon (Móvil)

Este es un template de inicio para crear juegos 2D usando **Phaser** y **Next.js**, **optimizado para dispositivos móviles**.

## 📱 Características Móviles

- ✅ **Resolución optimizada para móviles** (360x640 base, se adapta a diferentes pantallas)
- ✅ **Controles táctiles virtuales** (botones en pantalla)
- ✅ **Detección automática de dispositivo móvil**
- ✅ **Meta tags configurados** para PWA y experiencia móvil
- ✅ **Prevención de scroll** en dispositivos táctiles
- ✅ **UI responsive** que se adapta a móviles y desktop

## 📁 Estructura del Proyecto

```
game-initial-template/
├── app/
│   ├── game/
│   │   ├── components/          # Componentes React
│   │   │   └── Game.tsx        # Componente principal que inicializa Phaser
│   │   ├── config/              # Configuración del juego
│   │   │   └── gameConfig.ts   # Configuración de Phaser y assets
│   │   ├── scenes/             # Escenas del juego (pantallas)
│   │   │   ├── BootScene.ts    # Escena inicial de arranque
│   │   │   ├── PreloadScene.ts # Escena de precarga de assets
│   │   │   ├── MainMenuScene.ts # Escena del menú principal
│   │   │   └── GameScene.ts    # Escena principal del juego
│   │   ├── utils/              # Utilidades y helpers
│   │   │   └── assetLoader.ts  # Cargador de assets
│   │   └── index.ts            # Exportaciones principales
│   ├── page.tsx                # Página principal de Next.js
│   └── layout.tsx              # Layout de Next.js
├── public/
│   └── assets/                 # Assets del juego
│       ├── images/             # Imágenes estáticas
│       ├── sprites/            # Sprites con frames
│       └── audio/              # Archivos de audio
└── package.json
```

## 🚀 Inicio Rápido

### 1. Instalar dependencias

```bash
npm install
```

### 2. Ejecutar el servidor de desarrollo

```bash
npm run dev
```

### 3. Abrir en el navegador

Navega a [http://localhost:3000](http://localhost:3000)

## 🎯 Características del Template

### ✅ Sistema de Escenas

El template incluye un sistema completo de escenas:

- **BootScene**: Escena inicial que se ejecuta al arrancar el juego
- **PreloadScene**: Escena que carga todos los assets con barra de progreso
- **MainMenuScene**: Menú principal con botones interactivos
- **GameScene**: Escena principal del juego con controles básicos

### ✅ Gestión de Assets

El sistema de gestión de assets está centralizado en `gameConfig.ts` y utiliza `AssetLoader` para cargar:

- **Imágenes**: Imágenes estáticas (fondos, UI, etc.)
- **Sprites**: Spritesheets con frames para animaciones
- **Audio**: Música y efectos de sonido

### ✅ Sistema de Física

El juego incluye un sistema de física Arcade de Phaser configurado con:
- Gravedad configurada
- Colisiones entre objetos
- Límites del mundo

### ✅ Controles

El template incluye controles duales (móvil y desktop):

**En Desktop:**
- **Flechas del teclado** o **WASD** para movimiento
- **Espacio** o **W** para saltar

**En Móvil:**
- **Botones virtuales táctiles** en pantalla:
  - Botón izquierdo (←) para mover a la izquierda
  - Botón derecho (→) para mover a la derecha
  - Botón de salto (↑) para saltar
- **Detección automática** de dispositivo móvil
- **Controles optimizados** para pantallas táctiles

### ✅ Optimización Móvil

- Resolución base: 360x640 (relación de aspecto 9:16)
- Escalado automático según tamaño de pantalla
- Meta tags configurados para PWA
- Prevención de scroll en dispositivos táctiles
- UI responsive que se adapta automáticamente

## 📝 Cómo Agregar Nuevos Assets

### 1. Agregar imágenes

1. Coloca tu imagen en `public/assets/images/`
2. Agrega la referencia en `app/game/config/gameConfig.ts`:

```typescript
export const ASSETS_CONFIG = {
  images: {
    logo: '/assets/images/logo.png',
    background: '/assets/images/background.png',
    // Agrega aquí tu nueva imagen
    nuevaImagen: '/assets/images/nueva-imagen.png',
  },
  // ...
};
```

### 2. Agregar sprites

1. Coloca tu spritesheet en `public/assets/sprites/`
2. Agrega la configuración en `gameConfig.ts`:

```typescript
sprites: {
  player: {
    key: 'player',
    path: '/assets/sprites/player.png',
    frameConfig: {
      frameWidth: 32,
      frameHeight: 32,
    },
  },
  // Agrega aquí tu nuevo sprite
  enemigo: {
    key: 'enemigo',
    path: '/assets/sprites/enemigo.png',
    frameConfig: {
      frameWidth: 48,
      frameHeight: 48,
    },
  },
}
```

### 3. Agregar audio

1. Coloca tu archivo de audio en `public/assets/audio/`
2. Agrega la referencia en `gameConfig.ts`:

```typescript
audio: {
  backgroundMusic: '/assets/audio/background.mp3',
  jumpSound: '/assets/audio/jump.wav',
  // Agrega aquí tu nuevo audio
  nuevaMusica: '/assets/audio/nueva-musica.mp3',
}
```

## 🎨 Crear una Nueva Escena

1. Crea un nuevo archivo en `app/game/scenes/`:

```typescript
import { Scene } from 'phaser';
import { SCENES } from '../config/gameConfig';

export class MiNuevaEscena extends Scene {
  constructor() {
    super({ key: 'MiNuevaEscena' });
  }

  create(): void {
    // Tu código aquí
  }

  update(): void {
    // Tu código aquí
  }
}
```

2. Agrega la escena a `SCENES` en `gameConfig.ts`
3. Registra la escena en `app/game/components/Game.tsx`:

```typescript
import { MiNuevaEscena } from '../scenes/MiNuevaEscena';

const config = {
  // ...
  scene: [BootScene, PreloadScene, MainMenuScene, GameScene, MiNuevaEscena],
};
```

## 🛠️ Componentes del Juego

### Player

El template incluye un player básico con:
- Movimiento horizontal
- Salto
- Colisiones con plataformas
- Física configurada

### Plataformas

El template incluye plataformas estáticas que se pueden usar como base para crear niveles.

## 📱 Probar en Móvil

### Opción 1: Usar el servidor de desarrollo local

1. Ejecuta `npm run dev`
2. Encuentra tu IP local (ej: `192.168.1.100`)
3. Abre en tu móvil: `http://TU_IP:3000`

### Opción 2: Usar herramientas de desarrollo

Usa las herramientas de desarrollo del navegador para simular dispositivos móviles:
- Chrome DevTools: F12 > Device Toolbar
- Firefox DevTools: F12 > Responsive Design Mode

## 📚 Recursos Útiles

- [Documentación de Phaser](https://phaser.io/docs)
- [Ejemplos de Phaser](https://labs.phaser.io/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Phaser Mobile Guide](https://phaser.io/tutorials/making-your-first-phaser-3-game)

## 🎯 Próximos Pasos

1. **Agregar assets**: Reemplaza los assets temporales con tus propios gráficos optimizados para móvil
2. **Crear niveles**: Extiende `GameScene` para crear múltiples niveles
3. **Agregar enemigos**: Crea entidades con comportamiento
4. **Sistema de puntuación**: Implementa un sistema completo de puntuación
5. **Audio**: Agrega música y efectos de sonido (optimizados para móvil)
6. **UI**: Mejora la interfaz de usuario responsive
7. **PWA**: Configura como Progressive Web App para instalación en móviles
8. **Optimización**: Optimiza assets y rendimiento para móviles

## 📝 Notas

- El template usa texturas temporales generadas programáticamente para que funcione sin assets iniciales
- Todas las escenas están configuradas para trabajar con el sistema de carga de assets
- El sistema de física está configurado pero se puede ajustar según necesidades

---

¡Buena suerte con tu hackathon! 🚀
