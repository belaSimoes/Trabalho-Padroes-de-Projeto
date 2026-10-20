export class MapaOcupacao {
  private static instancia: MapaOcupacao;
  private quartosOcupados: number[] = [];

  private constructor() {}

  static obterInstancia(): MapaOcupacao {
    if (!MapaOcupacao.instancia) {
      MapaOcupacao.instancia = new MapaOcupacao();
    }
    return MapaOcupacao.instancia;
  }

  ocupar(quarto: number): boolean {
    if (this.quartosOcupados.includes(quarto)) {
      console.log(`Quarto ${quarto} já está ocupado`);
      return false;
    }
    this.quartosOcupados.push(quarto);
    console.log(`Quarto ${quarto} reservado`);
    return true;
  }
}