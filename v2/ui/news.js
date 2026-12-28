// Modern Soru Atlası — Türkiye 3B Doğa Simülatörü (Salda Gölü) sürüm notları.
import { newsMeta } from '../../src/ui/news.js';

export const NEWS_V2 = [
  { date: '2026-12-27', text: 'Tüm arayüz, üst çubuk koşullar menüsü, keşif günlüğü, tuşlar, ayarlar, katkılar ve hakkında sayfaları Türkçeleştirildi; koyu cam ve gök mavisi temasına geçildi.', see: 'Menüyü ve üst çubuğu inceleyin.' },
  { date: '2026-12-27', text: 'Ana yelken üzerine TR MSA işareti eklendi; haritada suya tıklayınca açılan derinlik ve rota planlama kartı Türkçeleştirildi.', see: 'Haritada açık suya tıklayın veya ana yelkene bakın.' },
  { date: '2026-12-26', text: 'Salda Gölü çevresindeki gerçek yerleşimler, yollar, akarsular, ormanlar ve zirveler (Doğanbaba, Salda Köyü, Kayadibi, Beyaz Adalar, Halk Plajı, Eşeler Yaylası, Tınaz Tepe) 2B haritaya işlendi.', see: 'Açılış haritasını yakınlaştırarak çevreyi inceleyin.' },
  { date: '2026-12-25', text: 'Salda Gölü gerçek yükselti ve batimetri modeli (184 m maksimum derinlik, beyaz hidromanyezit kıyılar) ile 3B Yelken ve Yamaç Paraşütü keşif modları hazırlandı.', see: 'Sol menüden Yelken veya Yamaç Paraşütü seçin.' },
];
export const NEWS = [...NEWS_V2];
export const V2_NEWS = newsMeta(NEWS);
