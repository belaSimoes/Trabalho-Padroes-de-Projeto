# Sistema de reservas de hotel

## Domínio
O sistema é usado pela recepcionista do hotel para fazer as reservas dos quartos.
Quando o hóspede pede um quarto ela coloca o nome dele, o número do quarto e as datas,
e se ele quiser pode colocar café da manhã, transfer do aeroporto ou late checkout.
Antes de fechar a reserva o sistema olha se o quarto já está ocupado nessas datas,
para não reservar o mesmo quarto pra duas pessoas.
Depois sai a cobrança e o comprovante, que mudam se a estadia é paga pela empresa
ou pelo próprio hóspede, e o hóspede recebe a confirmação por e-mail ou whatsapp.

## Entidades
- reserva
- mapa de ocupação dos quartos
- perfil da estadia (corporativa ou particular)
- canal de confirmação

## Fluxo
1. a recepcionista monta a reserva
2. o quarto é marcado como ocupado no mapa
3. é gerada a cobrança e o comprovante
4. o hóspede recebe a confirmação
5. quando é excursão, copia uma reserva pronta e troca só o hóspede e o quarto

## Onde cada padrão vai entrar

| Padrão | Onde | Por quê |
|---|---|---|
| Singleton | mapa de ocupação | se tiver dois mapas cada um acha que o quarto tá livre e o mesmo quarto é vendido duas vezes |
| Factory Method | canal de confirmação | a recepção manda a confirmação sem saber se é e-mail ou whatsapp, e se aparecer outro canal não preciso mexer nela |
| Abstract Factory | perfil da estadia | a cobrança e o comprovante tem que ser do mesmo perfil, não pode cobrar da empresa e mandar recibo no cpf do hóspede |
| Builder | reserva | a reserva tem coisas obrigatórias e várias opcionais, no construtor ia ficar cheio de undefined |
| Prototype | reserva de excursão | as reservas são quase iguais, então copio uma e mudo só o que precisa, sem a cópia usar a mesma lista de acompanhantes da original |