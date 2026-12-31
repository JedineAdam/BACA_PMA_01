// Zjednotí text na porovnávanie: bez diakritiky, malé písmená, bez medzier na krajoch.
// NFD rozloží napr. "š" na "s" + mäkčeň a replace potom samotné znamienka odstráni.
export function normalizuj(text) {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

// Vráti obce, ktorých názov obsahuje hľadaný text. Prázdny text vráti všetky.
export function filtrujObce(obce, text) {
  console.log('Filtrujem:', text);

  const hladane = normalizuj(text);
  return obce.filter((obec) => normalizuj(obec.nazov).includes(hladane));
}
