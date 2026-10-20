export interface Comunicado {
  enviar(mensagem: string): void;
}

export class ComunicadoEmail implements Comunicado {
  enviar(mensagem: string): void {
    console.log("E-mail: " + mensagem);
  }
}

export class ComunicadoWhatsApp implements Comunicado {
  enviar(mensagem: string): void {
    console.log("WhatsApp: " + mensagem);
  }
}