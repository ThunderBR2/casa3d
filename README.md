# Casa 3D

Explore a casa em primeira pessoa ou use **Decorar** para experimentar a disposição dos móveis. O projeto usa Three.js e WebGL 2. As dimensões da planta estão em metros.

## Abrir

Se você já tem o arquivo **Casa-3D.html**, abra-o no Chrome ou Edge. Essa versão inclui o motor 3D e os modelos e funciona sem internet.

Para rodar a versão do repositório, sirva esta pasta por HTTP. Por exemplo, com Python instalado, execute `python -m http.server 8000 --bind 127.0.0.1` e abra [a casa no navegador](http://127.0.0.1:8000). Para hospedar em um site estático, mantenha `index.html`, `studio.css` e `moveis-glb.txt` juntos. Essa versão carrega o Three.js pelo jsDelivr.

## Decorar

1. Pressione **B** ou clique em **Decorar**. O menu superior esquerdo muda o ambiente, e a lista **Móveis** permite buscar pelo nome ou cômodo.
2. Arraste uma peça ou selecione **Mover** (**X**), escolha o ambiente e clique no destino. A marca verde indica uma posição disponível. A vermelha indica conflito. **Esc** cancela.
3. Use **R** para girar 90°, **G** para alternar o encaixe entre 5 cm, 25 cm e livre. **Alt** solta o encaixe durante o arrasto. Use as setas para ajustes e **Alt + seta** para passos de 1 cm.
4. Arraste o chão para deslocar a vista. Use a roda para aproximar e **Q** ou **E** para girar a câmera. A barra lateral alterna a inclinação e enquadra a planta inteira.
5. **Ctrl + Z** desfaz e **Ctrl + Y** refaz. O histórico guarda até 60 alterações durante a sessão. Volte com **B**.

Há 40 peças ativas na configuração inicial e 42 na configuração alternativa do Quarto 1. As quatro cadeiras de jantar são independentes. Objetos de superfície, almofadas e luminárias de mesa acompanham o móvel. Armários embutidos, bancadas, louças, portas e acabamentos fazem parte da arquitetura. A checagem de posição usa retângulos aproximados, admite tapetes sob outras peças e permite aproximar as cadeiras da mesa de jantar. Confira folgas e circulação em primeira pessoa.

## Explorar

| Ação | Controle |
| --- | --- |
| Andar ou correr | WASD ou setas, Shift para correr |
| Olhar e liberar o mouse | Clique na cena e mova o mouse, Esc para liberar |
| Sentar ou levantar | V |
| Medir | M para ativar, mire e clique em dois pontos |
| Salvar foto em JPEG | F, 2400 × 1800 |
| Alternar parede da sala | P |
| Alternar decoração do Quarto 1 | T |

No celular, arraste à esquerda para andar e à direita para olhar.

## Luz e desempenho

Escolha dia, entardecer ou noite na barra superior. Ajuste a exposição em **Ajustes**. A luz é uma aproximação visual artística. As sombras direcionais dos móveis são reutilizadas entre alterações de posição.

- **Automática** adapta a resolução ao tempo dos quadros e limita a quantidade de pixels renderizados. É a configuração inicial.
- **Leve** limita a resolução a cerca de 1 milhão de pixels e dispensa o passe extra de oclusão de ambiente.
- **Alta** permite maior resolução. Nos modos Automática e Alta, a oclusão de ambiente é aplicada quando a câmera para ou ao salvar uma foto.

## Salvamento

As posições são salvas no navegador, com a mesma chave da versão anterior. Em **Ajustes**, use **Exportar** e **Importar** para transportar as posições em JSON. A versão offline, o site e outros navegadores podem usar armazenamentos diferentes. A luz, os acabamentos e a sensibilidade ficam nas preferências locais. O arquivo JSON contém apenas as posições e rotações.

## Gerar uma cópia offline

Com Node.js e npm instalados, na pasta do repositório, execute os comandos abaixo. O script inclui a licença do Three.js e gera um HTML que pode ser transportado sozinho.

```sh
npm install --no-save --no-package-lock three@0.170.0 esbuild@0.25.11
node offline.mjs
```
