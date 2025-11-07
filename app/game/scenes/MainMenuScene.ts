import { Scene } from 'phaser';
import { SCENES } from '../config/gameConfig';

export class MainMenuScene extends Scene {
  private titleText!: Phaser.GameObjects.Text;
  private startButton!: Phaser.GameObjects.Text;
  private instructionsText!: Phaser.GameObjects.Text;

  constructor() {
    super({ key: SCENES.MAIN_MENU });
  }

  create(): void {
    const { width, height } = this.scale;
    const isMobile = this.sys.game.device.input.touch;

    // Agregar fondo si existe
    if (this.textures.exists('background')) {
      const bg = this.add.image(width / 2, height / 2, 'background');
      bg.setDisplaySize(width, height);
      bg.setDepth(-1);
      bg.setOrigin(0.5, 0.5);
    }

    // Título del juego (tamaño ajustado para móvil)
    this.titleText = this.add
      .text(width / 2, height / 2 - (isMobile ? 100 : 150), 'JUEGO 2D', {
        fontSize: isMobile ? '48px' : '64px',
        color: '#ffffff',
        fontFamily: 'Arial',
        fontStyle: 'bold',
      })
      .setOrigin(0.5)
      .setShadow(3, 3, '#000000', 5);

    // Botón de inicio (tamaño ajustado para móvil)
    this.startButton = this.add
      .text(width / 2, height / 2 + (isMobile ? 30 : 50), 'INICIAR JUEGO', {
        fontSize: isMobile ? '24px' : '32px',
        color: '#00ff00',
        fontFamily: 'Arial',
        backgroundColor: '#333333',
        padding: { x: 20, y: 10 },
      })
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true })
      .on('pointerdown', () => this.startGame())
      .on('pointerover', () => {
        this.startButton.setStyle({ color: '#ffff00' });
        this.startButton.setScale(1.1);
      })
      .on('pointerout', () => {
        this.startButton.setStyle({ color: '#00ff00' });
        this.startButton.setScale(1);
      });

    // Instrucciones (ajustadas para móvil)
    const instructionsText = isMobile
      ? 'Toca los botones para moverte\ny saltar'
      : 'Usa las flechas o WASD para moverte\nEspacio para saltar';

    this.instructionsText = this.add
      .text(width / 2, height / 2 + (isMobile ? 100 : 150), instructionsText, {
        fontSize: isMobile ? '16px' : '18px',
        color: '#cccccc',
        fontFamily: 'Arial',
        align: 'center',
      })
      .setOrigin(0.5);

    // Animación de título
    this.tweens.add({
      targets: this.titleText,
      y: height / 2 - (isMobile ? 100 : 150) + 10,
      duration: 2000,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });
  }

  private startGame(): void {
    this.scene.start(SCENES.GAME);
  }
}

