import { MapaOcupacao } from "./ocupacao/MapaOcupacao";
import { Recepcao } from "./recepcao/Recepcao";

const mapa1 = MapaOcupacao.obterInstancia();
const mapa2 = MapaOcupacao.obterInstancia();
console.log("É o mesmo mapa?", mapa1 === mapa2);

mapa1.ocupar(101);
mapa2.ocupar(101);

const recepcao = new Recepcao();
recepcao.confirmarReserva("email", "Reserva do quarto 101 confirmada");
recepcao.confirmarReserva("whatsapp", "Reserva do quarto 101 confirmada");