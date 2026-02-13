window.QUESTION_POOL = [
  {
    "q": "Mi az Angular change detection célja?",
    "a": [
      "DOM frissítés",
      "Állapotváltozások felismerése",
      "Routing"
    ],
    "h": "8bc9da65a2cfadf05411d6e0e04c4b76"
  },
  {
    "q": "Mi indítja el a change detection-t?",
    "a": [
      "HTTP",
      "Zone.js események",
      "CSS"
    ],
    "h": "7e36821bcf3cb843a10ed675c2d7feed"
  },
  {
    "q": "Mi az OnPush change detection?",
    "a": [
      "Mindig fut",
      "Csak input változáskor",
      "Soha nem fut"
    ],
    "h": "9f192ef6697d4551855915b176ac4db6"
  },
  {
    "q": "Mikor érdemes OnPush-t használni?",
    "a": [
      "Kis appnál",
      "Teljesítmény optimalizálásra",
      "Routing miatt"
    ],
    "h": "2d72508c0f9aa2d3f2020cd233c1b7c4"
  },
  {
    "q": "Mi a smart vs dumb component?",
    "a": [
      "Service",
      "State kezelő vs presentational",
      "Routing"
    ],
    "h": "ab12dbe0a2105d1726995cad1191dc9f"
  },
  {
    "q": "Mi az Angular moduláris felépítés előnye?",
    "a": [
      "Gyorsabb CSS",
      "Skálázhatóság",
      "Kevesebb JS"
    ],
    "h": "0cbb194e95865362a4225cd7dc894250"
  },
  {
    "q": "Mi a core module célja?",
    "a": [
      "Feature",
      "Singleton service-ek",
      "Routing"
    ],
    "h": "a60816a06be73b72bc77cd9ce7a6ba0b"
  },
  {
    "q": "Mi a shared module célja?",
    "a": [
      "Routing",
      "Újrahasznosítható elemek",
      "HTTP"
    ],
    "h": "d39404c9d54d50c07fb44a6027e89f57"
  },
  {
    "q": "Miért nem jó mindent AppModule-be rakni?",
    "a": [
      "Build hiba",
      "Karbantarthatóság",
      "Routing"
    ],
    "h": "976364a9cd97b91f72738f9f10b6568d"
  },
  {
    "q": "Mi a barrel file (index.ts)?",
    "a": [
      "Build",
      "Export egyszerűsítés",
      "Routing"
    ],
    "h": "0db4f70a39ddb193d5b61eaa807cccfd"
  },
  {
    "q": "Mi a ChangeDetectorRef szerepe?",
    "a": [
      "Routing",
      "Manuális CD vezérlés",
      "Service"
    ],
    "h": "efc9335d9e3f91b56d205d797af73687"
  },
  {
    "q": "Mit csinál a markForCheck()?",
    "a": [
      "CD tiltás",
      "OnPush újraellenőrzés",
      "DOM törlés"
    ],
    "h": "dd4f0eeed38b942bef92a4c70c2a1082"
  },
  {
    "q": "Mit csinál a detectChanges()?",
    "a": [
      "Teljes app CD",
      "Aktuális component frissítés",
      "Routing"
    ],
    "h": "ea6efa5ceceda57a88aa40f722dd7638"
  },
  {
    "q": "Mi az ExpressionChangedAfterItHasBeenCheckedError oka?",
    "a": [
      "CSS",
      "Nem várt állapotváltozás",
      "HTTP"
    ],
    "h": "12881ec65db005acc6a9ada0e3413505"
  },
  {
    "q": "Mikor fordul elő ez az error?",
    "a": [
      "Buildkor",
      "Change detection után",
      "Routingkor"
    ],
    "h": "4418931f0f6b81c31a89d64d259801cc"
  },
  {
    "q": "Mi a lifecycle sorrend helyesen?",
    "a": [
      "constructor → ngOnInit → ngAfterViewInit",
      "ngOnInit → constructor",
      "ngAfterViewInit → constructor"
    ],
    "h": "09e9b2597391c3e76a45c4812275fc04"
  },
  {
    "q": "Mi a ngAfterViewInit szerepe?",
    "a": [
      "DOM elérhető",
      "Service inject",
      "Routing"
    ],
    "h": "9ba2f898193ea85380f134eb36fc0406"
  },
  {
    "q": "Mi a ngAfterContentInit?",
    "a": [
      "Projected content",
      "HTTP",
      "Change detection"
    ],
    "h": "04141368f1640eb185518caa9eac0a80"
  },
  {
    "q": "Mi a Content Projection?",
    "a": [
      "Routing",
      "ng-content használat",
      "Service"
    ],
    "h": "cd779777d45145a7a3a15c75cf4e7177"
  },
  {
    "q": "Mire jó az ng-template?",
    "a": [
      "CSS",
      "Lazy template",
      "HTTP"
    ],
    "h": "c445f2abfd430d392a1d0271dcadbbfd"
  },
  {
    "q": "Mi az RxJS célja Angularban?",
    "a": [
      "Routing",
      "Aszinkron adatkezelés",
      "CSS"
    ],
    "h": "9445afe999962f0194be7704673d627d"
  },
  {
    "q": "Mi a cold observable?",
    "a": [
      "Megosztott",
      "Feliratkozáskor indul",
      "Singleton"
    ],
    "h": "1804d4462120f99f224ca924740ee97e"
  },
  {
    "q": "Mi a hot observable?",
    "a": [
      "Feliratkozás független",
      "Feliratkozáskor indul",
      "Promise"
    ],
    "h": "62ba8467cbcf992d95aeb2d77b80979c"
  },
  {
    "q": "Mi a Subject?",
    "a": [
      "Observable",
      "Observer",
      "Mindkettő"
    ],
    "h": "5efbbb31e5e333f5d13cde6f6f1f5df8"
  },
  {
    "q": "Mi a BehaviorSubject előnye?",
    "a": [
      "Nincs kezdőérték",
      "Tárolja az utolsó értéket",
      "Async"
    ],
    "h": "b6fc6105d4e6363d9ecd5a15b62f3d01"
  },
  {
    "q": "Mi a ReplaySubject?",
    "a": [
      "1 érték",
      "Több korábbi érték",
      "Promise"
    ],
    "h": "ba77d3823055e281c0f1679e750a2b26"
  },
  {
    "q": "Mi a takeUntil célja?",
    "a": [
      "Indítás",
      "Leiratkozás",
      "Error kezelés"
    ],
    "h": "aa2d0cb066730e805f4f58fe4f0e5401"
  },
  {
    "q": "Mi a pipe() RxJS-ben?",
    "a": [
      "Template",
      "Operátor láncolás",
      "Routing"
    ],
    "h": "dd856d78fa88b784b58f11711f6c970b"
  },
  {
    "q": "Mi a map operator?",
    "a": [
      "Szűrés",
      "Átalakítás",
      "Gyűjtés"
    ],
    "h": "6108bc87ff530e78468e391e46a377f8"
  },
  {
    "q": "Mi a switchMap előnye?",
    "a": [
      "Párhuzamos",
      "Korábbi observable megszakítása",
      "Cache"
    ],
    "h": "a5fd61ef793ff0c85fa238d85339d13e"
  },
  {
    "q": "Miért Observable-t ad vissza a HttpClient?",
    "a": [
      "Promise rossz",
      "Cancelálható",
      "Gyorsabb"
    ],
    "h": "f57fc7fb06f260ea1bd7a5391aec7a7f"
  },
  {
    "q": "Mi a HttpInterceptor szerepe?",
    "a": [
      "Routing",
      "HTTP kérés/módosítás",
      "CSS"
    ],
    "h": "659dcf320166a102c7fb7a3b1bacab47"
  },
  {
    "q": "Mire jó egy interceptor?",
    "a": [
      "Auth token",
      "Error handling",
      "Mindkettő"
    ],
    "h": "1989fdaac61d0b0a42dbf88ffc789068"
  },
  {
    "q": "Hogyan regisztráljuk az interceptort?",
    "a": [
      "Component",
      "Provider",
      "Routing"
    ],
    "h": "604e2db5dd8b24f1a04503616e5aff62"
  },
  {
    "q": "Mi az HttpParams?",
    "a": [
      "Body",
      "Query paraméter",
      "Header"
    ],
    "h": "99e9a08b4f0ad33ec6f689f17e475774"
  },
  {
    "q": "Mi a catchError célja?",
    "a": [
      "Stop",
      "Error kezelés",
      "Retry"
    ],
    "h": "9395bcfc8fa8d208bfabf3557f3d7a3c"
  },
  {
    "q": "Mi a retry operator?",
    "a": [
      "Cache",
      "Újrapróbálás",
      "Mapping"
    ],
    "h": "aeb10eb300acedf481548bd7f281de43"
  },
  {
    "q": "Mi az async/await Angularban?",
    "a": [
      "RxJS",
      "Promise kezelés",
      "Routing"
    ],
    "h": "1dd2000f9d43811d722c42522cc808c6"
  },
  {
    "q": "Mikor nem ajánlott async/await?",
    "a": [
      "Egyszerű hívás",
      "Stream kezelésnél",
      "HTTP"
    ],
    "h": "3be8873796762d259f6d20b3de685f7e"
  },
  {
    "q": "Mi a CORS?",
    "a": [
      "Angular hiba",
      "Böngésző biztonság",
      "Backend"
    ],
    "h": "04c07b58a58673c92374ffdbff66aae6"
  },
  {
    "q": "Mi a Route Guard?",
    "a": [
      "Service",
      "Navigáció védelem",
      "CSS"
    ],
    "h": "d137bbf145fe448bb85f2526d5ceb55c"
  },
  {
    "q": "Mi a CanActivate?",
    "a": [
      "Belépés",
      "Kilépés",
      "Betöltés"
    ],
    "h": "20a0eb9fb4f12af87fc9833a8b1a787b"
  },
  {
    "q": "Mi a CanDeactivate?",
    "a": [
      "Kilépés védelem",
      "Auth",
      "Resolver"
    ],
    "h": "8cd5635d45cbe49202ffbb6f29c2ed05"
  },
  {
    "q": "Mi a Resolve guard?",
    "a": [
      "Auth",
      "Adat előtöltés",
      "CSS"
    ],
    "h": "364fb104e9b2fcab0417b4710d718145"
  },
  {
    "q": "Mi a lazy loaded route előnye?",
    "a": [
      "Gyorsabb build",
      "Kisebb initial bundle",
      "Routing egyszerű"
    ],
    "h": "432e8a059d640b68bd89fa39e3558579"
  },
  {
    "q": "Mi az Angular Router esemény?",
    "a": [
      "HTTP",
      "NavigationStart stb.",
      "CSS"
    ],
    "h": "28a1e38bcb7f426d5eff83b9ebd9f951"
  },
  {
    "q": "Mi a router.navigate vs navigateByUrl?",
    "a": [
      "Ugyanaz",
      "Eltérő API",
      "Deprecated"
    ],
    "h": "6d2a4fd8aa9e3ab8ce58457f8406f9b1"
  },
  {
    "q": "Mi a relative navigation?",
    "a": [
      "Abszolút",
      "Aktuális route-hoz képest",
      "Service"
    ],
    "h": "d48214ecb5093bca598fa4b665684615"
  },
  {
    "q": "Mi a fragment?",
    "a": [
      "Hash",
      "# utáni rész",
      "Query"
    ],
    "h": "0c05d4d2c6092d80214df90b0628eb4e"
  },
  {
    "q": "Mi az outlet name?",
    "a": [
      "CSS",
      "Több router-outlet",
      "Service"
    ],
    "h": "a5fe39ea5825b2ce1ba993c4081233d3"
  },
  {
    "q": "Mi a template-driven form előnye?",
    "a": [
      "Kontroll",
      "Egyszerű",
      "Gyors"
    ],
    "h": "4f3bdefd3361e691fb535fb048bcb1e1"
  },
  {
    "q": "Mi a reactive form előnye?",
    "a": [
      "HTML",
      "Programozható",
      "CSS"
    ],
    "h": "f5747520bd8fb1c6d308bfe96cfef9f3"
  },
  {
    "q": "Mi a FormGroup?",
    "a": [
      "Input",
      "Form állapot",
      "Validator"
    ],
    "h": "725621bb71b0403e2b34935222e56860"
  },
  {
    "q": "Mi a FormControl?",
    "a": [
      "Form",
      "Mező",
      "Service"
    ],
    "h": "13dd121ff179cd857f953e38ade7012f"
  },
  {
    "q": "Mi a FormArray?",
    "a": [
      "Lista mező",
      "Service",
      "Routing"
    ],
    "h": "e6027bd0fcd5b01a6ec129d7f9acc5e5"
  },
  {
    "q": "Mi a synchronous validator?",
    "a": [
      "Async",
      "Azonnali validáció",
      "HTTP"
    ],
    "h": "c88343f57870cdcf1fcd0103f788e651"
  },
  {
    "q": "Mi az async validator?",
    "a": [
      "Backend ellenőrzés",
      "CSS",
      "Routing"
    ],
    "h": "2b51ac9498dfa6a7f0c1a566d2cca23d"
  },
  {
    "q": "Hol fut a validator?",
    "a": [
      "Component",
      "FormControl",
      "Service"
    ],
    "h": "d00f7a16182d818e976b4f54d0387eff"
  },
  {
    "q": "Mi a valueChanges?",
    "a": [
      "Observable",
      "Event",
      "Promise"
    ],
    "h": "ab3d97c494653c13cc246de642f331ac"
  },
  {
    "q": "Mi a statusChanges?",
    "a": [
      "State",
      "Validáció állapot",
      "Routing"
    ],
    "h": "d61475759e2e66f689e163f4579390ca"
  },
  {
    "q": "Mi a state management célja?",
    "a": [
      "Routing",
      "Állapot kezelése",
      "CSS"
    ],
    "h": "441fda244c64d56fe1410ac305a73a5a"
  },
  {
    "q": "Mikor kell state management?",
    "a": [
      "Kis app",
      "Komplex állapot",
      "CSS"
    ],
    "h": "40cc3087d60a51e90bb09184add6218e"
  },
  {
    "q": "Mi az NgRx?",
    "a": [
      "UI",
      "Redux alapú state",
      "HTTP"
    ],
    "h": "9a656dc971f61a178d195df117f2b989"
  },
  {
    "q": "Mi az action?",
    "a": [
      "State",
      "Esemény",
      "Reducer"
    ],
    "h": "4900dc7d9380c7191eaffe903fad4ade"
  },
  {
    "q": "Mi a reducer?",
    "a": [
      "State módosítás",
      "HTTP",
      "Routing"
    ],
    "h": "466d45b87ad3461ad38b95c7fa7a0112"
  },
  {
    "q": "Mi a selector?",
    "a": [
      "State lekérdezés",
      "Routing",
      "CSS"
    ],
    "h": "7ba918d01c169a31b91f05e0ad4d40a5"
  },
  {
    "q": "Mi az effect?",
    "a": [
      "Side-effect kezelés",
      "UI",
      "CSS"
    ],
    "h": "023132ab0a213399a4f1b2c2f2e5fa9f"
  },
  {
    "q": "Miért immutable a state?",
    "a": [
      "Gyors",
      "Kiszámítható",
      "RxJS"
    ],
    "h": "47bb8bb38fe3ea877f0f419f56f53fff"
  },
  {
    "q": "Mi a store?",
    "a": [
      "Service",
      "Állapot tár",
      "Component"
    ],
    "h": "45b8f3215f0ea09b378e5090ccabbca5"
  },
  {
    "q": "Mi az entity adapter?",
    "a": [
      "Lista kezelés",
      "Routing",
      "CSS"
    ],
    "h": "d573a54e3beaa3ef06a419b9776e6d93"
  },
  {
    "q": "Mi lassítja az Angular appot?",
    "a": [
      "CSS",
      "Túl sok CD",
      "Routing"
    ],
    "h": "ab4ec4f1bb7d6ac8bf7f2659b7b906bc"
  },
  {
    "q": "Mi a trackBy előnye?",
    "a": [
      "DOM csökkentés",
      "CSS",
      "Routing"
    ],
    "h": "90ee3d607889c2d8616ebbce52b5b010"
  },
  {
    "q": "Mi az AOT compilation?",
    "a": [
      "Runtime",
      "Build idejű fordítás",
      "CSS"
    ],
    "h": "ac5515628d38b328f2111fa076417b52"
  },
  {
    "q": "Mi az Ivy?",
    "a": [
      "Renderer",
      "Angular compiler",
      "CSS"
    ],
    "h": "5d0e105d76373fa7c1d2f57f4aabbbb3"
  },
  {
    "q": "Mi a bundle size csökkentés módja?",
    "a": [
      "Lazy load",
      "CSS",
      "HTML"
    ],
    "h": "d5c3042c6487e83b66a80f21b6f42287"
  },
  {
    "q": "Mi a tree shaking?",
    "a": [
      "Dead code eltávolítás",
      "Routing",
      "HTTP"
    ],
    "h": "34d717dd4bb6f846ad08066a6198e33e"
  },
  {
    "q": "Mi a pure pipe előnye?",
    "a": [
      "Kevesebb futás",
      "CSS",
      "Routing"
    ],
    "h": "158813a726e1ef35e73d6baba8b2c9d1"
  },
  {
    "q": "Mi a change detection stratégia hatása?",
    "a": [
      "Semmi",
      "Teljesítmény",
      "Routing"
    ],
    "h": "cbcfcd42b05e5085fe96a70955674bab"
  },
  {
    "q": "Mi a web worker célja?",
    "a": [
      "UI szál",
      "Háttér feldolgozás",
      "Routing"
    ],
    "h": "922b0e4197b4f39c5ddbe49b6fce04e0"
  },
  {
    "q": "Mi az Angular Universal?",
    "a": [
      "CSR",
      "SSR",
      "CSS"
    ],
    "h": "e687d910be8714949c89b32dca800fbc"
  },
  {
    "q": "Mi a unit teszt Angularban?",
    "a": [
      "E2E",
      "Komponens teszt",
      "Build"
    ],
    "h": "09e281e41eda984f7d55f35694ca057d"
  },
  {
    "q": "Melyik keretrendszer a default?",
    "a": [
      "Jasmine",
      "Mocha",
      "Jest"
    ],
    "h": "5adca37777a1f651f7d983a7d55eb2ae"
  },
  {
    "q": "Mi a TestBed?",
    "a": [
      "Service",
      "Teszt környezet",
      "Routing"
    ],
    "h": "1daf50ff4be62d91fbb485a54b1d9be7"
  },
  {
    "q": "Mi a mockolás célja?",
    "a": [
      "Gyorsítás",
      "Izoláció",
      "CSS"
    ],
    "h": "f7bd227b9a57b6b56b1e0b328c50dca3"
  },
  {
    "q": "Mi a spyOn?",
    "a": [
      "Mock",
      "Metódus figyelés",
      "CSS"
    ],
    "h": "cec3e943b0ed8a696bf5d0ae0386abc7"
  },
  {
    "q": "Mi az E2E teszt?",
    "a": [
      "Unit",
      "Felhasználói flow",
      "Service"
    ],
    "h": "5e16587b5eaa6212cf9d6ca1f8b7cbb0"
  },
  {
    "q": "Mi volt a Protractor?",
    "a": [
      "E2E",
      "Deprecated tool",
      "CSS"
    ],
    "h": "5e2e7e8b19216904538c55ccf564ea1f"
  },
  {
    "q": "Mi a Cypress előnye?",
    "a": [
      "Stabil",
      "Gyors",
      "Mindkettő"
    ],
    "h": "f8ebb297d3ceb305cedea642987ca556"
  },
  {
    "q": "Mi a linting szerepe?",
    "a": [
      "CSS",
      "Kód minőség",
      "Routing"
    ],
    "h": "a0b7b77e2584787393cdd08c96cad6e9"
  },
  {
    "q": "Mi a best practice Angularban?",
    "a": [
      "Nagy component",
      "Separation of concerns",
      "CSS"
    ],
    "h": "849676cfb55543de01c978b9f2286767"
  }
];