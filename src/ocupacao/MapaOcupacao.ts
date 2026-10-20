export class MapaOcupacao {
  private ocupacoes: { quarto: number; entrada: Date; saida: Date }[] = [];

  estaLivre(quarto: number, entrada: Date, saida: Date): boolean {
    for (const o of this.ocupacoes) {
      if (o.quarto === quarto && entrada < o.saida && saida > o.entrada) {
        return false;
      }
    }
    return true;
  }

  ocupar(quarto: number, entrada: Date, saida: Date): void {
    if (!this.estaLivre(quarto, entrada, saida)) {
      throw new Error(`Quarto ${quarto} já está ocupado nesse período`);
    }
    this.ocupacoes.push({ quarto, entrada, saida });
  }
}


