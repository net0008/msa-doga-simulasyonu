// The phone card's rotating line while the shaders build (owner, 2026-11-17: "while loading show more info on the phone to hold the
// user"; ui/buildCard.js): true facts about Emerald Bay and Lake Tahoe, each with its public source, and short tips for the
// phone's own controls (the steer and sheet rings, the NAV and Tack quarters, "⋯" and the Pro panel's Reef row). The facts are also
// the chart's quiet caption at the entrance, one a day (ui/chart/chartFact.js; 2026-11-24, moved there from the loading screen).
// Each line 60 characters or fewer, English only, no internal names (v2/tests/build-card.test.mjs, v2/tests/chart-fact.test.mjs).
import { PILOT_LABEL } from './pilotLabel.js';   // the autopilot button's name (NAV)
export const LINE_MAX = 60;

export const FACTS = Object.freeze([
  'Salda Gölü yaklaşık 184 m derinliğiyle Türkiye’nin en derin göllerindendir.',
  'Beyaz kıyıları hidromanyezit minerali bakımından çok zengindir.',
  'Salda, kapalı havza özelliği gösteren tektonik kökenli bir göldür.',
  'Göl çevresi kızılçam ormanları ve yükselti kuşaklarıyla kaplıdır.',
  'Suyu yüksek alkali ve magnezyum içerikli olup berraklığıyla tanınır.',
  'Salda Gölü’nün yüzeyi denizden yaklaşık 1.193 m yüksekliktedir.',
  'Kıyılardaki stromatolit oluşumları bilimsel açıdan değerlidir.',
  'Tekne rotasında kıyı sığlıklarına ve rüzgâr yönüne dikkat edin.',
]);

export const TIPS = Object.freeze([
  'Sol halkayı sürükleyerek dümeni yönlendir.',
  'Sağ halkayı sürükleyerek ana yelkeni ayarla.',
  `Sol alttaki ${PILOT_LABEL} düğmesi rotayı korur.`,
  'Rüzgâra karşı dönmek için Tramola düğmesine dokun.',
  'Yelkenler çırpınıyorsa halat halkasını yukarı çek.',
  'Sert rüzgârda ⋯ menüsünden camadan seviyesini artır.',
  'Camadan A seçeneği rüzgâra göre yelkeni otomatik küçültür.',
  'Etrafa bakmak için suyu sürükle, yakınlaşmak için kıstır.',
]);

// the lines in turn: a fact, then a tip
export const LINES = Object.freeze(FACTS.flatMap((f, i) => [f, TIPS[i % TIPS.length]]));
