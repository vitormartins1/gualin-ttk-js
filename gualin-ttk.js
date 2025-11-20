function gualinTtk(palavra) {
  // heurística simples de separação silábica para português (inclui vogais acentuadas)
  const vogais = /[aeiouáéíóúâêôãõüy]/i;
  const s = String(palavra || "");
  const n = s.length;
  const lower = s.toLowerCase();

  const silabas = [];
  let i = 0;

  while (i < n) {
    // encontra a próxima vogal (núcleo da sílaba)
    let j = i;
    while (j < n && !vogais.test(lower[j])) j++;
    if (j >= n) {
      // não achou vogal: pega o resto como última sílaba
      silabas.push(s.slice(i));
      break;
    }

    // núcleo vai de j (vogal) até, possivelmente, carácteres seguintes
    // procura a próxima vogal para analisar consoantes entre núcleos
    let k = j + 1;
    while (k < n && !vogais.test(lower[k])) k++;

    const consonantesEntre = lower.slice(j + 1, k);

    let fimS = j + 1; // posição exclusiva do fim da sílaba

    if (k >= n) {
      // última vogal: pega até o fim (inclui consoantes finais)
      fimS = n;
    } else if (consonantesEntre.length === 0) {
      // vogal isolada -> sílaba termina na vogal
      fimS = j + 1;
    } else if (consonantesEntre.length === 1) {
      // uma consoante entre vogais: regra heurística
      const c = consonantesEntre[0];
      // se for nasal simples (m ou n) colocamos no coda da sílaba anterior
      if (c === 'm' || c === 'n') {
        fimS = j + 2; // inclui a consoante
      } else {
        // caso comum: consoante vira onset da próxima sílaba
        fimS = j + 1;
      }
    } else {
      // duas ou mais consoantes -> tentamos dividir dando a primeira consoante ao coda
      // (heurística que resolve casos como "computador" -> com-pu-ta-dor)
      fimS = j + 2;
    }

    silabas.push(s.slice(i, fimS));
    i = fimS;
  }

  // inverte a ordem das sílabas e junta sem separador
  return silabas.reverse().join('');
}

// Execução via Node
if (require.main === module) {
  const input = process.argv.slice(2);
  if (input.length === 0) {
    console.log("Uso: node gualin-ttk.js palavra1 palavra2 ...");
    process.exit(0);
  }
  input.forEach(p => console.log(gualinTtk(p)));
}
