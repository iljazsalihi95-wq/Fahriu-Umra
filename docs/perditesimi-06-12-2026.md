# Vizitat dhe hartat — 06.12.2026

## Zbatuar
- Projekti ekzistues AppCreator24 4148465; rubrikat 39842501 (Medinë), 39842502 (Mekë), 39842504 (Taif). Ruajtja u konfirmua dhe përmbajtja e ruajtur u rilexua.
- Zëvendësuar kalimi automatik çdo 7 sekonda me SpeechSynthesis: lexim sipas gjuhës, vazhdim sipas përfundimit të paragrafit, pauzë/vazhdim, ndalim dhe anulim kur ndërrohet vendi ose faqja. Mungesa e zërit të gjuhës jep mesazh, jo shqiptim në gjuhë të gabuar. Nuk është regjistrim MP3; disponueshmëria varet nga pajisja dhe WebView.
- Medinë: emrat arabisht të 25 vendeve, emrat gjermanisht në karta, shpjegime shqip/gjermanisht për minberin, Ehlu-Suffën, emrat e shtyllave historike, orientimin në dyer/oborr dhe hyrjen në Revdë përmes Nusuk.
- Korrigjuar koordinatat e El-Gamames, Ebu Bekrit, Omerit dhe Aliut pranë Musallasë sipas inventarit IRCICA. Shtuar burimet dhe itinerari orientues në këmbë. Hapja dhe hyrja në ndërtesa nuk janë verifikuar për datën e udhëtimit; nuk janë premtuar orare.
- Butonat e historisë përdorin data-place, që apostrofi në ID-në tan'im të mos prishë JavaScript. Korrigjuar drejtimi i Hixhretit nga Meka në Medinë dhe etiketat e hyrjes për Mekë/Taif.
- Google Sheets CMS ekzistues: kopje rezervë 1Ge141RgJ2qFF-YmflQjrZWQIRzfZ3hoABQT9P2X1g5o. Korrigjuar katër GPS në Medine dhe Vizitat_Master; formulat X:Y për 53 rreshta në Master dhe 25/20/8 në qytete zëvendësojnë presjen dhjetore me pikë. Rileximi konfirmon URL dhe geo URI të vlefshme.
- web dhe integrations/netlify përmbajnë të njëjtat faqe. Kopjet AppCreator ruhen me go: referenca. Rritur versioni i cache offline.

## Burimet e reja
- https://sunnah.com/bukhari:448
- https://sunnah.com/bukhari:6452
- https://alharamain.gov.sa/public/?page=pillars-en (emërtimet; historitë individuale nuk trajtohen automatikisht si hadithe sahih)
- https://www.nusuk.sa/service-details/152
- https://www.islamicarchitecturalheritage.com/listings/masjid-al-ghamamah
- https://www.islamicarchitecturalheritage.com/listings/masjid-abu-bakr
- https://www.islamicarchitecturalheritage.com/listings/masjid-omer-ibn-al-khattab
- https://www.islamicarchitecturalheritage.com/listings/masjid-ali-ibn-abi-talib (koordinatat e Musallasë; përshkrimi i historisë në këtë faqe ngatërron zonën e Hendekut, ndaj nuk u kopjua)

## Testuar
- node tests/visit-reader.cjs: sintaksa inline në tri qytetet, butonat me ID, rrjedha e leximit, pauza/vazhdimi, anulimi i callback-ut të vjetër, mungesa e zërit, mungesa e SpeechSynthesis dhe barazia e kopjeve Netlify.
- Testet ekzistuese chat-microphone.cjs dhe chat-audio-backend.cjs kaluan.
- Kopjet para ndryshimit të AppCreator u krahasuan me hash FNV-1a dhe gjatësi UTF-16 me skedarët ekzistues të repository-t; përputhje e plotë për të tri qytetet. Versioni bazë: 4205b0deaee1f0b3dbd740771d0aadfa32f84331.

## Ende e papërfunduar
- Netlify kërkon hyrje në llogari; ndryshimi në repository nuk provon publikimin në Netlify. Audio fizike në Android dhe navigimi GPS në terren nuk janë testuar.
- Fotot ekzistuese kanë lidhje me gabime ose refuzim qasjeje nga rruga e kontrollit. ZIP-i Fahriu_Travel_Fotot_Vizitave_Medine_Mekke_Taif.zip përmban lista URL-sh dhe HTML, jo fotografi të futura. Nuk u shpallën të riparuara dhe nuk u zëvendësuan me ilustrime.
- Libri burimor nuk është identifikuar. Shtesat e reja janë shpjegime me burimet e mësipërme, jo përkthim i librit.
- Nuk është përfunduar auditimi i çdo historie/përkthimi, mihrabit, rregullave Hanefi, programit ditor nga biletat, API-ve, AI, SOS, ofertave dhe administrimit.
- Nuk u publikuan pasaporta, bileta ose të dhëna udhëtarësh dhe nuk u ndryshuan lejet e tyre. Ky përditësim nuk përbën auditim të plotë sigurie.

## Shtesa pas udhëzimit për offline dhe selamin
- Medinë 27 vende: shtuar El-Fas’h dhe El-Fekir/ferma e Selmanit, me shqip/gjermanisht dhe burime. Koordinatat e reja nuk u shpikën; kërkimi në hartë bëhet me emër dhe GPS-i shënohet i pakonfirmuar.
- Shtuar përshëndetjet për Pejgamberin ﷺ, Ebu Bekrin e Omerin me arabisht/transkriptim/shqip; fotografi reale e fasadës së dhomës, e futur në HTML për offline, me burim Diyanet Haber dhe shënim se varret nuk duken.
- Shtuar Bab Xhibrilin dhe dallimin e historisë së emërtimit nga hadithi Buhari 4117; Ebu Talha në Uhud sipas Buhari 3811. Aroma personale nuk paraqitet si provë historike për identifikimin e një zgavre.
- Kërkimi i vendeve punon nga të dhënat lokale pa GPS/internet. Materiali shqip/gjermanisht për vendet e reja nuk etiketohet si i përkthyer në gjuhët e tjera.
- Kopjet AppCreator heqin ekranin e dyfishtë me fjalëkalim të shkruar brenda JavaScript; mbrojtja ekzistuese e rubrikës në platformë ruhet. Ndryshimi i fjalëkalimeve të rubrikave sipas kërkesës së re kërkon hapin manual të përdoruesit në panel. Fjalëkalimet e reja nuk futen në repository publik.
- Fotografia e fasadës e futur në faqe punon offline; nuk pretendohet se të gjitha fotot e 55 vendeve janë ruajtur offline.
