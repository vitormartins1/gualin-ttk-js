// Separação silábica correta segundo regras do português brasileiro
// Regras implementadas:
// - Dígrafos: nh, lh, ch
// - Encontros consonantais permitidos no ataque (onset): br, cr, dr, fr, gr, pr, tr, vr, bl, cl, fl, gl, pl
// - Dígrafos vocálicos: gu, qu (tratados antes de e/i)
// - Não separar dígrafos
// - Quando as consoantes restantes chegam ao fim da palavra, são todas coda
// - Objetivo: alta fidelidade para PT-BR

function separarSilabas(palavra) {
  const s = palavra.toLowerCase();
  const vogal = /[aeiouáéíóúâêôãõü]/;
  const digrafos = ["nh", "lh", "ch", "gu", "qu"]; // não se separam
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

    // 1) ONSET
    if (i < s.length && !vogal.test(s[i])) {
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

    // 2) NÚCLEO
    if (i < s.length && vogal.test(s[i])) {
      nucleo = s[i];
      i++;
    } else {
      if (onset) silabas.push(onset);
      break;
    }

    // Dígrafo vocálico gu/qu + e/i
    if (i < s.length && (onset.endsWith("g") || onset.endsWith("q")) && s[i] === 'u') {
      if (i + 1 < s.length && (s[i + 1] === 'e' || s[i + 1] === 'i')) {
        nucleo += s[i];
        i++;
      }
    }

    // 3) Consoantes entre vogais
    let cons = "";
    while (i < s.length && !vogal.test(s[i])) {
      cons += s[i];
      i++;
    }

    if (i >= s.length && cons.length > 0) {
      coda = cons;
      cons = "";
    } else if (cons.length > 0) {
      if (cons.length === 1) {
        // vira onset da próxima sílaba
      } else if (cons.length > 1) {
        if (onsetPermitido.includes(cons.slice(0, 2)) || digrafos.includes(cons.slice(0, 2))) {
          coda = "";
        } else {
          coda = cons[0];
          cons = cons.slice(1);
        }
      }
    }

    silabas.push(onset + nucleo + coda);

    // devolve cons para próxima sílaba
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
