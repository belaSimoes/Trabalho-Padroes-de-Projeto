import { MapaOcupacao } from "./ocupacao/MapaOcupacao";
import { Recepcao } from "./recepcao/Recepcao";
import { CanalEmail, CanalWhatsApp } from "./confirmacao/CanalConfirmacao";
import { ReservaBuilder } from "./reservas/ReservaBuilder";

const mapa1 = MapaOcupacao.obterInstancia();
const mapa2 = MapaOcupacao.obterInstancia();
console.log("É o mesmo mapa?", mapa1 === mapa2);

mapa1.ocupar(101);
mapa2.ocupar(101);

const recepcaoEmail = new Recepcao(new CanalEmail());
recepcaoEmail.confirmarReserva("Reserva do quarto 101 confirmada");

const recepcaoWhatsApp = new Recepcao(new CanalWhatsApp());
recepcaoWhatsApp.confirmarReserva("Reserva do quarto 101 confirmada");

const reserva = new ReservaBuilder().hospede("Ana").quarto(102).diarias(3).cafeDaManha().build();
console.log(reserva);