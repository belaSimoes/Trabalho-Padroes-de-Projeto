import { MapaOcupacao } from "./ocupacao/MapaOcupacao";

const mapa1 = MapaOcupacao.obterInstancia();
const mapa2 = MapaOcupacao.obterInstancia();
console.log("É o mesmo mapa?", mapa1 === mapa2);

mapa1.ocupar(101);
mapa2.ocupar(101);