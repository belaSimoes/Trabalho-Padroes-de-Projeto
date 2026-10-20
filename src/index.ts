import { MapaOcupacao } from "./ocupacao/MapaOcupacao";
import { Recepcao } from "./recepcao/Recepcao";
import { CanalEmail, CanalWhatsApp } from "./confirmacao/CanalConfirmacao";

const mapa1 = MapaOcupacao.obterInstancia();
const mapa2 = MapaOcupacao.obterInstancia();
console.log("É o mesmo mapa?", mapa1 === mapa2);

mapa1.ocupar(101);
mapa2.ocupar(101);

const recepcaoEmail = new Recepcao(new CanalEmail());
recepcaoEmail.confirmarReserva("Reserva do quarto 101 confirmada");

const recepcaoWhatsApp = new Recepcao(new CanalWhatsApp());
recepcaoWhatsApp.confirmarReserva("Reserva do quarto 101 confirmada");