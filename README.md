# Plantão N1 · Help Desk Simulator

[![Validar simulador](https://github.com/devAndreNicolas/help-desk-simulator/actions/workflows/ci.yml/badge.svg)](https://github.com/devAndreNicolas/help-desk-simulator/actions/workflows/ci.yml)

Treine a triagem de chamados de TI no varejo em 13 atendimentos fictícios. Investigue o relato, solicite acesso à tela simulada, consulte a equipe, registre as evidências e decida se resolve ou encaminha.

## Executar

Abra o arquivo `index.html` no navegador ou rode `python3 -m http.server 8000` na raiz e acesse http://localhost:8000. Não é necessário instalar pacotes.

As telas são didáticas. Não há conexão a bancos, ERPs ou sistemas reais. Use apenas dados fictícios. As respostas seguem roteiros e palavras-chave. A voz depende do navegador. O histórico fica no armazenamento local de cada origem e não migra entre domínios.

## Publicar no GitHub Pages

1. Abra [Settings → Pages](https://github.com/devAndreNicolas/help-desk-simulator/settings/pages).
2. Em **Build and deployment**, selecione **Deploy from a branch**.
3. Selecione **main**, pasta **/ (root)** e clique em **Save**.
4. Acompanhe a publicação em [Actions](https://github.com/devAndreNicolas/help-desk-simulator/actions). Após a conclusão, abra [o simulador](https://devandrenicolas.github.io/help-desk-simulator/).

## Validação

Execute `node tests/simulator.cjs` na raiz com Node.js 20 ou superior. O workflow **Validar simulador** roda em pushes para main, pull requests e disparos manuais. Ele verifica a pontuação com destino correto e incorreto e o registro no histórico em cada cenário usando uma simulação do DOM. A publicação é feita pelo fluxo próprio do Pages após a ativação.
