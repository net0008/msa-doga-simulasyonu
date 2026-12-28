// The old skipper: the voice of the hints, the logbook's margin notes and the harbour master's
// calls. No avatar, no portrait: words, in a softer italic on the glass hint row.
import { stripMarkup } from './words.js';

export const LEADS = {
  pull:   'Yelkenler çırpınıyor —',
  ease:   'Tekne aşırı güç aldı —',
  irons:  'Yelkenler rüzgâr almıyor —',
  steer:  'Dümene müdahale gerek —',
  tack:   'Hızını koru —',
  gybe:   'Bumba sert savruluyor —',
  heavy:  'Tekne aşırı yattı —',
  gusts:  'Su yüzeyine dikkat —',
  groove: 'Teknenin dengesini hisset —',
};
export const TEXT = {
  chart:   'Yönünü mü şaşırdın? Harita nerede olduğunu gösterir',
  wind:    'Farklı bir rüzgâr mı istersin? Bunları dene',
  look:    'Çevrene göz at',
  closer:  'Yakınlaş',
  whisper: 'Bir tuşu mu unuttun? Basılı tut',
};
export const MOUSE_TEXT = { chart: 'Yönünü mü şaşırdın? Sağ üstteki haritaya tıkla' };

const q = (s) => `<span class="say">${s}</span>`;
export const say = (name) => q(`${LEADS[name]} §${name}§`);
export const sayText = (s) => q(s);

export function spoken(name, words) {
  const lead = LEADS[name];
  if (!lead) return TEXT[name] ? `${TEXT[name]}.` : null;
  const phrase = stripMarkup(words.expand(`§${name}§`).replace(/<span class="tag">[\s\S]*?<\/span>(?=$)/, '')).replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
  return `${lead.replace(/\s*—$/, '.')} ${phrase[0].toUpperCase()}${phrase.slice(1)}.`;
}

export const NOTES = {
  fast:    { text: 'Yavaşla — {anchor|demir atmak} için hız 1 {knot|kn} altında olmalı', speak: 'Yavaşla. Demir atmak için hız bir knotun altında olmalı.' },
  deep:    { text: 'Burada derinlik {d} — 3 ile 20 m arasında {anchor|demir at}', speak: 'Burada çok derin. Üç ile yirmi metre arasında demir at.' },
  shallow: { text: 'Burada derinlik {d} — {anchor|demirin} tutunması için fazla sığ', speak: 'Burada demirin tutunması için fazla sığ.' },
  tied:    { text: 'Önce bağlama şamandırası veya iskele halatını bırak', speak: 'Önce bağlama şamandırası veya iskele halatını bırak.' },
  ballFast: { text: 'Yavaşla — bağlama şamandırasını almak için hızını düşür', speak: 'Yavaşla. Bağlama şamandırasını almak için hızını düşür.' },
  ball:    { text: 'Pruvayı şamandıraya ver ve yavaşça yaklaş', speak: 'Pruvayı şamandıraya ver ve yavaşça yaklaş.' },
  pierFast: { text: 'İskeleye paralel dur, sonra halatla bağla', speak: 'İskeleye paralel dur, sonra halatla bağla.' },
  pier:    { text: 'İskeleye bir metre yaklaş, sonra bağla', speak: 'İskeleye bir metre yaklaş, sonra bağla.' },
  dawn:    { text: 'Tekne {anchor|demirde} — Şafak düğmesi sabaha kadar bekler', speak: 'Tekne demirde. Şafak düğmesi sabaha kadar bekler.' },
  engine:  { text: 'Yelkenler tekneyi taşıyabilir — motoru durdur', speak: 'Yelkenler tekneyi taşıyabilir. Motoru durdur.' },
  engineOffSails:  { text: 'Motor kapalı — tekneyi yelkenler taşıyor', speak: 'Motor kapalı. Tekneyi yelkenler taşıyor.' },
  engineOffAnchor: { text: 'Motor kapalı — {anchor|demir} tutuyor', speak: 'Motor kapalı. Demir tutuyor.' },
  engineOffFast:   { text: 'Motor kapalı — tekne bağlandı', speak: 'Motor kapalı. Tekne bağlandı.' },
  motorKeys: { text: 'Gaz için +, yavaşlamak için − — ayar sabit kalır', speak: 'Gaz için artı, yavaşlamak için eksi. Ayar sabit kalır.',
    touch: 'Gaz kolunu it — ayar sabit kalır', touchSpeak: 'Gaz kolunu it. Ayar sabit kalır.',
    flat: 'Gaz halkasını yukarı sürükle — ayar sabit kalır', flatSpeak: 'Gaz halkasını yukarı sürükle. Ayar sabit kalır.' },
  sailsDown: { text: 'Yelkenleri indirmek mi istiyorsun? Y tuşuna bas', speak: 'Yelkenleri indirmek için Y tuşuna bas.', touch: 'Yelkenleri indirmek için Yelkenler düğmesine dokun', touchSpeak: 'Yelkenleri indirmek için Yelkenler düğmesine dokun.',
    flat: 'Yelkenleri indirmek için ⋯ simgesine, ardından Yelkenler: Kapalı seçeneğine dokun', flatSpeak: 'Yelkenleri indirmek için üç noktaya, ardından Yelkenler Kapalı seçeneğine dokun.' },
  ballNear: { text: 'Yakında bağlama şamandırası var — bağlanmak ister misin?', speak: 'Yakında bağlama şamandırası var. Bağlanmak ister misin?' },
  shoal:     { text: 'Sığlık — {bear-away|rüzgâr altına dön}', speak: 'Sığlık var. Rüzgâr altına dön.' },
  rocks:     { text: 'İleride kayalık — {bear-away|rüzgâr altına dön}', speak: 'İleride kayalık var. Rüzgâr altına dön.' },
  shore:     { text: 'Kıyı yaklaştı — {bear-away|rüzgâr altına dön}', speak: 'Kıyı yaklaştı. Rüzgâr altına dön.' },
  shoalAuto: { text: 'İleride sığlık — {bear-away|rüzgâr altına dönülüyor}', speak: 'İleride sığlık. Rüzgâr altına dönülüyor.' },
  rocksAuto: { text: 'İleride kayalık — {bear-away|rüzgâr altına dönülüyor}', speak: 'İleride kayalık. Rüzgâr altına dönülüyor.' },
  shoreAuto: { text: 'Kıyı yaklaştı — {bear-away|rüzgâr altına dönülüyor}', speak: 'Kıyı yaklaştı. Rüzgâr altına dönülüyor.' },
  boxed:     { text: 'Çıkış yok — {luff|rüzgâra doğru dön} ve dur', speak: 'Çıkış yok. Rüzgâra doğru dön ve dur.' },
  aground:   { text: 'Tekne karaya oturdu — motoru geri al veya {jib|floku} tersle', speak: 'Tekne karaya oturdu. Motoru geri al veya floku tersle.' },
  kedge:     { text: '{anchor|Demir} üzerinden çekilerek kurtulunuyor', speak: 'Demir üzerinden çekilerek kurtulunuyor.' },
  noKedge:   { text: 'Demir atacak kadar yakın derin su yok — motoru dene', speak: 'Demir atacak kadar yakın derin su yok. Motoru dene.' },
  floating:  { text: 'Tekne yeniden yüzdü — sakin ilerle', speak: 'Tekne yeniden yüzdü. Sakin ilerle.' },
  helm:    { text: '{helm|Dümen} sende', speak: 'Dümen sende.' },
  turnPhone: { text: 'Tam kokpit görünümü için cihazını yatay çevir', speak: 'Tam kokpit görünümü için cihazını yatay çevir.' },
  letFlyJib:      { text: '{jib|Flok} {let-fly|boşa bırakıldı} — tekne rüzgâra dönüp durur. Devam için {sheet|ıskotayı} çek', speak: 'Flok boşa bırakıldı. Tekne rüzgâra dönüp durur. Devam için ıskotayı çek.' },
  letFlyJibPlain: { text: '{jib|Ön yelken (flok)} bırakıldı — tekne rüzgâra dönüp durur. Devam etmek için içeri çek', speak: 'Ön yelken bırakıldı. Tekne rüzgâra dönüp durur. Devam etmek için içeri çek.' },
  letFlyBoth:     { text: '{sheet|Yelken halatları} {let-fly|boşa bırakıldı} — tekne yavaşlar. Devam için {sheet|ıskotayı} çek', speak: 'Yelken halatları boşa bırakıldı. Tekne yavaşlar. Devam için ıskotayı çek.' },
  gustAhead: { text: 'İleride koyu su var — {gust|sağanak} geliyor', speak: 'İleride koyu su var. Sağanak geliyor.' },
  bottom:    { text: 'Aşağı bak — göl tabanını görebiliyorsun', speak: 'Aşağı bak. Göl tabanını görebiliyorsun.' },
  sheets:    { text: '{sheet|Yelken halatlarını (ıskota)} kendin mi kontrol edeceksin? Ayarlar → ekip {trim|ayarı}', speak: 'Yelken halatlarını kendin mi kontrol edeceksin? Ayarlar bölümüne bak.' },
  tessieChase: { text: 'Akıntı güçlendi, gözlem alanından uzaklaş.', speak: 'Akıntı güçlendi, gözlem alanından uzaklaş.' },
  tessieClose: { text: 'Bu oldukça yakındı.', speak: 'Bu oldukça yakındı.' },
};

export const SIGN = '— MSA';
export const MARGIN = {
  steering: 'Yumuşak dümen hareketleri — tekne bunu sever.',
  trim:     'Yelken iplikleri düzgün akıyor. İşin sırrı bu.',
  nogo:     'Herkes bir kez rüzgâra karşı gitmeyi dener. Doğru anda döndün.',
  tacking:  'Güzel bir rüzgâra dönüş (tramola). Hızını korumayı başardın.',
  gybing:   'Önce yelken halatını (ıskota) içeri al, sonra dön.',
  gusts:    'Koyu su rüzgâr demektir. Sağanağı önceden fark ettin.',
  groove:   'Teknenin dengeli sesi doğru ayarı bulduğunu gösterir.',
  heavy:    'Tekne zorlanmadan yelkeni gevşettin. Harika denizcilik.',
  shifts:   'Rüzgâr dönüşünü zamanında yakaladın.',
  surfing:  'Keyfini çıkar — dalga sörfü ekstra hız kazandırır.',
};
