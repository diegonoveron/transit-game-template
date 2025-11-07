import { Scene } from 'phaser';
import { SCENES } from '../config/gameConfig';

export class BootScene extends Scene {
  constructor() {
    super({ key: SCENES.BOOT });
  }

  preload(): void {
    // Carga un logo simple o mensaje de carga
    // Puedes reemplazar esto con un logo real
    this.load.text('loading', 'assets/loading.txt');
  }

  create(): void {
    // Muestra un mensaje de carga
    this.add
      .text(this.scale.width / 2, this.scale.height / 2, 'Cargando...', {
        fontSize: '32px',
        color: '#ffffff',
        fontFamily: 'Arial',
      })
      .setOrigin(0.5);

    // Inicia la escena de precarga
    this.scene.start(SCENES.PRELOAD);
  }
}

