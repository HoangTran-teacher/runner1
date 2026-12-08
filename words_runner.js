/* words.js - game "Đua xe vượt địa hình" – Ngữ âm: Qq /kw/, Xx /ks/, Jj /dʒ/, Vv /v/.
   groups: l = chữ cái, s = âm. words: w = từ, e = emoji, vi = nghĩa, k = nhóm âm. */
const DATA = {
  title: 'Đua xe vượt địa hình – Qq Xx Jj Vv',
  groups: { Q: { l: 'Qq', s: '/kw/' }, X: { l: 'Xx', s: '/ks/' }, J: { l: 'Jj', s: '/dʒ/' }, V: { l: 'Vv', s: '/v/' } },
  words: [
    { w: 'question', e: '❓', vi: 'câu hỏi', k: 'Q' }, { w: 'square', e: '🟦', vi: 'hình vuông', k: 'Q' }, { w: 'quiz', e: '📝', vi: 'câu đố', k: 'Q' },
    { w: 'queen', e: '👸', vi: 'nữ hoàng', k: 'Q' }, { w: 'quilt', e: '🛏️', vi: 'chăn bông', k: 'Q' },
    { w: 'box', e: '📦', vi: 'cái hộp', k: 'X' }, { w: 'fox', e: '🦊', vi: 'con cáo', k: 'X' }, { w: 'ox', e: '🐂', vi: 'con bò đực', k: 'X' },
    { w: 'wax', e: '🕯️', vi: 'sáp', k: 'X' }, { w: 'six', e: '6️⃣', vi: 'số sáu', k: 'X' },
    { w: 'juice', e: '🧃', vi: 'nước ép', k: 'J' }, { w: 'jelly', e: '🍮', vi: 'thạch', k: 'J' }, { w: 'jam', e: '🍓', vi: 'mứt', k: 'J' },
    { w: 'jet', e: '✈️', vi: 'máy bay phản lực', k: 'J' }, { w: 'jumper', e: '🧥', vi: 'áo len', k: 'J' },
    { w: 'village', e: '🏘️', vi: 'ngôi làng', k: 'V' }, { w: 'van', e: '🚐', vi: 'xe tải nhỏ', k: 'V' }, { w: 'volleyball', e: '🏐', vi: 'bóng chuyền', k: 'V' },
    { w: 'violin', e: '🎻', vi: 'đàn vi-ô-lông', k: 'V' }, { w: 'vest', e: '🦺', vi: 'áo gi-lê', k: 'V' }
  ]
};
