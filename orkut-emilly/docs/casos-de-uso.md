# Casos de uso — Convite da Emilly

## Escopo

O sistema é um convite de aniversário em formato de perfil nostálgico. O visitante pode consultar as informações da festa, confirmar presença, deixar recados e acessar links externos. Confirmações e recados são armazenados somente no navegador em uso.

## Atores

- **Visitante:** pessoa que acessa e interage com o convite.
- **Armazenamento local do navegador:** mantém confirmações e recados neste dispositivo e navegador.
- **YouTube:** destino externo do link para ouvir a música.
- **Google Maps:** destino externo do link de endereço.

## Diagrama de casos de uso

```mermaid
flowchart LR
    Visitor[Visitante]
    Storage[(Armazenamento local)]
    YouTube[YouTube]
    Maps[Google Maps]

    subgraph Invite["Convite de aniversário"]
        UC1([Visualizar perfil e festa])
        UC2([Consultar contagem regressiva])
        UC3([Navegar pelas seções])
        UC4([Consultar endereço no mapa])
        UC5([Ouvir música])
        UC6([Confirmar presença])
        UC7([Consultar confirmações])
        UC8([Deixar recado])
        UC9([Consultar recados])
        UC10([Enviar beijo em um recado])
        UC11([Copiar link do convite])
        UC12([Consultar comunidades])
        UC13([Simular entrada em comunidade])
    end

    Visitor --- UC1
    Visitor --- UC2
    Visitor --- UC3
    Visitor --- UC4
    Visitor --- UC5
    Visitor --- UC6
    Visitor --- UC7
    Visitor --- UC8
    Visitor --- UC9
    Visitor --- UC10
    Visitor --- UC11
    Visitor --- UC12
    Visitor --- UC13

    UC4 --> Maps
    UC5 --> YouTube
    UC6 --> Storage
    UC7 --> Storage
    UC8 --> Storage
    UC9 --> Storage
```

## Descrição dos casos de uso

### UC01 — Visualizar perfil e festa

- **Ator principal:** Visitante.
- **Pré-condição:** O convite está acessível no navegador.
- **Fluxo principal:** O visitante abre o site e consulta o perfil da aniversariante, a data, o horário, o local e o tema da festa.
- **Pós-condição:** As informações são exibidas; nenhuma alteração é salva.

### UC02 — Consultar contagem regressiva

- **Ator principal:** Visitante.
- **Fluxo principal:** O site calcula e atualiza a distância entre o momento atual e o início da festa.
- **Pós-condição:** Dias, horas, minutos e segundos restantes são exibidos.

### UC03 — Navegar pelas seções

- **Ator principal:** Visitante.
- **Fluxo principal:** O visitante usa os controles de navegação para selecionar uma seção ou rolar até ela.
- **Observação:** Algumas opções de navegação são apenas representativas e não possuem uma seção com conteúdo próprio nesta versão.

### UC04 — Consultar endereço no mapa

- **Ator principal:** Visitante.
- **Fluxo principal:** O visitante seleciona o link do endereço e o navegador abre uma busca pelo local no Google Maps.
- **Pós-condição:** O visitante é direcionado a um serviço externo.

### UC05 — Ouvir música

- **Ator principal:** Visitante.
- **Fluxo principal:** O visitante seleciona o botão para ouvir Britney Spears e o navegador abre a faixa no YouTube.
- **Pós-condição:** A reprodução fica sob controle do YouTube e das políticas do navegador.

### UC06 — Confirmar presença

- **Ator principal:** Visitante.
- **Pré-condição:** O visitante está na seção de confirmação.
- **Fluxo principal:**
  1. Informa o nome e a quantidade de pessoas (de 1 a 5).
  2. Envia o formulário.
  3. O sistema registra o nome, a quantidade e a data da confirmação.
  4. A confirmação é salva no armazenamento local do navegador e aparece na lista.
- **Fluxos alternativos:**
  - Se o nome estiver vazio, o sistema pede que o visitante o informe.
  - Se já houver uma confirmação com o mesmo nome (sem diferenciar maiúsculas de minúsculas), o sistema avisa e não cria outra.
- **Pós-condição:** A confirmação fica disponível neste navegador; não é sincronizada com outros dispositivos.

### UC07 — Consultar confirmações

- **Ator principal:** Visitante.
- **Fluxo principal:** O visitante consulta a quantidade total de pessoas confirmadas e os nomes registrados. Se houver mais de cinco confirmações, pode expandir a lista.
- **Pós-condição:** Os dados são lidos do armazenamento local do navegador.

### UC08 — Deixar recado

- **Ator principal:** Visitante.
- **Pré-condição:** O visitante está na seção de recados.
- **Fluxo principal:**
  1. Informa o nome e escreve uma mensagem.
  2. Envia o formulário.
  3. O sistema registra o nome, a mensagem e a data, salva o recado localmente e o exibe no mural.
- **Fluxo alternativo:** Se o nome ou a mensagem estiverem vazios, o sistema pede o preenchimento dos campos.
- **Pós-condição:** O recado fica disponível neste navegador.

### UC09 — Consultar recados

- **Ator principal:** Visitante.
- **Fluxo principal:** O visitante lê os recados exibidos no mural, incluindo os recados iniciais e os salvos localmente.
- **Pós-condição:** Nenhum dado é alterado.

### UC10 — Enviar beijo em um recado

- **Ator principal:** Visitante.
- **Fluxo principal:** O visitante seleciona “responder / mandar beijo” em um recado e recebe uma mensagem de confirmação na página.
- **Observação:** A interação é apenas visual; não cria uma resposta persistente.

### UC11 — Copiar link do convite

- **Ator principal:** Visitante.
- **Fluxo principal:** O visitante seleciona o botão de compartilhamento; o site tenta copiar o endereço atual para a área de transferência e exibe uma confirmação.

### UC12 e UC13 — Consultar comunidades e simular entrada

- **Ator principal:** Visitante.
- **Fluxo principal:** O visitante consulta a lista de comunidades e pode selecionar uma delas.
- **Pós-condição:** O site exibe uma mensagem de entrada simulada; a associação não é persistida.
