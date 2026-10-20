import { MapaOcupacao } from "./ocupacao/MapaOcupacao";

const mapaRecepcao1 = new MapaOcupacao();
const mapaRecepcao2 = new MapaOcupacao();

mapaRecepcao1.ocupar(101, new Date(2026, 10, 5), new Date(2026, 10, 8));
mapaRecepcao2.ocupar(101, new Date(2026, 10, 5), new Date(2026, 10, 8));

console.log("Quarto 101 reservado duas vezes no mesmo período: overbooking!");