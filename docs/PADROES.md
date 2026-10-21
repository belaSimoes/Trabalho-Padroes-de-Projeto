# Padrões usados no sistema

## Singleton
Onde: src/ocupacao/MapaOcupacao.ts

Problema: o mapa guarda quais quartos estão ocupados. Se cada recepção tivesse o seu mapa, uma não ia ver o que a outra reservou e o mesmo quarto podia ser vendido duas vezes.

Por quê: o construtor é privado, então ninguém consegue dar new MapaOcupacao. O obterInstancia cria o mapa só na primeira vez e depois devolve sempre o mesmo. No index.ts o mapa1 === mapa2 dá true, e quando a segunda recepção tenta o quarto 101 ele já aparece como ocupado.

## Factory Method
Onde: src/confirmacao/CanalConfirmacao.ts (creators) e src/confirmacao/Comunicado.ts (produtos)

Problema: a recepção precisa mandar a confirmação por e-mail ou whatsapp. Antes ela escolhia com if, e todo canal novo ia obrigar a mexer nela.

Por quê: CanalConfirmacao é abstrata e tem o método criarComunicado, que é o factory method. CanalEmail e CanalWhatsApp decidem qual comunicado criar. A Recepcao só conhece o CanalConfirmacao, então pra ter SMS eu crio ComunicadoSMS e CanalSMS e não mexo na Recepcao.

## Abstract Factory
Onde: src/estadia/Estadia.ts

Problema: a cobrança e o comprovante têm que ser do mesmo tipo de estadia. Não pode cobrar da empresa e mandar recibo no CPF do hóspede.

Por quê: a interface FabricaEstadia cria as duas coisas juntas, criarCobranca e criarComprovante. A FabricaEstadiaEmpresa só cria as peças da empresa e a FabricaEstadiaParticular só as do hóspede, então não tem como misturar. A Recepcao recebe a fábrica pronta e não conhece as classes concretas.

## Builder
Onde: src/reservas/ReservaBuilder.ts, que monta a Reserva de src/reservas/Reserva.ts

Problema: a reserva tem hóspede, quarto e diárias, e pode ter café da manhã, transfer e acompanhantes. Num construtor com tudo ia ficar cheio de undefined e ninguém ia saber o que é cada parâmetro.

Por quê: cada parte tem seu método e todos devolvem this, então dá pra encadear. O build monta a reserva e só coloca o opcional que foi chamado.

## Prototype
Onde: método clone em src/reservas/Reserva.ts

Problema: numa excursão as reservas são quase iguais. Montar tudo de novo dá trabalho, e copiar na mão faz a cópia usar a mesma lista de acompanhantes da original.

Por quê: o clone cria uma reserva nova e copia a lista com [...this.acompanhantes]. No index.ts a cópia ganha mais um acompanhante e a reserva modelo continua igual.

## Como os padrões se juntam
O Builder monta a reserva. A Recepcao registra: usa o MapaOcupacao (Singleton) pra bloquear o quarto, a fábrica da estadia (Abstract Factory) pra cobrança e comprovante, e o canal (Factory Method) pra confirmação. Na excursão a reserva feita pelo Builder é clonada (Prototype) e registrada do mesmo jeito.