# ModernMehanik – kratka predstavitev

## 1. Problem in cilj · 20 sekund

Odpri začetno stran. Lastnik dveh vozil bi rad vedel, za katero vozilo je naročil servis in kaj je mehanik že opravil. ModernMehanik na enem mestu združuje garažo, rezervacijo, zgodovino servisov in trgovino.

## 2. Pot stranke · 40 sekund

Izberi **Moja vozila**. Pokaži oba avtomobila in odpri **Rezerviraj servis**. Izberi vozilo, storitev in želeni datum. Nato odpri **Servisi** in primerjaj poseg v obdelavi z zaključenim posegom. Pojasni, da so podatki vnaprej pripravljeni in da se vnos ne shrani.

## 3. Zgradba komponent · 35 sekund

Odpri **Trgovino** in nato datoteki `src/app/pages/shop/shop.html` ter `src/app/shared/product-card/product-card.ts`. Za štiri izdelke je uporabljena ena predloga. Vsaka kartica prejme svoj naslov, kategorijo, ceno in ikono prek vhodnih signalov. Pokaži še uporabo `mat-card` in `fa-icon` v predlogi kartice.

## 4. Pogled mehanika · 25 sekund

V nogi izberi **Vmesnik mehanika**. Pokaži tri povzetke in izbiro stanja rezervacije. Pri širini telefona se kartice postavijo druga pod drugo, tabela pa se pomika v svojem okvirju.

## 5. Naslednja faza · 20 sekund

Vse strani so za predstavitev javne. Naslednji korak je zaledje Node.js z REST API-jem in bazo MySQL. Strežnik bo moral preveriti, ali vozilo pripada prijavljeni stranki in ali je termin še prost.
