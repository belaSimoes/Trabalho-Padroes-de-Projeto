import { Reserva } from "./Reserva";

export class ReservaBuilder {
  private hospedeReserva = "";
  private quartoReserva = 0;
  private diariasReserva = 1;
  private cafeReserva = false;
  private transferReserva = false;
  private acompanhantesReserva: string[] = [];

  hospede(nome: string) {
    this.hospedeReserva = nome;
    return this;
  }

  quarto(numero: number) {
    this.quartoReserva = numero;
    return this;
  }

  diarias(quantidade: number) {
    this.diariasReserva = quantidade;
    return this;
  }

  cafeDaManha() {
    this.cafeReserva = true;
    return this;
  }

  transfer() {
    this.transferReserva = true;
    return this;
  }

  acompanhante(nome: string) {
    this.acompanhantesReserva.push(nome);
    return this;
  }

  build(): Reserva {
    const reserva = new Reserva(this.hospedeReserva, this.quartoReserva, this.diariasReserva);
    if (this.cafeReserva) reserva.cafeDaManha = true;
    if (this.transferReserva) reserva.transfer = true;
    if (this.acompanhantesReserva.length > 0) reserva.acompanhantes = [...this.acompanhantesReserva];
    return reserva;
  }
}