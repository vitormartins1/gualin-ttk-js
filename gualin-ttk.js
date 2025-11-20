// Separação silábica correta segundo regras do português brasileiro
// Este algoritmo implementa regras de divisão incluindo:
// - Dígrafos: nh, lh, ch
// - Encontros consonantais permitidos no ataque: br, cr, dr, fr, gr, pr, tr, vr, bl, cl, fl, gl, pl
// - Dígrafos que não devem ser separados: gu, qu (antes de e/i)
// - Consoantes finais: -s, -r, -l, -m, -n
// - Nasalização com m/n

function separarSilabas(palavra) {
  const s = palavra.toLowerCase();
  const vogal = /[aeiouáéíóúâêôãõü]/;
  const digrafos = ["nh", "lh", "ch"]; // não se separam
  const onsetPermitido = [
    "br", "cr", "dr", "fr", "gr", "pr", "tr", "vr",
    "bl", "cl", "fl", "gl", "pl"
  ];

  const silabas = [];
  let i = 0;

  while (i < s.length) {
    let onset = "";
    let nucleo = "";
    let coda = "";

    // 1) ONSET — pega consoantes iniciais, respeitando dígrafos e encontros permitidos
    if (!vogal.test(s[i])) {
      // tenta pegar dígrafo consonantal (nh, lh, ch)
      if (i + 1 < s.length && digrafos.includes(s.slice(i, i + 2))) {
        onset = s.slice(i, i + 2);
        i += 2;
      } else if (i + 1 < s.length && onsetPermitido.includes(s.slice(i, i + 2))) {
        onset = s.slice(i, i + 2);
        i += 2;
      } else {
        onset = s[i];
        i++;
      }
    }

    // 2) NÚCLEO — precisa ter ao menos 1 vogal
    if (i < s.length && vogal.test(s[i])) {
      nucleo = s[i];
      i++;
    } else {
      silabas.push(onset);
      break;
    }

    // Trata dígrafos vocálicos gu, qu quando seguidos de e/i
    if ((onset.endsWith("g") || onset.endsWith("q")) && (s[i] === "u")) {
      if (i + 1 < s.length && (s[i + 1] === "e" || s[i + 1] === "i")) {
        nucleo += s[i];
        i++;
      }
    }

    // 3) CODA + decisão se consoante vai para próxima sílaba ou fica nessa
    let cons = "";
    while (i < s.length && !vogal.test(s[i])) {
      cons += s[i];
      i++;
    }

    if (cons.length > 0) {
      // regras para dividir consoantes entre núcleos
      if (cons.length === 1) {
        // 1 consoante: normalmente vai para o ONSET da próxima sílaba
        // exceções: nasal final m/n permanece
        if (["m", "n", "s", "r", "l"].includes(cons)) {
          coda = cons;
          cons = "";
        } else {
          cons = cons; // vai para próxima sílaba
        }
      } else {
        // 2+ consoantes
        // se o início forma um onset válido, divide
        if (onsetPermitido.includes(cons.slice(0, 2))) {
          coda = "";
        } else if (digrafos.includes(cons.slice(0, 2))) {
          coda = "";
        } else {
          // Coda fica com a primeira consoante
          coda = cons[0];
          cons = cons.slice(1);
        }
      }
    }

    silabas.push(onset + nucleo + coda);

    // devolve parte que ficou para a próxima sílaba
    if (cons.length > 0) {
      i -= cons.length;
    }
  }

  return silabas;
}

function gualinTtk(palavra) {
  const sil = separarSilabas(palavra);
  return sil.reverse().join("");
}

// Execução via Node
if (require.main === module) {
  // aceita flag --debug em qualquer posição
  const argv = process.argv.slice(2);
  const debugIndex = argv.indexOf("--debug");
  const debug = debugIndex !== -1;
  if (debug) argv.splice(debugIndex, 1);

  if (argv.length === 0) {
    console.log("Uso: node gualin-ttk.js [--debug] palavra1 palavra2 ...");
    process.exit(0);
  }

  argv.forEach(p => {
    const sil = separarSilabas(p);
    if (debug) console.log(sil);
    console.log(gualinTtk(p));
  });
}