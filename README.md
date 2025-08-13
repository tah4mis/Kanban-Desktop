# ⚡ Flowline - Professional Task Management

🎯 **Professional Task Management & Workflow Optimization** için Electron tabanlı masaüstü uygulaması

## 📋 Proje Hakkında

Flowline, modern iş akışı yönetimi için tasarlanmış profesyonel bir Kanban board uygulamasıdır. Görevleri organize etmek, takip etmek ve iş akışını optimize etmek için kullanıcı dostu bir arayüz sunar. Electron framework kullanılarak geliştirilmiş olup, Windows, macOS ve Linux platformlarında çalışır.

## ✨ Özellikler

### 🎯 **Temel Özellikler**
- 📝 **Kanban Board**: Yapılacaklar, Devam Edenler, Tamamlananlar kolonları
- ➕ **Hızlı Görev Ekleme**: Her kolonda anında görev ekleme
- 🎨 **Sürükle & Bırak**: Görevleri kolonlar arasında kolayca taşıma
- 📊 **Gerçek Zamanlı İstatistikler**: Görev sayıları ve tamamlanma oranları
- 💾 **Yerel Depolama**: Veriler bilgisayarınızda güvenli şekilde saklanır

### 🔧 **Gelişmiş Özellikler**
- 📤 **Dışa Aktarma**: Verilerinizi yedekleme ve paylaşma
- 📥 **İçe Aktarma**: Önceden kaydedilmiş verileri geri yükleme
- 🗑️ **Veri Temizleme**: Tüm verileri sıfırlama seçeneği
- ⌨️ **Klavye Kısayolları**: Hızlı erişim için kısayol tuşları
- 🎨 **Modern UI/UX**: Kullanıcı dostu ve estetik tasarım

### 🚀 **Teknik Özellikler**
- 🖥️ **Cross-Platform**: Windows, macOS ve Linux desteği
- ⚡ **Hızlı Performans**: Electron tabanlı native uygulama
- 🔒 **Güvenlik**: Content Security Policy ve güvenli web preferences
- 📱 **Responsive Design**: Farklı ekran boyutlarına uyum

## 🚀 Kurulum

### Gereksinimler

- **Node.js**: v14.0.0 veya üzeri
- **npm**: v6.0.0 veya üzeri
- **Git**: Projeyi klonlamak için

### Kurulum Adımları

1. **Projeyi klonlayın:**
```bash
git clone <repository-url>
cd kanban-desktop
```

2. **Bağımlılıkları yükleyin:**
```bash
npm install
```

3. **Uygulamayı başlatın:**
```bash
npm start
```

## 📱 Kullanım

### 🎯 **Görev Yönetimi**

#### Görev Ekleme
1. İstediğiniz kolonda (Yapılacaklar, Devam Edenler, Tamamlananlar) metin kutusuna tıklayın
2. Görev açıklamasını yazın
3. **+** butonuna tıklayın veya **Enter** tuşuna basın

#### Görev Taşıma
- Görevleri sürükleyip bırakarak farklı kolonlara taşıyabilirsiniz
- Bu işlem otomatik olarak görevin durumunu günceller

#### Görev Düzenleme
- Görevlere çift tıklayarak düzenleyebilirsiniz
- Değişiklikler otomatik olarak kaydedilir

### 📊 **İstatistikler ve Analiz**

Uygulama alt kısmında şu istatistikleri görebilirsiniz:
- **Toplam Görev**: Tüm kolonlardaki görev sayısı
- **Tamamlanan**: Tamamlananlar kolonundaki görev sayısı
- **Tamamlanma Oranı**: Yüzde olarak tamamlanan görev oranı

### 💾 **Veri Yönetimi**

#### Dışa Aktarma
- 📤 **Dışa Aktar** butonuna tıklayarak verilerinizi JSON formatında kaydedin
- Bu dosyayı yedek olarak saklayabilir veya başka bir bilgisayara aktarabilirsiniz

#### İçe Aktarma
- 📥 **İçe Aktar** butonuna tıklayarak önceden kaydedilmiş verileri geri yükleyin
- Sadece uygulama tarafından oluşturulan JSON dosyalarını destekler

#### Veri Temizleme
- 🗑️ **Temizle** butonuna tıklayarak tüm verileri silebilirsiniz
- ⚠️ **Dikkat**: Bu işlem geri alınamaz!

## ⌨️ Klavye Kısayolları

| Kısayol | İşlem |
|---------|-------|
| `Ctrl+N` | Yeni görev ekleme |
| `Ctrl+Q` | Uygulamadan çıkış |

## 🛠️ Geliştirme

### Geliştirme Modu
```bash
npm run dev
```

### Build İşlemleri

#### Windows için Build
```bash
npm run build:win
```

#### macOS için Build
```bash
npm run build:mac
```

#### Linux için Build
```bash
npm run build:linux
```

#### Tüm Platformlar için Build
```bash
npm run build
```

### Proje Yapısı
```
kanban-desktop/
├── main.js              # Electron ana süreci
├── package.json         # Proje konfigürasyonu
├── src/
│   ├── index.html       # Ana HTML dosyası
│   ├── style.css        # CSS stilleri
│   └── script.js        # JavaScript fonksiyonları
├── assets/              # İkonlar ve görseller
└── dist/                # Build çıktıları
```

## 🔧 Teknik Detaylar

### Kullanılan Teknolojiler
- **Electron**: Masaüstü uygulama framework'ü
- **HTML5**: Yapı ve içerik
- **CSS3**: Stil ve animasyonlar
- **Vanilla JavaScript**: İşlevsellik ve etkileşim
- **LocalStorage**: Veri saklama

### Güvenlik Özellikleri
- Content Security Policy (CSP) aktif
- Node integration kapalı
- Context isolation aktif
- Web security aktif

### Performans Optimizasyonları
- Lazy loading
- Efficient DOM manipulation
- Optimized event handling
- Minimal memory footprint

## 📦 Dağıtım

### Windows
- NSIS installer (.exe)
- Desktop shortcut oluşturma
- Start menu entegrasyonu

### macOS
- DMG paketi
- Applications klasörüne kurulum
- Dock entegrasyonu

### Linux
- AppImage paketi
- Universal Linux uyumluluğu

## 🤝 Katkıda Bulunma

1. **Fork yapın** - Projeyi kendi hesabınıza kopyalayın
2. **Feature branch oluşturun** - `git checkout -b feature/AmazingFeature`
3. **Commit yapın** - `git commit -m 'Add some AmazingFeature'`
4. **Push yapın** - `git push origin feature/AmazingFeature`
5. **Pull Request oluşturun** - Değişikliklerinizi gözden geçirmemiz için

### Geliştirme Kuralları
- Kod standartlarına uyun
- Test yazın
- Dokümantasyonu güncelleyin
- Commit mesajlarını açıklayıcı yazın

## 🐛 Hata Bildirimi

Bir hata bulduysanız:
1. GitHub Issues'da yeni bir issue açın
2. Hatanın detaylı açıklamasını yazın
3. Hata adımlarını belirtin
4. Ekran görüntüleri ekleyin (varsa)

## 📄 Lisans

Bu proje **MIT Lisansı** altında lisanslanmıştır. Detaylar için `LICENSE` dosyasına bakın.

## 👨‍💻 Geliştirici

**⚡ Prod by Tahamis**

## 📞 İletişim

- **GitHub**: [Proje Sayfası](https://github.com/your-username/flowline)
- **Issues**: [Hata Bildirimi](https://github.com/your-username/flowline/issues)
- **Discussions**: [Tartışma Forumu](https://github.com/your-username/flowline/discussions)

## 🙏 Teşekkürler

Bu projeyi geliştirmemde yardımcı olan herkese teşekkürler!

---

**⭐ Projeyi beğendiyseniz yıldız vermeyi unutmayın!** 