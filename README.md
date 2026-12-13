# ModernMehanik

ModernMehanik je čelni del spletne aplikacije za avtomehanično delavnico in njene stranke. Lastnik dveh avtomobilov lahko na enem mestu preveri, kateri avto čaka na servis, predlaga termin in poišče rezervne dele. Mehanik ima ločen pregled dela v delavnici.

![Začetna stran](docs/posnetki/domov-1440.png)

[Osnutki zaslonov](docs/osnutki/) · [Končni prikazi](docs/posnetki/) · [Načrt dela](docs/nacrt.md) · [Kratka predstavitev](docs/predstavitev.md)

### Ročno narisani osnutki

Na papirju so nastali štirje osnutki glavnih zaslonov. Druga skica ima na papirju naslov »Trgovina«, prikazuje pa obrazec za rezervacijo servisa. V končni različici sta rezervacija in trgovina ločeni strani.

1. [Začetna stran](docs/osnutki/20261213_220331.jpg)
2. [Rezervacija servisa](docs/osnutki/20261213_220350.jpg)
3. [Prijava](docs/osnutki/20261213_220431.jpg)
4. [Registracija](docs/osnutki/20261213_220439.jpg)

## 1. Problem in ciljna skupina

Pri naročanju po telefonu mora stranka vsakič opisati vozilo in ponovno poklicati za informacije o popravilu. Delavnica mora povezati dogovorjeni termin, vozilo, delo in dele. Cilj je, da stranka sama preveri stanje, mehanik pa ob rezervaciji vidi podatke o vozilu.

## 2. Funkcionalnosti in obseg vaje

| Postopek | Izdelani prikaz | Prihodnje delovanje |
| --- | --- | --- |
| Račun | Prijava, registracija in povezava za odjavo mehanika | Preverjanje e-pošte in gesla, seja in odjava |
| Garaža | Dve vozili in obrazec za dodajanje | Lastnik dodaja ter ureja svoja vozila |
| Rezervacija | Vozilo, storitev, datum, ura in opis težave | Preverjanje prostega termina in potrditev mehanika |
| Servisi | Stanje in opis posega pri posameznem vozilu | Zgodovina del ter sprotne spremembe stanja |
| Trgovina | Iskanje, kategorije, štirje izdelki in košarica | Filtriranje, količine, zaloga in oddaja naročila |
| Delavnica | Statistika, tabela rezervacij, izdelek in naročilo | Upravljanje terminov, servisov, kataloga in naročil |
| Informacije | O delavnici, naslov, delovni čas in obrazec | Pošiljanje povpraševanja |

V tej različici delujejo navigacija, vnos v polja, izbira možnosti in potrditveno polje. Vrednosti so vzorčne. Gumbi za oddajo, nakup, filtriranje in shranjevanje so vizualni osnutki. Povezava za odjavo samo odpre prijavni zaslon. Vse poti so javne, tudi `/admin`. Za ogled ni treba vnašati gesla.

## 3. Načrtovane vloge in pravice

- **Gost** pregleda predstavitev, kontakt in katalog. Ustvari lahko račun ali se prijavi.
- **Stranka** ima še dostop do svojih vozil, terminov, servisnih zapisov in naročil. Predlaga termin ter odda naročilo.
- **Mehanik oziroma skrbnik** vidi rezervacije vseh strank, potrdi ali zavrne termin, spremeni stanje servisa, ureja izdelke in obdeluje naročila.

Ob registraciji se dodeli vloga stranke. Pravice mehanika podeli skrbnik. Prihodnji strežnik bo pri vsaki zahtevi preveril sejo in dovoljenja ter pri stranki še lastništvo podatkov.

## 4. Podatkovni model za nadaljnji razvoj

Načrtovana je relacijska baza MySQL. Vsaka tabela ima primarni ključ `id`. Stolpci s končnico `_id` so tuji ključi.

| Tabela | Polja | Povezave |
|---|---|---|
| users | id, name, email, password_hash, role | 1:N vehicles, orders |
| vehicles | id, user_id, brand, model, year, plate, vin, mileage | N:1 users |
| bookings | id, vehicle_id, service_id, date, time, notes, status | N:1 vehicles, services |
| services | id, name, price | 1:N bookings |
| service_records | id, booking_id, description, status | N:1 bookings |
| products | id, name, category, price, stock | 1:N order_items |
| orders | id, user_id, address, status | N:1 users |
| order_items | id, order_id, product_id, quantity, unit_price | N:1 orders, products |

En uporabnik ima lahko več vozil in naročil. Rezervacija pripada enemu vozilu in eni storitvi. Lastnika rezervacije poiščemo prek vozila. Na rezervacijo se lahko veže več zapisov o opravljenem delu. Naročila in izdelki so povezani mnogo proti mnogo prek postavk. Cena na postavki ohrani vrednost ob nakupu tudi po spremembi cenika. E-pošta in VIN bosta enolična.

## 5. Zgradba aplikacije

`src/main.ts` zažene korensko komponento `App`. Ta sestavi `Header`, glavno vsebino z `RouterOutlet` in `Footer`. Datoteka `src/app/routes.ts` določi stran glede na URL. Neznana pot preusmeri na domov.

### Strani v mapi src/app/pages

| Pot | Komponenta | Vsebina in podrejene komponente |
| --- | --- | --- |
| / | Home | Uvod, rezervacija in tri kartice FeatureCard |
| /rezervacija | Booking | Izbira vozila, storitve in termina, FormField za datum in uro |
| /vozila | Vehicles | Seznam VehicleCard in povezava na dodajanje |
| /dodaj-vozilo | AddVehicle | Šest vnosnih polj FormField za podatke vozila |
| /servisi | Services | Tri kartice ServiceCard za trenutne in pretekle posege |
| /trgovina | Shop | Vrstica filtrov, ProductCard in povezava do košarice |
| /kosarica | Cart | Vzorčna postavka, skupna cena in FormField za dostavo |
| /prijava | Login | FormField za e-pošto in geslo |
| /registracija | Register | Podatki računa, ponovitev gesla in soglasje |
| /kontakt | Contact | Podatki delavnice in obrazec za sporočilo |
| /admin | Admin | Tri SummaryCard, tabela rezervacij, izdelki in naročila |

### Skupne komponente v mapi src/app/shared

| Komponenta | Naloga |
| --- | --- |
| Header | Logotip ter komponenti HeaderNav in AccountLinks |
| HeaderNav | Sestavi pet povezav NavLink v glavno navigacijo |
| NavLink | Prikaže ime povezave in označi aktivno pot |
| AccountLinks | Povezavi do prijave in registracije. Na telefonu je registracija dostopna prek prijave. |
| Footer | Povezavi na kontakt in vmesnik mehanika |
| PageHeading | Skupni naslov in opis na vseh desetih notranjih straneh |
| FormField | Oznaka in vnosno polje Material z nastavljivo vrsto in namigom |
| FeatureCard | Ikona, naslov, kratek opis in povezava do opravila |
| VehicleCard | Registrska oznaka, letnik, kilometri in povezava na rezervacijo |
| ServiceCard | Poseg, stanje, vozilo, datum in opis |
| ProductCard | Ikona izdelka, kategorija, opis, cena in gumb |
| SummaryCard | Naziv kazalnika in številčna vrednost za mehanika |

Skupaj je 24 lastnih komponent s korensko komponento vred. Starš poda podatke z vhodnimi signali `input()`. Na primer, ista komponenta na dveh straneh prikaže različni vrsti polja.

```html
<app-form-field label="E-pošta" type="email" />
<app-form-field label="Datum" type="date" />
```

Statične predloge uporabljajo selektorje, vezavo lastnosti in interpolacijo. V njih ni zank ali pogojnih blokov. Globalna tema, mreža in skupne postavitve so v `src/styles.scss`. Posebni slogi so ob komponentah. Komponente brez posebnih slogov nimajo praznih datotek SCSS.

## 6. Tehnologije in knjižnice

Angular 20, Angular CLI, TypeScript, samostojne komponente, Angular Router, HTML in SCSS. Pisava Inter je vključena lokalno prek paketa Fontsource. Slika delavnice je ustvarjena z umetno inteligenco za ta projekt. Pri pripravi kode in dokumentacije je bila uporabljena pomoč umetne inteligence.

| Angular Material | Primer |
| --- | --- |
| MatButtonModule | Povezava za rezervacijo in gumbi obrazcev |
| MatCardModule | Kartice storitev, vozil, servisov, izdelkov in statistike |
| MatFormFieldModule | Okvir in oznaka v FormField |
| MatInputModule | Vnos z direktivo matInput |
| MatCheckboxModule | Soglasje pri registraciji |

Font Awesome uporablja pakete `@fortawesome/angular-fontawesome`, `@fortawesome/fontawesome-svg-core` in `@fortawesome/free-solid-svg-icons`. Komponente uvozijo ikone v TypeScriptu ter jih prikažejo s `<fa-icon>`. Pri karticah nadrejena komponenta posreduje ikono prek lastnosti `[icon]`.

- Glava in garaža uporabljata faWrench in faCarSide.
- Domača stran in kartice uporabljajo še faCalendarCheck, faArrowRight, faScrewdriverWrench in faBoxOpen.
- Trgovina uporablja faFilter, faCompactDisc, faOilCan, faWind in faCartShopping.

## 7. Namestitev in zagon

Uporabi Node.js 22 od različice 22.12 naprej v veji 22 ali Node.js 24 in npm. V terminalu odpri mapo s `package.json` in `angular.json`. Globalna namestitev Angular CLI ni potrebna.

```sh
npm ci
npm start
```

Odpri [localhost:4200](http://localhost:4200). Strežnik ustavi s Ctrl+C. Produkcijsko različico ustvari z `npm run build`. Rezultat je v `dist/modern-mehanik/browser`. Node.js pri tej vaji poganja razvojna orodja. Aplikacija nima lastnega zalednega strežnika.

## 8. Tedenski dnevnik napredka

Povzetek je rekonstruiran po prvotnem načrtu in izdelanih različicah. Roki so načrtovani. Stolpec s težavami opisuje opažene omejitve pri pregledu posamezne faze. Natančni datumi izvedbe in sprotne spremembe kartic so preverljivi le v izvirni evidenci dela.

| Teden in rok | Načrt | Izdelano v pripadajoči fazi | Težava ali omejitev | Naslednji korak |
| --- | --- | --- | --- | --- |
| 1 · 10. 11. | Določiti namen, vloge in zaslone | Načrt podatkov, osnutki, seznam komponent in projekt | Obseg trgovine in servisa je zahteval ločitev vlog | Sestaviti ogrodje |
| 2 · 17. 11. | Povezati strani | Glava, navigacija, noga in usmerjanje | Statično vsebino je treba prikazati brez zank | Razširiti obrazce |
| 3 · 24. 11. | Pripraviti glavne prikaze | Obrazci, izdelki, garaža in tabela rezervacij | Ponavljanje vnosnih polj in kartic | Izločiti skupne dele |
| 4 · 1. 12. | Poenotiti komponente | Skupna polja, kartice in naslovi, urejeni prelomi kode | Del prvotne kode je bil zapisan v eni vrstici | Vključiti knjižnice |
| 5 · 8. 12. | Dodati Material in ikone | Pet modulov Material in enajst ikon v končni različici | Globalni slogi polj bi vplivali na Material | Omejiti sloge in preveriti prikaz |
| 6 · 14. 12. | Preizkusiti in pripraviti oddajo | SCSS, pregled poti, posnetki, fotografije osnutkov, dokumentacija in predstavitev | Izdelki in naročila na nadzorni plošči so bili preblizu, zato so zdaj v ločenih razdelkih | Uskladiti Trello in oddati povezavo do repozitorija |

## 9. Preverjanje

Preizkus v Chromiumu zajema 11 poti pri širinah 320, 390, 768, 1024 in 1440 px. Na vsaki poti se prikaže en glavni naslov. Stran ne zahteva vodoravnega drsenja. Na telefonu je mogoče široko tabelo premikati znotraj njenega okvirja.

Za ponovitev odpri začetno stran, izberi **Moji servisi**, nato **Trgovina** in **Košarica**. Preveri še povezavo **Dodaj vozilo** v garaži in povezavo **Vmesnik mehanika** v nogi. V mapi s posnetki sta za vsako pot sliki s širino 390 in 1440 px.

## 10. Nadaljnji razvoj

1. V MySQL pripraviti tabele in povezave. V Node.js z Expressom pripraviti REST API za račune, vozila, rezervacije, katalog in naročila.
2. Dodati registracijo, zgoščevanje gesel, prijavo, odjavo in preverjanje pravic na strežniku.
3. Povezati obrazce s storitvami Angular, preveriti vnose in prikazati stanja nalaganja ter napake.
4. Preverjati razpoložljivost terminov, lastništvo vozil in spremembe statusov. Preprečiti dvojne rezervacije.
5. Dodati iskanje in filtriranje, izračun košarice, preverjanje zaloge ter shranjevanje naročil. Preizkusiti celoten postopek za obe vlogi.

[Angular](https://angular.dev/) · [Angular Material](https://material.angular.dev/) · [Font Awesome za Angular](https://docs.fontawesome.com/web/use-with/angular)
