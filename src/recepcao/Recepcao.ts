import { ComunicadoEmail, ComunicadoWhatsApp } from "../confirmacao/Comunicado";

export class Recepcao {
  confirmarReserva(canal: string, mensagem: string): void {
    if (canal === "email") {
      new ComunicadoEmail().enviar(mensagem);
    } else if (canal === "whatsapp") {
      new ComunicadoWhatsApp().enviar(mensagem);
    }
  }
}