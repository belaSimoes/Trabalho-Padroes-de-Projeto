export class Reserva {
  cafeDaManha = false;
  transfer = false;
  acompanhantes: string[] = [];

  constructor(public hospede: string, public quarto: number, public diarias: number) {}

  valorTotal(): number {
    let total = this.diarias * 200;
    if (this.cafeDaManha) total += this.diarias * 30;
    if (this.transfer) total += 80;
    return total;
  }

  clone(): Reserva {
    const copia = new Reserva(this.hospede, this.quarto, this.diarias);
    copia.cafeDaManha = this.cafeDaManha;
    copia.transfer = this.transfer;
    copia.acompanhantes = [...this.acompanhantes];
    return copia;
  }
}