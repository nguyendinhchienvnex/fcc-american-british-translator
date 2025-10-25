const americanOnly = require("./american-only");
const britishOnly = require("./british-only");
const americanToBritishSpelling = require("./american-to-british-spelling");
const americanToBritishTitles = require("./american-to-british-titles");

// Map ngược cho chiều British -> American
const britishToAmericanSpelling = Object.fromEntries(
  Object.entries(americanToBritishSpelling).map(([a, b]) => [b, a])
);
const britishToAmericanTitles = Object.fromEntries(
  Object.entries(americanToBritishTitles).map(([a, b]) => [b, a])
);

const highlight = (text) => `<span class="highlight">${text}</span>`;

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

class Translator {
  translate(text, locale) {
    if (text === undefined || text === null) return { text, translation: "Error" };

    let translation = text;
    let changed = false;

    // Chọn bộ từ điển
    const dict =
      locale === "american-to-british"
        ? [americanToBritishSpelling, americanOnly, americanToBritishTitles]
        : locale === "british-to-american"
        ? [britishToAmericanSpelling, britishOnly, britishToAmericanTitles]
        : null;

    if (!dict) return { error: "Invalid value for locale field" };

    // ===============================
    // 1) Titles (Mr., Dr., Prof., Mrs, …)
    // - ATB: bỏ dấu chấm (Mr. -> Mr)
    // - BTA: thêm dấu chấm (Mr -> Mr.)
    // - Dùng boundary để không match "Mr" trong "Mrs"
    // ===============================
    const titlesMap =
      locale === "american-to-british" ? americanToBritishTitles : britishToAmericanTitles;

    for (const [from, to] of Object.entries(titlesMap)) {
      // base: bỏ mọi dấu chấm trong key (vd "mr." -> "mr")
      const base = from.replace(/\./g, "");
      // Bắt "mr" hoặc "mr." khi sau đó là khoảng trắng hoặc kết thúc chuỗi
      const re = new RegExp(`\\b${escapeRegExp(base)}\\.?(?=\\s|$)`, "gi");

      translation = translation.replace(re, () => {
        changed = true;
        const desired =
          locale === "american-to-british"
            ? to // không dấu chấm
            : (to.endsWith(".") ? to : to + "."); // thêm dấu chấm
        // Titles cần chữ đầu viết hoa (Mr, Dr, Mrs, Prof)
        const finalResult = desired.charAt(0).toUpperCase() + desired.slice(1);
        return highlight(finalResult);
      });
    }

    // ===============================
    // 2) Time format (12:15 <-> 12.15)
    // ===============================
    const timeRegex =
      locale === "american-to-british"
        ? /(\d{1,2}):(\d{2})/g
        : /(\d{1,2})\.(\d{2})/g;

    translation = translation.replace(timeRegex, (match, h, m) => {
      changed = true;
      return highlight(`${h}${locale === "american-to-british" ? "." : ":"}${m}`);
    });

    // ===============================
    // 3) Words & phrases (spelling + only maps)
    // - Không ép viết hoa chữ đầu (để test khớp chữ thường)
    // - Duyệt key dài trước để tránh đè lên nhau
    // ===============================
    const all = { ...dict[0], ...dict[1] };
    const keys = Object.keys(all).sort((a, b) => b.length - a.length);

    for (const from of keys) {
      const to = all[from];
      const re = new RegExp(`\\b${escapeRegExp(from)}\\b`, "gi");
      translation = translation.replace(re, () => {
        changed = true;
        return highlight(to); // giữ nguyên chữ thường như trong từ điển
      });
    }

    // ===============================
    // 4) Không có gì để dịch
    // ===============================
    if (!changed) return { text, translation: "Everything looks good to me!" };

    return { text, translation };
  }
}

module.exports = Translator;
