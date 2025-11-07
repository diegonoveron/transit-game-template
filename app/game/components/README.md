# Componentes del Juego

## Game.tsx

Componente principal que inicializa Phaser y gestiona el ciclo de vida del juego.

### Uso

```tsx
import Game from './game/components/Game';

export default function Home() {
  return <Game />;
}
```

### Características

- Inicializa Phaser con la configuración del juego
- Registra todas las escenas
- Gestiona el cleanup cuando el componente se desmonta

