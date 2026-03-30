class Parquimetro {
  constructor() {
    this.valor30Min = 1.00;
    this.valor60Min = 1.75;
    this.valor120Min = 3.00;
  }

  calcular(valor) {
    if (isNaN(valor) || valor <= 0) {
      return {
        mensagem: 'Digite um valor válido.',
        tempo: 0,
        troco: 0
      };
    }

    if (valor < this.valor30Min) {
      return {
        mensagem: 'Valor insuficiente.',
        tempo: 0,
        troco: valor
      };
    }

    if (valor >= this.valor120Min) {
      return {
        mensagem: 'Tempo concedido: 120 minutos.',
        tempo: 120,
        troco: valor - this.valor120Min
      };
    }

    if (valor >= this.valor60Min) {
      return {
        mensagem: 'Tempo concedido: 60 minutos.',
        tempo: 60,
        troco: valor - this.valor60Min
      };
    }

    return {
      mensagem: 'Tempo concedido: 30 minutos.',
      tempo: 30,
      troco: valor - this.valor30Min
    };
  }
}

class InterfaceParquimetro {
  constructor() {
    this.inputValor = document.getElementById('valor');
    this.botaoCalcular = document.getElementById('calcular');
    this.botaoLimpar = document.getElementById('limpar');
    this.resultado = document.getElementById('resultado');
    this.parquimetro = new Parquimetro();

    this.inicializarEventos();
  }

  inicializarEventos() {
    this.botaoCalcular.addEventListener('click', () => this.mostrarResultado());
    this.botaoLimpar.addEventListener('click', () => this.limpar());
  }

  mostrarResultado() {
    const valor = Number(this.inputValor.value);
    const retorno = this.parquimetro.calcular(valor);

    if (retorno.tempo === 0) {
      this.resultado.innerHTML = `<strong>${retorno.mensagem}</strong>`;
      return;
    }

    this.resultado.innerHTML = `
      <strong>${retorno.mensagem}</strong><br>
      Troco: R$ ${retorno.troco.toFixed(2).replace('.', ',')}
    `;
  }

  limpar() {
    this.inputValor.value = '';
    this.resultado.innerHTML = 'Aguardando valor...';
    this.inputValor.focus();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new InterfaceParquimetro();
});