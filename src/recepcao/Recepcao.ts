import { CanalConfirmacao } from "../confirmacao/CanalConfirmacao";
import { FabricaEstadia } from "../estadia/Estadia";
import { MapaOcupacao } from "../ocupacao/MapaOcupacao";
import { Reserva } from "../reservas/Reserva";

export class Recepcao {
  constructor(private canal: CanalConfirmacao, private fabrica: FabricaEstadia) {}

  registrar(reserva: Reserva): void {
    const livre = MapaOcupacao.obterInstancia().ocupar(reserva.quarto);
    if (!livre) return;

    const valor = reserva.valorTotal();
    this.fabrica.criarCobranca().cobrar(valor);
    this.fabrica.criarComprovante().emitir(valor);
    this.confirmarReserva("Reserva de " + reserva.hospede + " no quarto " + reserva.quarto + " confirmada");
  }

  confirmarReserva(mensagem: string): void {
    const comunicado = this.canal.criarComunicado();
    comunicado.enviar(mensagem);
  }
}