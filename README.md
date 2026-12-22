# Casa Mid-Century Modern

Parquet de madeira, estofados verde-oliva e um conjunto de globos de vidro dão o tom da sala. O mesmo desenho de semicírculos reaparece no tapete dos estúdios, no azulejo dos banheiros e nos cobogós do jardim. A versão `mid-century` mantém a estrutura, as medidas, os vãos e os desníveis da casa original. Todo o mobiliário foi modelado de novo.

[![Sala ao anoitecer](galeria/noite.jpg)](galeria/noite.jpg)

[Abrir a casa](#abrir-a-casa) · [Galeria](#galeria) · [Controles](#controles) · [Móveis, medidas e referências](REFERENCIAS.md)

## Abrir a casa

Use Chrome ou Edge com WebGL 2 e aceleração gráfica ativa. Na raiz do projeto, execute o comando abaixo e abra [localhost:8000](http://127.0.0.1:8000/).

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Essa versão busca o Three.js no jsDelivr e gera todos os móveis no navegador. Mantenha `index.html`, `studio.css` e `thumbs.js` juntos. Para abrir com um duplo clique e sem internet, [gere o arquivo único](#arquivo-offline-e-teste).

## Galeria

As 20 imagens desta página foram capturadas no 3D. Abra uma foto para ampliá-la. Em [Referências e medidas](REFERENCIAS.md) estão os pins, as fichas dos fabricantes e as adaptações para a planta.

O sofá Florence de três lugares fica de frente para a credenza de teca com toca-discos. A mesa Noguchi de 127 × 91,4 × 40 cm fica a 41,8 cm tanto do sofá quanto da credenza. A iluminação muda com a hora escolhida no alto da tela.

| Sala durante o dia | Sofá e cozinha | Entardecer |
| --- | --- | --- |
| [![Sala durante o dia](galeria/sala.jpg)](galeria/sala.jpg) | [![Sofá e cozinha](galeria/sofa.jpg)](galeria/sofa.jpg) | [![Entardecer](galeria/entardecer.jpg)](galeria/entardecer.jpg) |

A cozinha tem armários em L, cantinho de café e bancada de granilite. No jantar, um pendente de três refletores ilumina a mesa redonda de 107 cm e as quatro cadeiras Tulip.

| Jantar | Cozinha |
| --- | --- |
| [![Jantar](galeria/mesa.jpg)](galeria/mesa.jpg) | [![Cozinha](galeria/coz.jpg)](galeria/coz.jpg) |

No Quarto 1, use **T** para comparar a composição com toca-discos e a biblioteca de três módulos. No Quarto 2, os pôsteres de jazz e bossa nova marcam o canto de leitura ao lado do piano.

| Quarto 1 | Escrivaninha | Biblioteca modular |
| --- | --- | --- |
| [![Quarto 1](galeria/q1.jpg)](galeria/q1.jpg) | [![Escrivaninha](galeria/setup.jpg)](galeria/setup.jpg) | [![Biblioteca modular](galeria/biblioteca.jpg)](galeria/biblioteca.jpg) |

| Quarto 2 | Piano e leitura | Suíte |
| --- | --- | --- |
| [![Quarto 2](galeria/q2.jpg)](galeria/q2.jpg) | [![Piano e leitura](galeria/piano.jpg)](galeria/piano.jpg) | [![Suíte](galeria/suite.jpg)](galeria/suite.jpg) |

| Corredor | Banheiro social | Banho da suíte |
| --- | --- | --- |
| [![Corredor](galeria/corr.jpg)](galeria/corr.jpg) | [![Banheiro social](galeria/wc.jpg)](galeria/wc.jpg) | [![Banho da suíte](galeria/banho.jpg)](galeria/banho.jpg) |

O banco ripado da entrada é móvel. Na disposição inicial, sobram cerca de 4,31 m de profundidade à frente dele. Para estacionar um veículo mais longo, reposicione o banco pelo editor.

| Área de luz | Garagem e entrada | Quintal |
| --- | --- | --- |
| [![Área de luz](galeria/jardim.jpg)](galeria/jardim.jpg) | [![Garagem e entrada](galeria/gar.jpg)](galeria/gar.jpg) | [![Quintal](galeria/quintal.jpg)](galeria/quintal.jpg) |

| Churrasqueira | Lavanderia |
| --- | --- |
| [![Churrasqueira](galeria/gourmet.jpg)](galeria/gourmet.jpg) | [![Lavanderia](galeria/servico.jpg)](galeria/servico.jpg) |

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
| Alternar nogueira, azul-petróleo e tijolo claro na parede da TV | P |
| Alternar entre a credenza com gravura e a biblioteca do Quarto 1 | T |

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

**Salvar uma disposição.** O navegador salva as alterações localmente, em um espaço separado das versões original e Japandi. Para levar a disposição a outro computador ou trocar entre a versão do servidor e a offline, use **Ajustes → Exportar** e depois **Importar** no destino. Guarde o JSON antes de restaurar as posições originais.

**Conferir medidas.** A planta usa metros. O catálogo mostra largura × profundidade × altura em centímetros. O editor considera paredes, vãos, giro de portas, desníveis e outros móveis. Bancadas, louças e luminárias de teto são fixas. Os acessórios acompanham os móveis. Os espelhos têm reflexos ilustrados para manter o passeio leve. Os volumes de colisão simplificam curvas, folhagens e acessórios. Confira as medidas e a circulação no imóvel antes de comprar ou fabricar. Consulte as [fichas de referência e adaptações](REFERENCIAS.md).

## Arquivo offline e teste

Com Node.js e npm instalados, execute na raiz do repositório. O segundo comando gera `Casa-Mid-Century.html` com o motor, os modelos e a interface incorporados. Abra esse arquivo diretamente no navegador.

```sh
npm install --no-save --no-package-lock three@0.170.0 esbuild@0.25.11 playwright-core@1.56.1
node offline.mjs Casa-Mid-Century.html
```

Para validar a versão gerada, execute o teste com o Chrome instalado. Para usar o Edge, defina a variável de ambiente `BROWSER_CHANNEL` como `msedge`.

```sh
node test/editor.mjs Casa-Mid-Century.html
```

O teste verifica o carregamento sem rede, as duas composições do Quarto 1, as três paredes da TV, o catálogo, as medidas, a movimentação dos móveis, as colisões, o histórico e a persistência da disposição.
