# 🛒 Mini Ürün Kataloğu API

Bu proje, Node.js ve Express.js kullanılarak geliştirilmiş temel bir REST API uygulamasıdır. Kullanıcıların katalogdaki tüm ürünleri listelemesini veya belirli bir ürünü ID parametresi ile filtreleyip getirmesini sağlar. Staj öncesi backend ve API yönlendirme (routing) mantığını kavramak amacıyla hazırlanmıştır.

---

## 🚀 Özellikler

* **Tüm Ürünleri Listeleme:** Sabit bir ürün dizisini JSON formatında döner.
* **ID'ye Göre Filtreleme:** URL üzerinden gelen dinamik ID parametresini yakalayarak ilgili ürünü bulur.
* **Hata Yakalama Mekanizması:** Katalogda bulunmayan bir ID istendiğinde `404 Not Found` durum kodu ile bilgilendirici bir hata mesajı döndürür.

---

## 🛠️ Kullanılan Teknolojiler

* **Çalışma Ortamı:** Node.js (v25+)
* **Framework:** Express.js

---

## 📦 Kurulum ve Çalıştırma

Projenizi yerelde çalıştırmak için aşağıdaki adımları sırasıyla uygulayabilirsiniz:

1. **Projeyi indirdikten sonra gerekli bağımlılıkları (Express.js) yükleyin:**
   ```bash
   npm install
   
