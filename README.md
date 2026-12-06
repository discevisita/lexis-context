# English Learning Platform

**Lexis + Context + Pathway** — aynı seviyede konumlanan, birbirini tamamlayan üç bağımsız İngilizce öğrenme modülü.

## Uygulamalar

- [Lexis — Kelime ve dil kalıpları](https://discevisita.github.io/lexis-context/lexis/)
- [Context — Okuma ve bağlam içinde öğrenme](https://discevisita.github.io/lexis-context/context/)
- [Pathway — Seviyeli ders programı ve ilerleme](https://discevisita.github.io/lexis-context/pathway/)

Her uygulama aynı klasör standardını kullanır: `<uygulama-adı>/index.html`. Kök dizindeki `index.html` yalnızca üç uygulamaya eşit erişim sağlayan platform giriş sayfasıdır; uygulamalardan hiçbiri ana uygulama değildir.

## Ortak altyapı

Üç modül de ortak `shared-language-data.js` veri kaynağını kullanır. Kelime, fiil, ifade, temel yapı ve Context kelime havuzu tek merkezden yönetilir; Pathway ve Context bu sözlükteki kayıtları yeniden kullanır. Yeni seviye etiketli cümle ve yapılar A1 → A2 → B1 → B2 sırasına göre gösterilir.

Öğrenme ilerlemesi `shared-learning-store.js` üzerinden tek bir `lexis-context-learning-db-v1` deposunda tutulur. Lexis, Context ve Pathway ilerlemeleri aynı veritabanı kapsayıcısında ayrı modül alanları olarak saklanır. Önceki sürümlerdeki yerel ilerleme kayıtları ilk açılışta otomatik taşınır. Bu statik GitHub Pages sürümünde kayıtlar tarayıcı/cihaz yerelindedir; hesap tabanlı bulut senkronizasyonu değildir.

## İçerik standardı

İçerik standardı; gerçek kullanım sıklığı, doğal İngilizce, doğru kalıp kullanımı ve Türkçe açıklamaların tutarlılığı üzerine kuruludur.
