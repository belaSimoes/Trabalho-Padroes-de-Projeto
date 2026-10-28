import { MapaOcupacao } from "./ocupacao/MapaOcupacao";
import { Recepcao } from "./recepcao/Recepcao";
import { CanalEmail, CanalWhatsApp } from "./confirmacao/CanalConfirmacao";
import { FabricaEstadiaEmpresa, FabricaEstadiaParticular } from "./estadia/Estadia";
import { ReservaBuilder } from "./reservas/ReservaBuilder";

const mapa1 = MapaOcupacao.obterInstancia();
const mapa2 = MapaOcupacao.obterInstancia();
console.log("É o mesmo mapa?", mapa1 === mapa2);

const recepcaoEmpresa = new Recepcao(new CanalEmail(), new FabricaEstadiaEmpresa());
const recepcaoParticular = new Recepcao(new CanalWhatsApp(), new FabricaEstadiaParticular());

console.log("\n--- Reserva corporativa ---");
const reserva1 = new ReservaBuilder().hospede("Carlos").quarto(101).diarias(3).cafeDaManha().build();
recepcaoEmpresa.registrar(reserva1);

console.
import { MapaOcupacao } from "./ocupacao/MapaOcupacao";
import { CanalEmail, CanalWhatsApp } from "./confirmacao/CanalConfirmacao";
import { FabricaEstadiaEmpresa, FabricaEstadiaParticular } from "./estadia/Estadia";
import { ReservaBuilder } from "./reservas/ReservaBuilder";
import { SistemaReservasFacade } from "./fachada/SistemaReservasFacade";

const mapa1 = MapaOcupacao.obterInstancia();
const mapa2 = MapaOcupacao.obterInstancia();
console.log("É o mesmo mapa?", mapa1 === mapa2);

const reservasEmpresa = new SistemaReservasFacade(new CanalEmail(), new FabricaEstadiaEmpresa());
const reservasParticulares = new SistemaReservasFacade(new CanalWhatsApp(), new FabricaEstadiaParticular());

console.log("\n--- Reserva corporativa ---");
reservasEmpresa.reservar("Carlos", 101, 3, { cafeDaManha: true });

console.log("\n--- Reserva particular ---");
reservasParticulares.reservar("Ana", 102, 2, { transfer: true });

console.log("\n--- Tentando o quarto 101 de novo ---");
reservasParticulares.reservar("João", 101, 1);

console.log("\n--- Excursão ---");
const modelo = new ReservaBuilder()
  .hospede("Escola Azul")
  .quarto(201)
  .diarias(2)
  .cafeDaManha()
  .acompanhante("Professora Lia")
  .build();
const copia = modelo.clone();
copia.hospede = "Escola Azul - grupo 2";
copia.quarto = 202;
copia.acompanhantes.push("Professor Rui");

console.log("Acompanhantes do modelo:", modelo.acompanhantes);
console.log("Acompanhantes da cópia:", copia.acompanhantes);

reservasParticulares.registrar(modelo);
reservasParticulares.registrar(copia);
log("\n--- Reserva particular ---");
const reserva2 = new ReservaBuilder().hospede("Ana").quarto(102).diarias(2).transfer().build();
recepcaoParticular.registrar(reserva2);

console.log("\n--- Tentando o quarto 101 de novo ---");
const reserva3 = new ReservaBuilder().hospede("João").quarto(101).diarias(1).build();
recepcaoParticular.registrar(reserva3);

console.log("\n--- Excursão ---");
const modelo = new ReservaBuilder().hospede("Escola Azul").quarto(201).diarias(2).cafeDaManha().acompanhante("Professora Lia").build();
const copia = modelo.clone();
copia.hospede = "Escola Azul - grupo 2";
copia.quarto = 202;
copia.acompanhantes.push("Professor Rui");

console.log("Acompanhantes do modelo:", modelo.acompanhantes);
console.log("Acompanhantes da cópia:", copia.acompanhantes);

recepcaoParticular.registrar(modelo);
recepcaoParticular.registrar(copia);