import { CanalConfirmacao } from "../confirmacao/CanalConfirmacao";

export class Recepcao {
  constructor(private canal: CanalConfirmacao) {}

  confirmarReserva(mensagem: string): void {
    const comunicado = this.canal.criarComunicado();
    comunicado.enviar(mensagem);
  }
}