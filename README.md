# WTP Final Proje — Proje Raporu

## 1. Proje Amacı

Bu projenin temel amacı, Node.js ve Express kullanarak statik/dinamik içerikli bir web arayüzü sağlamak, kullanıcıların basit CRUD (Create, Read, Update, Delete) işlemlerini tarayıcı üzerinde gerçekleştirebildiği ve kurumsal görünümlü bir ön yüz sunmaktır. Proje eğitimsel amaçlıdır ve küçük ölçekli uygulama senaryoları için örnek teşkil eder.

## 2. Kullanılan Teknolojiler

- **Node.js**: Sunucu tarafında JavaScript çalıştırma ortamı. Sunucu `app.js` ile başlatılır.
- **Express**: Routing ve statik dosya servisi için kullanılan hafif web çatısı. `package.json` içinde bağımlılık olarak belirtilmiştir.
- **Bootstrap 5**: Responsive tasarım ve layout için CDN üzerinden kullanılmıştır.
- **Vanilla JavaScript**: İstemci tarafı etkileşimler (CRUD işlemleri) için saf JavaScript uygulanmıştır.
- **HTML5 / CSS3**: Sayfa yapıları ve özel stil tanımları `style.css` içinde yer almaktadır.

## 3. Proje Yapısı

Proje kök dizinindeki önemli dosyalar:

- `app.js` — Express uygulaması (routing ve static middleware).
- `package.json` — Proje meta bilgileri ve bağımlılıklar.
- `index.html` — Ana sayfa; tarayıcı tarafı CRUD arayüzü.
- `services.html` — Hizmetler sayfası.
- `about.html` — Hakkımızda sayfası.
- `contact.html` — İletişim sayfası (form UI).
- `login.html` — Giriş sayfası (UI).
- `style.css` — Ortak stil, tema ve animasyonlar.

Not: `node_modules/` ve `package-lock.json` proje kökünde bulunur.

## 4. Routing Mantığı ve Sunucu Davranışı

Sunucu `app.js` dosyasında aşağıdaki şekilde yönlendirme yapar:

- `GET /` → `index.html`
- `GET /hizmetler` → `services.html`
- `GET /hakkimizda` → `about.html`
- `GET /iletisim` → `contact.html`
- `GET /giris` → `login.html`

Ek olarak `app.use(express.static(__dirname))` ile proje kökü statik dosyaların sunulduğu dizin olarak ayarlanmıştır. Bu yaklaşım dosya temelli, basit bir dağıtım sağlar; dinamik içerik veya şablon motoru kullanılmamıştır.

## 5. Front-end Davranışı ve CRUD Mantığı

`index.html` içinde tanımlı istemci tarafı (client-side) JavaScript: 

- Kullanıcı `input#itemInput` alanına metin girerek `Ekle` butonuna basar veya Enter tuşuna basar.
- `addItem()` fonksiyonu DOM'a yeni bir `li.list-group-item` ekler; öğe içinde metin, `✏️ Düzenle` ve `🗑️ Sil` butonları yer alır.
- `editItem()` fonksiyonu prompt aracılığıyla yeni metni alır ve DOM içeriğini günceller.
- `deleteItem()` öğeyi DOM'dan kaldırır; `checkEmptyList()` boş liste kontrolü yapar.

Not: Bu veriler yalnızca istemci tarafında tutulur (sayfa yenilendiğinde kaybolur). Kalıcı veri saklama için sunucu tarafı API ve veritabanı entegrasyonu gereklidir.

## 6. Yapılan Tasarım ve Teknik Değişiklikler

Projede gerçekleştirilen başlıca değişiklikler:

- Tüm sayfa metinlerinin Türkçeleştirilmesi ve `lang="tr"` özniteliklerinin düzeltilmesi. Bu, tutarlı bir kullanıcı deneyimi sağlar.
- `style.css` dosyasının kapsamlı şekilde güncellenmesi: gradient arkaplan, gelişmiş navbar stilleri, kart gölgelendirme, buton gradientleri, giriş kontrolleri için odak efekti, liste öğeleri için hover ve vurgular. Ayrıca responsive medya sorguları korunmuştur.
- `index.html` içindeki CRUD scriptinin sadeleştirilmesi: çakışan script blokları kaldırıldı; buton etiketleri ve prompt mesajları Türkçeleştirildi.
- Kullanıcı deneyimi (UX) iyileştirmeleri: input sonrası otomatik odak, boş giriş kontrolü, animasyonlu giriş/çıkış efektleri.

## 7. Bilinen Kısıtlar ve Güvenlik Notları

- **Veri kalıcılığı yok**: CRUD verileri yalnızca DOM üzerinde tutulur; kalıcı saklama yok.
- **Sunucu tarafı doğrulama yok**: Mevcut yapı istemci tarafı doğrulama ile sınırlıdır; sunucu tarafı sanitizasyon ve doğrulama eklenmelidir.
- **Kimlik doğrulama yok**: `login.html` sadece arayüz sunar; gerçek oturum yönetimi uygulanmamıştır.
- **Güvenlik orta katmanları**: Üretim amaçlı kullanım için `helmet`, HTTPS yapılandırması ve CORS politikaları eklenmelidir.

## 8. Çalıştırma Adımları (Windows / PowerShell)

1. Proje dizinine gidin:
```powershell
cd "C:\Users\boxhu\OneDrive\Desktop\wtp_final_proje"
```
2. Bağımlılıkları yükleyin:
```powershell
npm install
```
3. Sunucuyu başlatın:
```powershell
npm start
```
   veya
```powershell
node app.js
```
4. Tarayıcıda açın: `http://localhost:3000`

## 9. GitHub'a Yükleme Talimatları

Projenizi GitHub'a yüklemek için aşağıdaki adımları izleyin:

### 1. GitHub Hesabı Oluşturun
- Eğer hesabınız yoksa [github.com](https://github.com) adresinde hesap açın.

### 2. Yeni Repository Oluşturun
- GitHub'da sağ üst köşedeki **`+`** işaretine tıklayın.
- **`New repository`** seçeneğini seçin.
- Repository adını belirleyin (ör: `wtp-final-project`)
- Açıklama ekleyin (opsiyonel)
- **`Create repository`** butonuna tıklayın.

### 3. Yerel Repository'i GitHub'a Bağlayın

GitHub tarafından size sağlanacak komutları kullanın (veya aşağıdaki örneği uyarlayın):

```powershell
cd "C:\Users\boxhu\OneDrive\Desktop\wtp_final_proje"

# GitHub'daki repository'ye uzak bağlantı ekleyin
git remote add origin https://github.com/<USERNAME>/<REPOSITORY-ADI>.git

# Branch adını main olarak değiştirin
git branch -M main

# Kodları GitHub'a gönderin
git push -u origin main
```

**Not:** `<USERNAME>` ve `<REPOSITORY-ADI>` değerlerini kendi GitHub bilgilerinizle değiştirin.

### 4. Sonraki Güncellemeler
Projenize değişiklik yaptıktan sonra:

```powershell
git add .
git commit -m "Açıklayıcı mesaj yazın"
git push origin main
```

## 10. Git Komutları Hızlı Referans

```powershell
# Mevcut durumu kontrol et
git status

# Değişiklikleri stage et
git add .

# Commit oluştur
git commit -m "Mesaj"

# GitHub'a gönder
git push origin main

# GitHub'dan çek
git pull origin main

# Commit geçmişini görüntüle
git log --oneline
```

## 11. Geliştirme Önerileri ve Yol Haritası

1. **Kalıcı Veri**: Basit bir veritabanı entegrasyonu (MongoDB / SQLite / PostgreSQL) ve REST API uç noktaları ekleyin.
2. **Kimlik Doğrulama**: Express oturumları, JWT veya OAuth tabanlı kimlik doğrulama mekanizmaları uygulayın.
3. **Doğrulama ve Güvenlik**: `express-validator`, `helmet`, XSS sanitizasyonu ve HTTPS desteği eklenmeli.
4. **Uluslararasılaştırma (i18n)**: Çoklu dil desteği için i18n altyapısı kurun.
5. **Test ve CI**: Birim testleri (Jest / Mocha) ve otomatik CI işler (GitHub Actions) ekleyin.

## 12. Sonuç

Bu proje, eğitimsel ve prototip amaçlı bir web uygulaması için sağlam bir temel sunmaktadır. UI/UX iyileştirmeleri sayesinde görsel olarak modern bir görünüm kazandırılmıştır; ancak üretim seviyesine taşımak için veri kalıcılığı, güvenlik ve test altyapıları gibi ek geliştirmeler gereklidir.

---

Hazırlayan: Proje tasarım ve düzenlemeleri asistan tarafından uygulanmıştır.
