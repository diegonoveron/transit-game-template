# 📦 Guía de Assets para el Juego

## 📋 Assets Requeridos

### 🖼️ Imágenes (`/assets/images/`)

#### 1. **logo.png**
- **Tamaño recomendado**: 200x200px o similar
- **Formato**: PNG con transparencia
- **Uso**: Logo del juego en el menú principal
- **Recursos**: 
  - [OpenGameArt.org](https://opengameart.org/)
  - [Kenney.nl](https://kenney.nl/assets) - Assets gratuitos
  - [itch.io - Free Game Assets](https://itch.io/game-assets/free)

#### 2. **background.png**
- **Tamaño recomendado**: 360x640px (o múltiplo para alta resolución)
- **Formato**: PNG o JPG
- **Uso**: Fondo del juego
- **Recursos**:
  - [Freepik](https://www.freepik.com/) - Buscar "game background"
  - [Pixabay](https://pixabay.com/) - Imágenes libres
  - [Unsplash](https://unsplash.com/) - Para fondos

#### 3. **player.png**
- **Tamaño recomendado**: 64x64px o similar
- **Formato**: PNG con transparencia
- **Uso**: Imagen estática del player (opcional, se puede usar solo el sprite)
- **Nota**: No es crítico si usas spritesheet

### 🎨 Sprites (`/assets/sprites/`)

#### 1. **player.png** (Spritesheet)
- **Tamaño del sprite**: 32x32px por frame
- **Formato**: PNG con transparencia
- **Frames**: Al menos 4 frames (idle, walk1, walk2, jump)
- **Layout**: Horizontal o vertical, todos los frames en una sola imagen
- **Recursos**:
  - [OpenGameArt.org - Character Sprites](https://opengameart.org/art-search-advanced?keys=&field_art_type_tid%5B%5D=9)
  - [Kenney.nl - Platformer Characters](https://kenney.nl/assets/tiny-dungeon)
  - [itch.io - Free Pixel Art](https://itch.io/game-assets/free/tag-pixel-art)

**Ejemplo de spritesheet:**
```
[Frame1][Frame2][Frame3][Frame4]  (Horizontal)
o
[Frame1]
[Frame2]
[Frame3]
[Frame4]  (Vertical)
```

### 🔊 Audio (`/assets/audio/`)

#### 1. **background.mp3**
- **Formato**: MP3 u OGG (MP3 es más compatible)
- **Duración**: Loop continuo (música de fondo)
- **Tamaño**: Mantenerlo pequeño (< 2MB idealmente)
- **Recursos**:
  - [OpenGameArt.org - Music](https://opengameart.org/art-search-advanced?keys=&field_art_type_tid%5B%5D=6)
  - [Freesound.org](https://freesound.org/) - Buscar "game music loop"
  - [Zapsplat](https://www.zapsplat.com/) - Efectos y música gratuitos
  - [Incompetech](https://incompetech.com/music/) - Música libre

#### 2. **jump.wav**
- **Formato**: WAV u OGG (WAV es más compatible)
- **Duración**: Corto (< 1 segundo)
- **Tipo**: Efecto de sonido
- **Recursos**:
  - [Freesound.org](https://freesound.org/) - Buscar "jump sound effect"
  - [Zapsplat](https://www.zapsplat.com/) - Efectos de sonido
  - [OpenGameArt.org - Sound Effects](https://opengameart.org/art-search-advanced?keys=&field_art_type_tid%5B%5D=13)

## 🎯 Especificaciones Técnicas

### Resolución del Juego
- **Base**: 360x640px (móvil)
- **Aspecto**: 9:16 (vertical)
- Asegúrate de que los assets se vean bien en esta resolución

### Optimización para Móviles
- **Imágenes**: Comprime antes de usar (usar TinyPNG o similar)
- **Sprites**: Mantén los spritesheets pequeños
- **Audio**: Comprime los archivos de audio (MP3 128kbps es suficiente)

## 📝 Estructura de Archivos

```
public/assets/
├── images/
│   ├── logo.png
│   ├── background.png
│   └── player.png (opcional)
├── sprites/
│   └── player.png (spritesheet 32x32 por frame)
└── audio/
    ├── background.mp3
    └── jump.wav
```

## 🔗 Recursos Recomendados

### Asset Stores Gratuitos
1. **Kenney.nl** - Assets de alta calidad, muy profesionales
2. **OpenGameArt.org** - Comunidad grande, muchos assets
3. **itch.io** - Muchos assets gratuitos y de pago
4. **Freesound.org** - Sonidos y música
5. **Pixabay** - Imágenes libres

### Herramientas
- **Aseprite** - Editor de sprites pixel art
- **GIMP** - Editor de imágenes gratuito
- **Audacity** - Editor de audio gratuito
- **TinyPNG** - Compresor de imágenes online

## 💡 Tips

1. **Mantén consistencia**: Usa un mismo estilo de arte (pixel art, vectorial, etc.)
2. **Tamaños pequeños**: Para móviles, assets pequeños = mejor rendimiento
3. **Formato PNG**: Para sprites con transparencia
4. **Loop de música**: Asegúrate de que la música de fondo haga loop sin cortes
5. **Licencias**: Verifica las licencias de los assets (CC0, CC-BY, etc.)

