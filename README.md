# Gualin do TTK – Separador Silábico Invertido

A **Gualin do TTK** é um dialeto urbano originado no bairro do **Catete (RJ)**, também chamado de "língua do KTT" ou "língua do TTK". Segundo registros culturais e pesquisas linguísticas, esse dialeto surgiu durante a ditadura militar brasileira como uma forma de comunicação criptografada entre moradores dos bairros **Catete, Glória e Lapa** (o chamado "triângulo KGL"). A técnica principal consiste em inverter a ordem das sílabas das palavras, criando um código de fala de difícil compreensão para quem não conhecia a regra.

O nome **TTK** deriva diretamente da inversão da palavra **Catete** ("Catete" → "Teteca" → "TTK"), representando uma identidade local forte e simbólica.

Com o passar das décadas, a Gualin evoluiu além de sua origem de resistência e se tornou parte ativa da cultura urbana carioca, especialmente no **rap** e entre jovens da região central do Rio. Artistas como **Filipe Ret**, por exemplo, utilizaram a Gualin em músicas como *Gonê* e homenagearam o dialeto no projeto **Tributo ao TTK**, produzido pela Amazon Music.

Este repositório contém uma implementação em **JavaScript puro** que:

* Realiza a **separação silábica correta** seguindo regras do português brasileiro.
* Aplica a transformação da **Gualin do TTK**, invertendo as sílabas da palavra.
* Permite uso via **CLI no Node.js**, aceitando múltiplas palavras e modo debug.

---

## 🚀 Como funciona

1. A palavra é separada em sílabas com alta fidelidade às regras do PT-BR.
2. As sílabas são invertidas.
3. As sílabas invertidas são unidas, formando a palavra transformada.

Exemplo:

```
casa → ["ca", "sa"] → "saca"
```

---

## 📦 Uso

Execute diretamente com Node.js:

```bash
node gualin-ttk.js palavra
```

Para ver o processo de separação silábica:

```bash
node gualin-ttk.js --debug palavra
```

Exemplo:

```bash
node gualin-ttk.js --debug mesa
```

Saída:

```
[ 'me', 'sa' ]
same
```

---

## 🧠 Como a separação silábica foi implementada

A função segue regras do português brasileiro, incluindo:

* Dígrafos consonantais: **nh, lh, ch** (não se separam)
* Dígrafos vocálicos: **gu, qu** antes de e/i
* Encontros consonantais permitidos no onset: **br, cr, dr, fr, gr, pr, tr, vr, bl, cl, fl, gl, pl**
* Tratamento de consoantes entre vogais
* Coda aplicada corretamente quando a consoante está no final da palavra

Objetivo: **alta fidelidade fonológica**, não apenas heurística.

---

## 🔍 Alternativas exploradas

Durante o desenvolvimento, foram consideradas:

### ✔ Regras simples baseadas em regex

* Mais rápidas de escrever, porém imprecisas.
* Problemas em palavras com dígrafos ou encontros consonantais complexos.

### ✔ Bibliotecas prontas

* As existentes para PT-BR geralmente são incompletas ou inconsistentes.
* Muitas ignoram dígrafos ou misturam regras de português europeu.

### ✔ Algoritmo fonológico próprio (escolhido)

* Implementa onset, núcleo e coda.
* Regras ajustadas manualmente para PT-BR.
* Resultado mais fiel e estável.

---

## 📁 Estrutura do repositório

Atualmente o projeto contém apenas um arquivo:

```
├── gualin-ttk.js  # Código principal
└── README.md      # Documentação
```

---

📚 Referências

- politize.com.br — https://www.politize.com.br/gualin-do-ttk/

- agenciauva.net — https://agenciauva.net/2023/03/24/gualin-do-ttk-a-lingua-criada-dentro-do-rio-de-janeiro/

- portalrapmais.com — https://portalrapmais.com/2018/filipe-ret-lanca-videoclipe-para-gone-assista/

- polifoniaperiferica.com.br — https://www.polifoniaperiferica.com.br/2021/08/18/filipe-ret-lanca-tributo-ao-ttk/

---

## 📜 Licença

MIT – use e modifique como quiser!
