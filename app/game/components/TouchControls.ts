import { Scene } from 'phaser';

export interface TouchControl {
  up: boolean;
  down: boolean;
  left: boolean;
  right: boolean;
}

export class TouchControlsManager {
  private readonly scene: Scene;
  private readonly controls: TouchControl = {
    up: false,
    down: false,
    left: false,
    right: false,
  };
  private upButton!: Phaser.GameObjects.Rectangle;
  private downButton!: Phaser.GameObjects.Rectangle;
  private leftButton!: Phaser.GameObjects.Rectangle;
  private rightButton!: Phaser.GameObjects.Rectangle;
  private readonly buttonSize = 60;
  private readonly buttonSpacing = 20;
  private readonly buttonAlpha = 0.6;
  private readonly buttonAlphaPressed = 0.8;

  constructor(scene: Scene) {
    this.scene = scene;
  }

  create(): void {
    const { width, height } = this.scene.scale;
    const centerX = width / 2;
    const centerY = height - this.buttonSize * 1.5 - this.buttonSpacing;

    // Botón arriba (centro-arriba)
    this.upButton = this.scene.add
      .rectangle(
        centerX,
        centerY - this.buttonSize - this.buttonSpacing / 2,
        this.buttonSize,
        this.buttonSize,
        0x000000,
        this.buttonAlpha
      )
      .setInteractive()
      .setStrokeStyle(2, 0xffffff)
      .on('pointerdown', () => {
        this.controls.up = true;
        this.upButton.setAlpha(this.buttonAlphaPressed);
      })
      .on('pointerup', () => {
        this.controls.up = false;
        this.upButton.setAlpha(this.buttonAlpha);
      })
      .on('pointerout', () => {
        this.controls.up = false;
        this.upButton.setAlpha(this.buttonAlpha);
      });

    // Botón izquierdo (centro-izquierda)
    this.leftButton = this.scene.add
      .rectangle(
        centerX - this.buttonSize - this.buttonSpacing / 2,
        centerY,
        this.buttonSize,
        this.buttonSize,
        0x000000,
        this.buttonAlpha
      )
      .setInteractive()
      .setStrokeStyle(2, 0xffffff)
      .on('pointerdown', () => {
        this.controls.left = true;
        this.leftButton.setAlpha(this.buttonAlphaPressed);
      })
      .on('pointerup', () => {
        this.controls.left = false;
        this.leftButton.setAlpha(this.buttonAlpha);
      })
      .on('pointerout', () => {
        this.controls.left = false;
        this.leftButton.setAlpha(this.buttonAlpha);
      });

    // Botón abajo (centro-abajo)
    this.downButton = this.scene.add
      .rectangle(
        centerX,
        centerY + this.buttonSize + this.buttonSpacing / 2,
        this.buttonSize,
        this.buttonSize,
        0x000000,
        this.buttonAlpha
      )
      .setInteractive()
      .setStrokeStyle(2, 0xffffff)
      .on('pointerdown', () => {
        this.controls.down = true;
        this.downButton.setAlpha(this.buttonAlphaPressed);
      })
      .on('pointerup', () => {
        this.controls.down = false;
        this.downButton.setAlpha(this.buttonAlpha);
      })
      .on('pointerout', () => {
        this.controls.down = false;
        this.downButton.setAlpha(this.buttonAlpha);
      });

    // Botón derecho (centro-derecha)
    this.rightButton = this.scene.add
      .rectangle(
        centerX + this.buttonSize + this.buttonSpacing / 2,
        centerY,
        this.buttonSize,
        this.buttonSize,
        0x000000,
        this.buttonAlpha
      )
      .setInteractive()
      .setStrokeStyle(2, 0xffffff)
      .on('pointerdown', () => {
        this.controls.right = true;
        this.rightButton.setAlpha(this.buttonAlphaPressed);
      })
      .on('pointerup', () => {
        this.controls.right = false;
        this.rightButton.setAlpha(this.buttonAlpha);
      })
      .on('pointerout', () => {
        this.controls.right = false;
        this.rightButton.setAlpha(this.buttonAlpha);
      });

    // Agregar iconos de texto (flechas) - D-pad style
    this.scene.add
      .text(
        centerX,
        centerY - this.buttonSize - this.buttonSpacing / 2,
        '↑',
        {
          fontSize: '32px',
          color: '#ffffff',
          fontFamily: 'Arial',
        }
      )
      .setOrigin(0.5)
      .setDepth(1000);

    this.scene.add
      .text(
        centerX - this.buttonSize - this.buttonSpacing / 2,
        centerY,
        '←',
        {
          fontSize: '32px',
          color: '#ffffff',
          fontFamily: 'Arial',
        }
      )
      .setOrigin(0.5)
      .setDepth(1000);

    this.scene.add
      .text(
        centerX,
        centerY + this.buttonSize + this.buttonSpacing / 2,
        '↓',
        {
          fontSize: '32px',
          color: '#ffffff',
          fontFamily: 'Arial',
        }
      )
      .setOrigin(0.5)
      .setDepth(1000);

    this.scene.add
      .text(
        centerX + this.buttonSize + this.buttonSpacing / 2,
        centerY,
        '→',
        {
          fontSize: '32px',
          color: '#ffffff',
          fontFamily: 'Arial',
        }
      )
      .setOrigin(0.5)
      .setDepth(1000);
  }

  getControls(): TouchControl {
    return { ...this.controls };
  }

  destroy(): void {
    this.upButton.destroy();
    this.downButton.destroy();
    this.leftButton.destroy();
    this.rightButton.destroy();
  }
}

