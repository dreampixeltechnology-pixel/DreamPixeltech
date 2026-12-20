/**
 * Pure TypeScript bidirectional Mangal (Unicode Devanagari) <-> KrutiDev 010 converter.
 * Runs 100% in the browser — zero network uploads.
 * Handles common consonants, vowels, conjuncts (क्ष, त्र, ज्ञ, श्र), half-forms,
 * short-i matra reordering (ि), and reph (र्) repositioning.
 */

const UNI_TO_KD_PAIRS: ReadonlyArray<readonly [string, string]> = [
  // Multi-character conjuncts & special combinations first
  ['क्ष्', '{'],
  ['क्ष', '{k'],
  ['त्र्', '«'],
  ['त्र', '='],
  ['ज्ञ्', 'K~'],
  ['ज्ञ', 'K'],
  ['श्र्', 'J~'],
  ['श्र', 'J'],
  ['द्ध', ')'],
  ['द्व', '}'],
  ['क्त', 'Dr'],
  ['क्र', 'Ø'],
  ['प्र', 'iz'],
  ['द्र', 'nz'],
  ['ट्र', 'Vª'],
  ['ड्र', 'Mª'],
  ['श्र', 'J'],
  ['हृ', 'â'],
  ['रू', ':'],
  ['रु', '#'],
  ['ड़', 'M+'],
  ['ढ़', '<+'],
  ['फ़', 'Q+'],
  ['ज़', 't+'],
  ['ख़', '[k+'],
  ['ग़', 'x+'],
  ['क़', 'd+'],
  // Independent vowels
  ['ऑ', 'vkW'],
  ['आ', 'vk'],
  ['अ', 'v'],
  ['ई', 'bZ'],
  ['इ', 'b'],
  ['ऊ', 'Å'],
  ['उ', 'm'],
  ['ऐ', ',s'],
  ['ए', ','],
  ['औ', 'vkS'],
  ['ओ', 'vks'],
  ['ऋ', '_'],
  ['अं', 'va'],
  ['अः', 'v%'],
  // Half consonants (with halant)
  ['क्', 'D'],
  ['ख्', '['],
  ['ग्', 'X'],
  ['घ्', '?'],
  ['च्', 'P'],
  ['छ्', 'N~'],
  ['ज्', 'T'],
  ['झ्', '>~'],
  ['ट्', 'V~'],
  ['ठ्', 'B~'],
  ['ड्', 'M~'],
  ['ढ्', '<~'],
  ['ण्', '.'],
  ['त्', 'R'],
  ['थ्', 'F'],
  ['द्', 'n~'],
  ['ध्', '/'],
  ['न्', 'U'],
  ['प्', 'I'],
  ['फ्', '¶'],
  ['ब्', 'C'],
  ['भ्', 'H'],
  ['म्', 'E'],
  ['य्', ';~'],
  ['ल्', 'Y'],
  ['व्', 'O'],
  ['श्', "'"],
  ['ष्', '"'],
  ['स्', 'L'],
  ['ह्', 'g~'],
  // Full consonants
  ['क', 'd'],
  ['ख', '[k'],
  ['ग', 'x'],
  ['घ', '?k'],
  ['ङ', '³'],
  ['च', 'p'],
  ['छ', 'N'],
  ['ज', 't'],
  ['झ', '>'],
  ['ञ', '¥'],
  ['ट', 'V'],
  ['ठ', 'B'],
  ['ड', 'M'],
  ['ढ', '<'],
  ['ण', '.k'],
  ['त', 'r'],
  ['थ', 'Fk'],
  ['द', 'n'],
  ['ध', '/k'],
  ['न', 'u'],
  ['प', 'i'],
  ['फ', 'Q'],
  ['ब', 'c'],
  ['भ', 'Hk'],
  ['म', 'e'],
  ['य', ';'],
  ['र', 'j'],
  ['ल', 'y'],
  ['व', 'o'],
  ['श', "'k"],
  ['ष', '"k'],
  ['स', 'l'],
  ['ह', 'g'],
  // Dependent matras & signs
  ['ॉ', 'kW'],
  ['ॅ', 'W'],
  ['ा', 'k'],
  ['ि', 'f'],
  ['ी', 'h'],
  ['ु', 'q'],
  ['ू', 'w'],
  ['ृ', '`'],
  ['े', 's'],
  ['ै', 'S'],
  ['ो', 'ks'],
  ['ौ', 'kS'],
  ['ं', 'a'],
  ['ँ', '¡'],
  ['ः', '%'],
  ['्', '~'],
  ['।', 'A'],
  ['॥', 'AA'],
  ['़', '+'],
  // Digits
  ['०', '0'],
  ['१', '1'],
  ['२', '2'],
  ['३', '3'],
  ['४', '4'],
  ['५', '5'],
  ['६', '6'],
  ['७', '7'],
  ['८', '8'],
  ['९', '9'],
];

const KD_TO_UNI_PAIRS: ReadonlyArray<readonly [string, string]> = [
  // Multi-char sequences first (longest match wins)
  ['vkW', 'ऑ'],
  ['vkS', 'औ'],
  ['vks', 'ओ'],
  ['bZ', 'ई'],
  [',s', 'ऐ'],
  ['vk', 'आ'],
  ['{k', 'क्ष'],
  ['[k', 'ख'],
  ['?k', 'घ'],
  ['.k', 'ण'],
  ['Fk', 'थ'],
  ['/k', 'ध'],
  ['Hk', 'भ'],
  ["'k", 'श'],
  ['"k', 'ष'],
  ['kW', 'ॉ'],
  ['kS', 'ौ'],
  ['ks', 'ो'],
  ['M+', 'ड़'],
  ['<+', 'ढ़'],
  ['Q+', 'फ़'],
  ['t+', 'ज़'],
  ['d+', 'क़'],
  ['Dr', 'क्त'],
  ['Ø', 'क्र'],
  ['iz', 'प्र'],
  ['nz', 'द्र'],
  ['Vª', 'ट्र'],
  ['Mª', 'ड्र'],
  ['AA', '॥'],
  ['N~', 'छ्'],
  ['>~', 'झ्'],
  ['V~', 'ट्'],
  ['B~', 'ठ्'],
  ['M~', 'ड्'],
  ['<~', 'ढ्'],
  ['n~', 'द्'],
  [';~', 'य्'],
  ['g~', 'ह्'],
  ['K~', 'ज्ञ्'],
  ['J~', 'श्र्'],
  ['{', 'क्ष्'],
  ['«', 'त्र्'],
  ['=', 'त्र'],
  ['K', 'ज्ञ'],
  ['J', 'श्र'],
  [')', 'द्ध'],
  ['}', 'द्व'],
  ['â', 'हृ'],
  [':', 'रू'],
  ['#', 'रु'],
  ['v', 'अ'],
  ['b', 'इ'],
  ['Å', 'ऊ'],
  ['m', 'उ'],
  [',', 'ए'],
  ['_', 'ऋ'],
  // Half forms
  ['D', 'क्'],
  ['[', 'ख्'],
  ['X', 'ग्'],
  ['?', 'घ्'],
  ['P', 'च्'],
  ['T', 'ज्'],
  ['.', 'ण्'],
  ['R', 'त्'],
  ['F', 'थ्'],
  ['/', 'ध्'],
  ['U', 'न्'],
  ['I', 'प्'],
  ['¶', 'फ्'],
  ['C', 'ब्'],
  ['H', 'भ्'],
  ['E', 'म्'],
  ['Y', 'ल्'],
  ['O', 'व्'],
  ["'", 'श्'],
  ['"', 'ष्'],
  ['L', 'स्'],
  // Full consonants
  ['d', 'क'],
  ['x', 'ग'],
  ['³', 'ङ'],
  ['p', 'च'],
  ['N', 'छ'],
  ['t', 'ज'],
  ['>', 'झ'],
  ['¥', 'ञ'],
  ['V', 'ट'],
  ['B', 'ठ'],
  ['M', 'ड'],
  ['<', 'ढ'],
  ['r', 'त'],
  ['n', 'द'],
  ['u', 'न'],
  ['i', 'प'],
  ['Q', 'फ'],
  ['c', 'ब'],
  ['e', 'म'],
  [';', 'य'],
  ['j', 'र'],
  ['y', 'ल'],
  ['o', 'व'],
  ['l', 'स'],
  ['g', 'ह'],
  // Matras & signs
  ['k', 'ा'],
  ['f', 'ि'],
  ['h', 'ी'],
  ['q', 'ु'],
  ['w', 'ू'],
  ['`', 'ृ'],
  ['s', 'े'],
  ['S', 'ै'],
  ['a', 'ं'],
  ['¡', 'ँ'],
  ['%', 'ः'],
  ['~', '्'],
  ['+', '़'],
  ['A', '।'],
];

const DEVANAGARI_CONSONANT = '[\u0915-\u0939\u0958-\u095F]';
const SHORT_I_UNI_RE = new RegExp(`((?:${DEVANAGARI_CONSONANT}\u094D)*${DEVANAGARI_CONSONANT})\u093F`, 'g');
const REPH_UNI_RE = new RegExp(`\u0930\u094D((?:${DEVANAGARI_CONSONANT}\u094D)*${DEVANAGARI_CONSONANT}[\u093E-\u094C\u0902\u0903\u0901]*)`, 'g');

function replacePairs(input: string, pairs: ReadonlyArray<readonly [string, string]>): string {
  let out = input;
  for (const [src, dst] of pairs) {
    if (out.includes(src)) {
      out = out.split(src).join(dst);
    }
  }
  return out;
}

/**
 * Convert Mangal (Unicode Devanagari) text to KrutiDev 010 encoding.
 */
export function unicodeToKrutiDev(input: string): string {
  if (!input) return '';
  let text = input;

  // Move short-i matra (ि) BEFORE the consonant cluster in KrutiDev order
  text = text.replace(SHORT_I_UNI_RE, '\u093F$1');

  // Convert reph (र् + consonant cluster + matras) to trailing placeholder marker 'Z'
  text = text.replace(REPH_UNI_RE, '$1\uE000');

  text = replacePairs(text, UNI_TO_KD_PAIRS);

  // Replace reph marker with KrutiDev 'Z'
  text = text.replace(/\uE000/g, 'Z');

  return text;
}

/**
 * Convert KrutiDev 010 text back to Mangal (Unicode Devanagari).
 */
export function krutiDevToUnicode(input: string): string {
  if (!input) return '';
  let text = input;

  // Protect KrutiDev short-i 'f' before replacing pairs by keeping unique token
  text = text.replace(/f([D[X?PT.RF/UI¶CHEYO'"L~]*[\u0020-\u007E])/g, '\uE001$1');

  text = replacePairs(text, KD_TO_UNI_PAIRS);

  // Reposition short-i token AFTER its consonant cluster
  const shortIAfterCluster = new RegExp(
    `\uE001((?:${DEVANAGARI_CONSONANT}\u094D)*${DEVANAGARI_CONSONANT})`,
    'g'
  );
  text = text.replace(shortIAfterCluster, '$1\u093F');
  text = text.replace(/\uE001/g, 'ि');

  // Reposition KrutiDev reph 'Z' before the preceding consonant cluster + matras
  const rephBack = new RegExp(
    `((?:${DEVANAGARI_CONSONANT}\u094D)*${DEVANAGARI_CONSONANT}[\u093E-\u094C\u0902\u0903\u0901]*)Z`,
    'g'
  );
  text = text.replace(rephBack, '\u0930\u094D$1');

  return text;
}

export const HINDI_SAMPLES = {
  unicode: 'नमस्ते भारत! ड्रीम पिक्सेल टेक्नोलॉजी में आपका स्वागत है। यह टूल हिंदी टाइपिंग को आसान बनाता है।',
  krutidev: 'ueLrs Hkkjr! Mªhe fiDlsy VsDuksykWth esa vkidk Lokxr gSA',
};
