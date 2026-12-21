# Casa 3D

Passeie pela casa em primeira pessoa ou abra **Decorar** para montar ambientes em escala. A planta usa metros. As medidas no catálogo aparecem em centímetros.

## Abrir

- **Arquivo único** — abra `Casa-3D.html` no Chrome ou Edge com WebGL 2. Essa versão reúne o motor, a interface, os móveis e as miniaturas. Não precisa de conexão.
- **Repositório** — mantenha `index.html`, `studio.css`, `thumbs.js` e `moveis-glb.txt` juntos. Na pasta do projeto, execute `python -m http.server 8000 --bind 127.0.0.1` e abra [a casa no navegador](http://127.0.0.1:8000). O site carrega o Three.js pelo jsDelivr. Para abrir direto do disco, gere o arquivo único conforme as instruções no fim desta página.

## Decorar

Escolha o ambiente no topo da tela e clique em **Decorar** ou aperte **B**. O painel **Móveis** tem duas abas.

- **Catálogo** reúne 41 opções com miniaturas, busca e filtros. Arraste um cartão para a planta ou clique na peça e depois no destino. No celular, abra o painel pelo ícone do sofá, toque no cartão e toque na planta.
- **Na casa** agrupa os móveis colocados por ambiente. Selecione uma peça para centralizar a câmera e editar. Para levá-la a outro cômodo, clique em **Mover**, troque o ambiente no topo e escolha o destino.

A marca verde indica espaço disponível. A vermelha mostra o que impede a colocação. Ao soltar uma peça em conflito, a posição anterior é preservada. Ao inserir com um clique, escolha outro ponto ou cancele. Quadros e prateleiras precisam de parede livre. Aproxime a parte de trás da peça da parede para encaixar.

| Ação | Controle |
| --- | --- |
| Mover | Arraste a peça ou use as setas |
| Ajustar a posição | Alt + seta para passos de 1 cm, Alt para arrastar livremente |
| Girar a peça 90° | R |
| Duplicar ou excluir | Ctrl + D ou Delete |
| Desfazer ou refazer | Ctrl + Z ou Ctrl + Y |
| Cancelar a operação | Esc |
| Alternar encaixe de 5 cm, 25 cm ou livre | G |
| Deslocar a câmera | Arraste o chão ou use Shift + arrasto |
| Girar a câmera | Q ou E |
| Aproximar ou afastar | Roda do mouse, pinça com dois dedos ou botões + e − |
| Alternar planta e vista inclinada | Botão do cubo à direita |
| Enquadrar a casa inteira | Botão de enquadramento à direita |

### Medidas e colisões

As indicações seguem largura × profundidade × altura. Para móveis com dimensões de projeto, o catálogo indica o corpo principal. Nos demais casos, usa as dimensões aproximadas do modelo. A rotação mantém a escala. O aparador EKET do Quarto 1 mede **210 × 35 × 70 cm**. São dois armários de 70 cm com portas embutidas, ladeados por quatro nichos de 35 cm com fundo. O kit em nogueira fosca e a decoração se movem juntos.

Na sala, a **mesa de centro Juno** mede 100 × 60 × 30 cm. O tampo de 2,5 cm se apoia em três bases de 20 × 13 × 27,5 cm, redistribuídas para o novo tamanho. A mesa fica sobre o tapete, com cerca de 47,5 cm livres de cada lado. O encosto do sofá acompanha a antiga borda traseira do aparador. O aparador da sala e a mesa lateral continuam disponíveis em **Decorar → Catálogo**. Ao abrir um projeto antigo, o editor preserva posições personalizadas e deixa a Juno no catálogo se faltar espaço.

A validação usa volumes por peça e considera paredes, vãos, giro de portas, desníveis, altura livre, itens fixos e outros móveis. Aceita tapetes sob móveis e cadeiras encaixadas na mesa. Acessórios acompanham a peça principal. Paredes, bancadas e louças permanecem fixas. Folhagens, superfícies curvas e folgas de poucos milímetros são aproximadas. Confira a circulação no passeio e as medidas no local antes de executar a marcenaria.

## Explorar

Clique na cena para olhar com o mouse e use Esc para liberar o cursor. No celular, arraste à esquerda para andar e à direita para olhar.

| Ação | Controle |
| --- | --- |
| Andar ou correr | WASD ou setas, Shift para correr |
| Sentar no sofá ou levantar | V |
| Medir | M e clique nos dois pontos |
| Salvar foto JPEG de 2400 × 1800 | F |
| Alterar o acabamento da sala | P |
| Alternar entre aparador EKET com quadro e estante no Quarto 1 | T |

## Luz e desempenho

Alterne entre dia, entardecer e noite. Em **Ajustes**, regule a exposição e escolha a qualidade. A luz das aberturas, as superfícies e as sombras são aproximações em tempo real. A cena evita redesenhar quadros idênticos.

- **Automática** adapta a resolução ao tempo dos quadros e aplica sombras de contato quando a câmera para.
- **Leve** reduz a resolução das sombras e dispensa o passe de contato. É a opção para aparelhos com menos potência.
- **Alta** aumenta o limite de pixels e a definição das sombras de contato.

## Salvar e compartilhar a disposição

O navegador guarda a disposição localmente. Use **Ajustes → Exportar** para levar o projeto a outro navegador ou computador. O JSON inclui posições, rotações, cópias, exclusões e configuração do Quarto 1. **Importar** verifica os dados e rejeita conflitos. O histórico mantém até 60 alterações por sessão. O site e o arquivo local podem ter armazenamentos diferentes.

## Gerar e testar a versão offline

Com Node.js e npm instalados, execute na raiz do repositório.

```sh
npm install --no-save --no-package-lock three@0.170.0 esbuild@0.25.11 playwright-core@1.56.1
node offline.mjs
node test/editor.mjs
```

O teste usa Chrome instalado para validar a versão offline, o catálogo, as medidas do aparador EKET, o arrasto, a recusa de sobreposições, o histórico e a persistência. Para usar Edge, defina a variável de ambiente `BROWSER_CHANNEL` como `msedge`. O script de geração também aceita o caminho do HTML de saída como primeiro argumento.
