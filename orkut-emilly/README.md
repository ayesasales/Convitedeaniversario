# Convite Orkut da Emilly

Projeto criado com React + Vite + JavaScript + CSS puro.

## Como executar
1. Instale o Node.js (versão LTS).
2. Abra esta pasta no VS Code.
3. Abra o terminal integrado.
4. Execute `npm install`.
5. Execute `npm run dev`.
6. Abra o endereço local exibido pelo Vite (normalmente http://localhost:5173).

## Personalização
- Foto de perfil: `public/emilly-perfil.webp`
- Conteúdo, comunidades, RSVP, scrapbook e player: `src/App.jsx`
- Aparência: `src/style.css`

## Documentação
- [Casos de uso](docs/casos-de-uso.md)
- [Diagrama de casos de uso](docs/diagrama-de-casos-de-uso.md)

## Importante sobre a lista de presença e recados
Esta primeira etapa salva confirmações e recados no `localStorage` do navegador. Isso permite testar a interação, mas não sincroniza dados entre dispositivos. Para uma lista compartilhada de verdade, conecte um projeto Supabase e substitua a persistência local por tabelas e políticas de acesso apropriadas.

O player abre a faixa no YouTube após clique do visitante; a reprodução automática foi evitada porque navegadores bloqueiam áudio automático e a música é protegida por direitos autorais.
