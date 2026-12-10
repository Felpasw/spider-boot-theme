# Spider Boot

Prévia interativa de um tema de dual boot inspirado na máscara do Homem-Aranha da trilogia de Sam Raimi.

- Metade preta para Linux (Pop!_OS).
- Metade vermelha para Windows.
- Seleção com clique, toque ou setas. Enter confirma a simulação.

## Executar

```sh
python3 -m http.server 3001 --bind 127.0.0.1
```

Abra http://localhost:3001. Esta etapa é um protótipo web. A adaptação para o formato de temas do GRUB e a validação em máquina virtual ainda serão feitas. A implementação web não garante que o GRUB consiga reproduzir a seleção de metades ou as transições.

A geração de imagem foi bloqueada pela ferramenta. A prévia usa uma imagem de referência encontrada no Meme Arsenal, espelhada via CSS para posicionar o traje preto à esquerda.

Fonte da imagem: https://www.meme-arsenal.com/en/create/template/12244914
Arquivo local: `assets/mask.jpg`. A licença de redistribuição da imagem não foi verificada. Revisar os direitos de uso antes de publicar o projeto. Projeto de fã, sem vínculo oficial com os titulares de Homem-Aranha.


A prévia agora usa `assets/mask-enhanced.png`, aprimorada pela ferramenta integrada de imagens a partir da referência original. Prompt: aumentar definição, recuperar detalhes do tecido e das teias e reduzir artefatos JPEG, preservando composição e cores. Alguns detalhes foram reconstruídos por IA.
