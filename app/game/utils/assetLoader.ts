import { Scene } from 'phaser';
import { ASSETS_CONFIG } from '../config/gameConfig';

export class AssetLoader {
  private readonly scene: Scene;

  constructor(scene: Scene) {
    this.scene = scene;
  }

  /**
   * Carga todas las imágenes estáticas
   * Si una imagen no existe, se omite y continúa con las demás
   */
  loadImages(): void {
    const images = ASSETS_CONFIG.images;
    for (const [key, path] of Object.entries(images)) {
      // Evitar colisión si ya existe una textura con la misma clave
      if (!this.scene.textures.exists(key)) {
        this.scene.load.image(key, path);
      }
      // Manejar errores de carga de forma silenciosa
      this.scene.load.on(`fileerror-image-${key}`, () => {
        console.warn(`No se pudo cargar la imagen: ${path}. Continuando sin ella.`);
      });
    }
  }

  /**
   * Carga todos los sprites con frames
   * Si un sprite no existe, se omite y continúa con los demás
   */
  loadSprites(): void {
    const sprites = ASSETS_CONFIG.sprites;
    for (const config of Object.values(sprites)) {
      if (!this.scene.textures.exists(config.key)) {
        this.scene.load.spritesheet(
          config.key,
          config.path,
          config.frameConfig
        );
      }
      // Manejar errores de carga de forma silenciosa
      this.scene.load.on(`fileerror-spritesheet-${config.key}`, () => {
        console.warn(`No se pudo cargar el sprite: ${config.path}. Continuando sin él.`);
      });
    }
  }

  /**
   * Carga todos los archivos de audio
   * Si un audio no existe, se omite y continúa con los demás
   */
  loadAudio(): void {
    const audio = ASSETS_CONFIG.audio;
    for (const [key, path] of Object.entries(audio)) {
      this.scene.load.audio(key, path);
      // Manejar errores de carga de forma silenciosa
      this.scene.load.on(`fileerror-audio-${key}`, () => {
        console.warn(`No se pudo cargar el audio: ${path}. Continuando sin él.`);
      });
    }
  }

  /**
   * Carga todos los assets
   */
  loadAll(): void {
    this.loadImages();
    this.loadSprites();
    this.loadAudio();
  }

  /**
   * Carga un asset específico por tipo
   */
  loadAsset(type: 'image' | 'sprite' | 'audio', key: string, path: string, frameConfig?: { frameWidth: number; frameHeight: number }): void {
    switch (type) {
      case 'image':
        this.scene.load.image(key, path);
        break;
      case 'sprite':
        if (!frameConfig) {
          throw new Error('frameConfig is required for sprite loading');
        }
        this.scene.load.spritesheet(key, path, frameConfig);
        break;
      case 'audio':
        this.scene.load.audio(key, path);
        break;
    }
  }
}

