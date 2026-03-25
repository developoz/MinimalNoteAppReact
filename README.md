# Minimal-Not

React ve Vite ile geliştirdiğim, not ekleme/düzenleme/silme/detay görüntüleme işlemlerini yapan basit bir not uygulaması.

## Proje Amacı

Bu proje ile modern bir frontend uygulamasında CRUD akışını, routing yapısını ve API entegrasyonunu pratik etmek istedim.

## Bu Projede Neler Yaptım?

- React ile bileşen tabanlı bir yapı kurdum.
- `react-router-dom` ile sayfa yönlendirmelerini oluşturdum.
- Not listeleme, not detay, not ekleme ve not güncelleme sayfalarını geliştirdim.
- `axios` tabanlı servis katmanı ile API isteklerini yönettim.
- Form state yönetimini `useState`, veri çekme akışını `useEffect` ile kurdum.
- Güncelleme ve silme gibi işlemler sonrası kullanıcıyı uygun sayfaya yönlendirdim.
- Uygulamanın tasarımını, iş mantığını bozmadan daha modern ve responsive hale getirdim.

## Bu Projede Neler Öğrendim?

- React Hooks (`useState`, `useEffect`) ile state ve lifecycle yönetimi.
- Dinamik route parametreleri ile detay/güncelleme sayfaları oluşturma.
- Servis katmanı yaklaşımıyla API çağrılarını bileşenlerden ayırma.
- Asenkron işlemlerde (`async/await`) form submit ve navigate akışını doğru kurma.
- Hata ayıklama sürecinde parametre yönetimi ve request akışını kontrol etme.
- Mevcut projede mantığı bozmadan sadece UI katmanını iyileştirme pratiği.

## Kullanılan Teknolojiler

- React
- Vite
- React Router DOM
- Axios
- CSS

## Kurulum ve Çalıştırma

```bash
npm install
npm run dev
```

## Proje Yapısı (Özet)

- `src/pages`: Uygulama sayfaları (`HomePage`, `NoteForm`, `NoteDetails`)
- `src/assets/services`: API servisleri (`noteService.js`)
- `src/assets/api.js`: Axios yapılandırması

## Geliştirici Notu

Bu proje, frontend geliştirme sürecimde hem teknik becerilerimi hem de problem çözme yaklaşımımı gösteren bir çalışma olarak hazırlanmıştır.
