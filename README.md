# Casa Japandi

Uma casa em escala real para explorar e redecorar no navegador. A versão `japandi` mantém a planta, os vãos, os desníveis e os pés-direitos da casa original. Carvalho, linho, cerâmica e luz difusa dão continuidade aos ambientes. Todo o mobiliário foi modelado de novo para esta planta, inclusive as peças opcionais no catálogo.

[![Sala de estar da Casa Japandi](galeria/sala.jpg)](galeria/sala.jpg)

[Abrir a casa](#abrir-a-casa) · [Galeria](#galeria) · [Controles](#controles) · [Móveis, medidas e referências](REFERENCIAS.md)

## Abrir a casa

Use Chrome ou Edge com WebGL 2 e aceleração gráfica ativa. Na raiz do projeto, execute o comando abaixo e abra [localhost:8000](http://127.0.0.1:8000/).

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Essa versão busca o Three.js no jsDelivr e gera todos os móveis no navegador. Mantenha `index.html`, `studio.css` e `thumbs.js` juntos. Para abrir com um duplo clique e sem internet, [gere o arquivo único](#arquivo-offline-e-teste).

## Galeria

As doze fotos abaixo saíram do próprio 3D. Veja as [imagens do Pinterest que inspiraram os ambientes e as medidas de cada peça](REFERENCIAS.md).

Na sala, o sofá de carvalho de 220 × 85 × 77 cm fica de frente para a TV. A mesa de travertino de 80 cm de diâmetro fica a 45,8 cm do sofá e à mesma distância do rack. No jantar, quatro cadeiras cercam a mesa redonda de 110 cm de diâmetro.

| Sofá | Cozinha e jantar |
| --- | --- |
| [![Vista do sofá](galeria/sofa.jpg)](galeria/sofa.jpg) | [![Cozinha integrada à sala](galeria/coz.jpg)](galeria/coz.jpg) |

Os dois quartos de trabalho preservam seus usos. O primeiro reúne o computador, o aparador com portas de correr e a tapeçaria. No segundo, o piano e uma poltrona formam o canto de leitura e música. A suíte tem uma cama baixa para colchão de 160 × 200 cm.

| Quarto 1 | Quarto 2 | Suíte |
| --- | --- | --- |
| [![Escritório do Quarto 1](galeria/q1.jpg)](galeria/q1.jpg) | [![Escritório do Quarto 2](galeria/q2.jpg)](galeria/q2.jpg) | [![Suíte com cama baixa](galeria/suite.jpg)](galeria/suite.jpg) |

| Corredor | Banheiro social | Banho da suíte |
| --- | --- | --- |
| [![Corredor dos quartos](galeria/corr.jpg)](galeria/corr.jpg) | [![Banheiro social](galeria/wc.jpg)](galeria/wc.jpg) | [![Banheiro da suíte](galeria/banho.jpg)](galeria/banho.jpg) |

| Área de luz | Garagem | Quintal |
| --- | --- | --- |
| [![Jardim da área de luz](galeria/jardim.jpg)](galeria/jardim.jpg) | [![Garagem e entrada](galeria/gar.jpg)](galeria/gar.jpg) | [![Quintal lateral](galeria/quintal.jpg)](galeria/quintal.jpg) |

## Controles

Escolha um ambiente no canto superior esquerdo. A tecla **B** alterna entre **Explorar** e **Decorar**. Compare a luz de dia, ao entardecer e à noite. Se o passeio ficar lento, escolha **Ajustes → Qualidade → Leve**.

### Explorar

Clique na cena para olhar com o mouse. No celular, arraste à esquerda para andar e à direita para olhar.

| Ação | Controle |
| --- | --- |
| Caminhar, correr ou liberar o cursor | WASD ou setas, Shift para correr, Esc para liberar |
| Sentar no sofá ou levantar | V |
| Medir a distância entre dois pontos | M e dois cliques na cena |
| Salvar uma foto em JPEG de 2400 × 1800 px | F |
| Alternar os acabamentos de carvalho e sálvia da sala | P |
| Alternar entre o aparador shoji e a biblioteca do Quarto 1 | T |

### Decorar

Abra **Móveis → Catálogo** e arraste uma peça ou toque nela e depois no destino. Em **Na casa**, escolha um móvel para localizá-lo. A indicação verde confirma o espaço livre. Em vermelho, o editor explica o conflito e preserva a posição anterior.

| Ação | Controle |
| --- | --- |
| Mover ou ajustar em passos de 1 cm | Arraste ou use as setas. Para o ajuste fino, use Alt + seta |
| Levar a outro cômodo | X ou **Mover**, escolha o ambiente e clique no destino |
| Girar 90°, duplicar ou excluir | R, Ctrl + D ou Delete |
| Alternar entre encaixe de 5 cm, 25 cm e livre | G |
| Desfazer, refazer ou cancelar | Ctrl + Z, Ctrl + Y ou Esc |
| Deslocar, girar ou aproximar a câmera | Arraste o chão, use Q ou E e a roda do mouse ou a pinça |
| Alternar entre planta e vista inclinada | Botão do cubo |

**Salvar uma disposição.** O navegador salva as alterações localmente, em um espaço separado do projeto original. Para levar a disposição a outro computador ou trocar entre a versão do servidor e a offline, use **Ajustes → Exportar** e depois **Importar** no destino. Guarde o JSON antes de restaurar as posições originais.

**Conferir medidas.** A planta usa metros. O catálogo mostra largura × profundidade × altura em centímetros. O editor considera paredes, vãos, giro de portas, desníveis e outros móveis. Bancadas e louças são fixas. Os volumes de colisão simplificam curvas, folhagens e acessórios. Confira as medidas e a circulação no imóvel antes de comprar ou fabricar. Consulte as [fichas de referência e adaptações](REFERENCIAS.md).

## Arquivo offline e teste

Com Node.js e npm instalados, execute na raiz do repositório. O segundo comando gera `Casa-Japandi.html` com o motor, os modelos e a interface incorporados. Abra esse arquivo diretamente no navegador.

```sh
npm install --no-save --no-package-lock three@0.170.0 esbuild@0.25.11 playwright-core@1.56.1
node offline.mjs Casa-Japandi.html
```

Para validar a versão gerada, execute o teste com o Chrome instalado. Para usar o Edge, defina a variável de ambiente `BROWSER_CHANNEL` como `msedge`.

```sh
node test/editor.mjs Casa-Japandi.html
```

O teste verifica o carregamento sem rede, o catálogo, as medidas, a movimentação dos móveis, as colisões, o histórico e a persistência da disposição.
