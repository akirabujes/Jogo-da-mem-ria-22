import { LitElement, html, css } from 'lit';

class JogoMemoria extends LitElement {

  static properties = {
    cartas: { type: Array },
    primeiraCarta: { type: Object },
    segundaCarta: { type: Object },
    bloquear: { type: Boolean },
    pares: { type: Number }
  };

  static styles = css`
    .tabuleiro {
      display: grid;
      grid-template-columns: repeat(4, 100px);
      gap: 10px;
      justify-content: center;
      margin-top: 20px;
    }

    .carta {
      width: 100px;
      height: 100px;
      background: #444;
      color: transparent;
      font-size: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      border-radius: 10px;
    }

    .revelada {
      background: #fff;
      color: black;
    }

    button {
      margin-top: 10px;
      padding: 10px;
      cursor: pointer;
    }
  `;

  constructor() {
    super();
    this.emojis = ["🍎", "🚀", "👾", "🎲"];
    this.iniciarJogo();
  }

  iniciarJogo() {
    let cartasBase = [...this.emojis, ...this.emojis];

    this.cartas = cartasBase
      .sort(() => Math.random() - 0.5)
      .map((emoji, index) => ({
        id: index,
        emoji,
        revelada: false,
        bloqueada: false
      }));

    this.primeiraCarta = null;
    this.segundaCarta = null;
    this.bloquear = false;
    this.pares = 0;
  }

  virarCarta(carta) {
    if (this.bloquear) return;
    if (carta.revelada) return;

    carta.revelada = true;
    this.requestUpdate();

    if (!this.primeiraCarta) {
      this.primeiraCarta = carta;
      return;
    }

    this.segundaCarta = carta;
    this.verificarMatch();
  }

  verificarMatch() {
    if (this.primeiraCarta.emoji === this.segundaCarta.emoji) {
      this.pares++;
      this.resetar();

      if (this.pares === 4) {
        setTimeout(() => alert("Você venceu!"), 300);
      }
    } else {
      this.bloquear = true;

      setTimeout(() => {
        this.primeiraCarta.revelada = false;
        this.segundaCarta.revelada = false;
        this.resetar();
      }, 800);
    }
  }

  resetar() {
    this.primeiraCarta = null;
    this.segundaCarta = null;
    this.bloquear = false;
    this.requestUpdate();
  }

  render() {
    return html`
      <button @click=${() => this.iniciarJogo()}>
        Reiniciar
      </button>

      <div class="tabuleiro">
        ${this.cartas.map(carta => html`
          <div
            class="carta ${carta.revelada ? 'revelada' : ''}"
            @click=${() => this.virarCarta(carta)}
          >
            ${carta.emoji}
          </div>
        `)}
      </div>
    `;
  }
}

customElements.define('jogo-memoria', JogoMemoria);