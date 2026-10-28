
import { CanalConfirmacao } from "../confirmacao/CanalConfirmacao";
import { FabricaEstadia } from "../estadia/Estadia";
import { Recepcao } from "../recepcao/Recepcao";
import { Reserva } from "../reservas/Reserva";
import { ReservaBuilder } from "../reservas/ReservaBuilder";

export interface OpcoesReserva {
  cafeDaManha?: boolean;
  transfer?: boolean;
  acompanhantes?: string[];
}

export class SistemaReservasFacade {
  private recepcao: Recepcao;

  constructor(canal: CanalConfirmacao, fabrica: FabricaEstadia) {
    this.recepcao = new Recepcao(canal, fabrica);
  }

  reservar(
    hospede: string,
    quarto: number,
    diarias: number,
    opcoes: OpcoesReserva = {}
  ): Reserva {
    const builder = new ReservaBuilder()
      .hospede(hospede)
      .quarto(quarto)
      .diarias(diarias);

    if (opcoes.cafeDaManha) builder.cafeDaManha();
    if (opcoes.transfer) builder.transfer();
    if (opcoes.acompanhantes) {
      for (const acompanhante of opcoes.acompanhantes) {
        builder.acompanhante(acompanhante);
      }
    }

    const reserva = builder.build();
    this.recepcao.registrar(reserva);
    return reserva;
  }

  registrar(reserva: Reserva): void {
    this.recepcao.registrar(reserva);
  }
}
