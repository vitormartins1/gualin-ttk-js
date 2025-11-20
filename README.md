# Gualin TTK

Gualin TTK é um pequeno utilitário em JavaScript inspirado na linguagem fictícia usada em vídeos do TTK, onde uma palavra é "embaralhada" ao inverter a ordem das sílabas. O foco deste projeto é dividir as palavras corretamente em sílabas segundo regras do português brasileiro e, em seguida, aplicar a transformação.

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

## 📜 Licença

MIT – use e modifique como quiser!
