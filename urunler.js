const express = require('express');
const app = express();
const port = 5000;

const urunler = [
    {id: 1, isim: "Klavye", fiyat: 1500},
    {id:2, isim: "Monitör", fiyat: 2000},
    {id: 3, isim: "Fare", fiyat: 700}
    ];

app.get('/urunler', (req, res) => {
    res.json(urunler);
});

app.get('/urun/:id', (req, res) => {
    const gelenId = req.params.id;
    const bulunanUrun = urunler.find(urun => urun.id === Number(gelenId));

    if (bulunanUrun) {
        res.json(bulunanUrun);
    } else {
        res.status(404).json({ message: "Ürün bulunamadı" });
    }
});

app.listen(port, () => {
    console.log(`Sunucu ${port} portunda çalışıyor`);
});
