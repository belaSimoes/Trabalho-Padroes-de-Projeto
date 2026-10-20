import { Comunicado, ComunicadoEmail, ComunicadoWhatsApp } from "./Comunicado";

export abstract class CanalConfirmacao {
  abstract criarComunicado(): Comunicado;
}

export class CanalEmail extends CanalConfirmacao {
  criarComunicado(): Comunicado {
    return new ComunicadoEmail();
  }
}

export class CanalWhatsApp extends CanalConfirmacao {
  criarComunicado(): Comunicado {
    return new ComunicadoWhatsApp();
  }
}