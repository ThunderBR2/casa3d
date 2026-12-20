# Casa Térrea 3D

Tour 3D em primeira pessoa da casa, feito em Three.js, para testar decoração, móveis, acabamentos e iluminação antes de executar.

## Como abrir

A página carrega o arquivo `moveis-glb.txt` (modelos do sofá, mesa e cadeiras), então precisa ser servida por HTTP — abrir o `index.html` direto do disco não carrega os móveis.

```bash
python3 -m http.server 8000
# depois abra http://localhost:8000
```

Também funciona em qualquer hospedagem estática (GitHub Pages, Vercel etc.).

## Arquivos

- `index.html` — a página inteira: cena, materiais, móveis, luzes e interface.
- `moveis-glb.txt` — modelos 3D dos móveis (GLB em base64).

## Controles

- **Computador:** WASD para andar, mouse para olhar.
- **Celular:** joystick à esquerda para andar, arrastar à direita para olhar.
- **Botões de ambiente:** Sala, Sofá, Jantar, Cozinha, Corredor, Quarto 1, Quarto 2, Suíte, Quintal, Garagem.
- **Modo construção (B):** vista de cima para arrastar os móveis.
- **Trena (M):** mede a distância entre dois pontos.
- **Foto (F):** salva a vista atual em 4:3.
- **Sala (P):** alterna entre ripado, papel de madeira e madeira na parede da TV.
- **Quarto 1 (T):** alterna entre a estante de livros e o rack Nori com quadro. O rack mede 270 × 39 × 58 cm (largura × profundidade × altura) e aparece por padrão em novos acessos.
