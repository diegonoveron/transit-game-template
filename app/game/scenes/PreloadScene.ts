import { Scene } from 'phaser';
import { AssetLoader } from '../utils/assetLoader';
import { SCENES } from '../config/gameConfig';

export class PreloadScene extends Scene {
  private assetLoader!: AssetLoader;
  private loadingText!: Phaser.GameObjects.Text;
  private progressBar!: Phaser.GameObjects.Graphics;
  private progressBox!: Phaser.GameObjects.Graphics;

  constructor() {
    super({ key: SCENES.PRELOAD });
  }

  preload(): void {
    this.assetLoader = new AssetLoader(this);

    // Crear barra de progreso
    this.createProgressBar();

    // Cargar assets
    this.assetLoader.loadAll();

    // Event listeners para el progreso
    this.load.on('progress', (value: number) => {
      this.updateProgressBar(value);
    });

    this.load.on('complete', () => {
      this.progressBar.destroy();
      this.progressBox.destroy();
      this.loadingText.setText('¡Carga completa!');
    });
  }

  create(): void {
    // Esperar un momento y luego iniciar el menú principal
    this.time.delayedCall(500, () => {
      this.scene.start(SCENES.MAIN_MENU);
    });
  }

  private createProgressBar(): void {
    const width = this.cameras.main.width;
    const height = this.cameras.main.height;

    // Caja de progreso
    this.progressBox = this.add.graphics();
    this.progressBox.fillStyle(0x222222, 0.8);
    this.progressBox.fillRect(240, 270, 320, 50);

    // Barra de progreso
    this.progressBar = this.add.graphics();

    // Texto de carga
    this.loadingText = this.add
      .text(width / 2, height / 2 - 50, 'Cargando assets...', {
        fontSize: '20px',
        color: '#ffffff',
        fontFamily: 'Arial',
      })
      .setOrigin(0.5);
  }

  private updateProgressBar(value: number): void {
    this.progressBar.clear();
    this.progressBar.fillStyle(0xffffff, 1);
    this.progressBar.fillRect(250, 280, 300 * value, 30);

    const percentText = Math.floor(value * 100);
    this.loadingText.setText(`Cargando assets... ${percentText}%`);
  }
}

