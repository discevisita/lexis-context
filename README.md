# English Learning Platform

**Lexis + Context + Pathway** — İngilizceyi kelime bilgisi, dil kalıpları, okuma ve gerçek bağlam içinde birlikte geliştiren bütünleşik öğrenme platformu.

- [Lexis — Kelime ve dil kalıpları](https://discevisita.github.io/lexis-context/)
- [Context — Okuma ve bağlam içinde öğrenme](https://discevisita.github.io/lexis-context/gunluk-pratik/)
- [Pathway — Seviyeli ders programı ve ilerleme](https://discevisita.github.io/lexis-context/pathway/)

Üç modül de ortak `shared-language-data.js` veri kaynağını kullanır. Kelime, fiil, ifade, temel yapı ve Context kelime havuzu tek merkezden yönetilir; Pathway ve Context bu sözlükteki kayıtları yeniden kullanır. Yeni seviye etiketli cümle ve yapılar A1 → A2 → B1 → B2 sırasına göre gösterilir.

Öğrenme ilerlemesi de `shared-learning-store.js` üzerinden tek bir `lexis-context-learning-db-v1` deposunda tutulur. Lexis, Context ve Pathway ilerlemeleri aynı veritabanı kapsayıcısında ayrı modül alanları olarak saklanır. Önceki sürümlerdeki yerel ilerleme kayıtları ilk açılışta otomatik taşınır. Bu statik GitHub Pages sürümünde kayıtlar tarayıcı/cihaz yerelindedir; hesap tabanlı bulut senkronizasyonu değildir.

İçerik standardı; gerçek kullanım sıklığı, doğal İngilizce, doğru kalıp kullanımı ve Türkçe açıklamaların tutarlılığı üzerine kuruludur.

## PATHWAY

PATHWAY is the structured course area of the platform. It starts at A1+ and progresses through A2, A2+ and B1. The course design tracks CEFR-oriented learning outcomes and develops grammar, vocabulary, reading, listening, speaking and writing. Lesson progress is currently stored locally in the learner's browser.
