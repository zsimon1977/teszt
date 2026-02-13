window.QUESTION_POOL = [
  {
    "q": "Mi a HashMap átlagos get() időkomplexitása?",
    "a": [
      "O(1)",
      "O(log n)",
      "O(n)"
    ],
    "h": "f0347fa24b09d629426536776380c203"
  },
  {
    "q": "Miért kell az equals() és hashCode() együtt?",
    "a": [
      "GC miatt",
      "Hash alapú lookup miatt",
      "Rendezés miatt"
    ],
    "h": "ec9a91b16b359013e65912485ba08d0c"
  },
  {
    "q": "Mi történik, ha equals() van, de hashCode() nincs felülírva?",
    "a": [
      "Fordítási hiba",
      "Hibás működés HashMap-ben",
      "Semmi"
    ],
    "h": "e777bc2d8f6ce7c744ff2c1f996739a4"
  },
  {
    "q": "Mi a LinkedHashMap fő előnye?",
    "a": [
      "Gyorsabb",
      "Beszúrási sorrend megtartása",
      "Thread-safe"
    ],
    "h": "7bf21d4cad6b2da00a59ff14fd217e2b"
  },
  {
    "q": "Mi a TreeMap alapja?",
    "a": [
      "Hash",
      "Red-Black Tree",
      "Heap"
    ],
    "h": "365d6ef676ec1f8f0eb291fff1138c49"
  },
  {
    "q": "Mi a Set legfontosabb tulajdonsága?",
    "a": [
      "Indexelt",
      "Egyedi elemek",
      "Rendezett"
    ],
    "h": "b3c2b44fa3f2866e5235cd7ec8ded136"
  },
  {
    "q": "Mi a ConcurrentHashMap célja?",
    "a": [
      "Rendezés",
      "Thread-safe map",
      "Gyors GC"
    ],
    "h": "9767188437d968dea6acfa604c8b1f44"
  },
  {
    "q": "Mi a CopyOnWriteArrayList hátránya?",
    "a": [
      "Olvasás lassú",
      "Írás költséges",
      "Nem thread-safe"
    ],
    "h": "cbb54ca3fa6612231875036dba08246a"
  },
  {
    "q": "Mi a fail-fast iterator?",
    "a": [
      "Másolaton dolgozik",
      "Concurrent módosításra kivételt dob",
      "Thread-safe"
    ],
    "h": "efe21e84caccde1769e830a5e0cc9256"
  },
  {
    "q": "Mi a fail-safe iterator?",
    "a": [
      "Lockol",
      "Másolaton iterál",
      "Exception-t dob"
    ],
    "h": "21eec834f9716b93b8e60fe05cbbbaa6"
  },
  {
    "q": "Mi az immutable objektum egyik fő előnye?",
    "a": [
      "Gyorsabb",
      "Thread-safe",
      "Kevesebb memória"
    ],
    "h": "a4238751c9e63984016a48cdb9fc1978"
  },
  {
    "q": "Miért szükséges defensive copy immutable objektumoknál?",
    "a": [
      "GC",
      "Belső állapot védelme",
      "Thread"
    ],
    "h": "26efa45b83d700fda73fe555b39a35e0"
  },
  {
    "q": "Mi a shallow copy?",
    "a": [
      "Teljes másolat",
      "Referencia másolat",
      "Immutable"
    ],
    "h": "00c9cb8e2e791d00faff782f1f10ddaa"
  },
  {
    "q": "Mi a deep copy?",
    "a": [
      "Referencia másolat",
      "Teljes objektum másolat",
      "GC"
    ],
    "h": "b8d17313132691d1e67f45fff91eb0e8"
  },
  {
    "q": "Miért veszélyes az instanceof túlhasználata?",
    "a": [
      "GC",
      "Rosszul tervezett OOP",
      "Thread"
    ],
    "h": "ba4961f0cb2a42406b03023280f6add7"
  },
  {
    "q": "Miért hasznos az @Override annotáció?",
    "a": [
      "Gyorsít",
      "Fordítási védelem",
      "GC"
    ],
    "h": "e531feee672020b72c6fe5b7a9f3a62f"
  },
  {
    "q": "Mi a covariant return type?",
    "a": [
      "Szélesebb típus",
      "Szűkebb visszatérési típus",
      "Thread"
    ],
    "h": "c6424b7b7bb2b3a760bfd88f540bc778"
  },
  {
    "q": "Mi történhet equals() szerződés megsértésekor?",
    "a": [
      "GC",
      "Kollekció hibák",
      "Thread deadlock"
    ],
    "h": "6b44890166f287e108d8dc349af10cfd"
  },
  {
    "q": "Mi a composition előnye inheritance-szel szemben?",
    "a": [
      "Gyorsabb",
      "Rugalmasabb",
      "Thread-safe"
    ],
    "h": "abf7cda4f3eab78b8512305fb8c17c2b"
  },
  {
    "q": "Mit ír le az LSP (Liskov Substitution Principle)?",
    "a": [
      "Típuscsere szabály",
      "Öröklési szabály",
      "Encapsulation"
    ],
    "h": "10760534e3dc4376336e457d7e111e54"
  },
  {
    "q": "Mi a checked exception?",
    "a": [
      "Runtime",
      "Fordításkor kötelező kezelni",
      "Error"
    ],
    "h": "c45eb90887cd5c73e085a7c7a2682c98"
  },
  {
    "q": "Mi a RuntimeException jellemzője?",
    "a": [
      "Checked",
      "Unchecked",
      "Error"
    ],
    "h": "aa79899c100a0508e4e41edd4ab2f21c"
  },
  {
    "q": "Miért kerülendő a catch(Exception e)?",
    "a": [
      "GC",
      "Eltakarja a konkrét hibákat",
      "Thread"
    ],
    "h": "6583fd9e62898ff51feb3617d09aa248"
  },
  {
    "q": "Mi a try-with-resources fő előnye?",
    "a": [
      "Gyorsabb",
      "Automatikus erőforrás lezárás",
      "Thread-safe"
    ],
    "h": "e439c99e1861e9a2d24099e3a65b384b"
  },
  {
    "q": "Mi történik, ha finally blokkban return van?",
    "a": [
      "Felülírja az előző return-t",
      "Nem fut",
      "Fordítási hiba"
    ],
    "h": "1e2baad8818c0f29dff5b1139211bcdf"
  },
  {
    "q": "Mi a suppressed exception?",
    "a": [
      "Elveszik",
      "Eltárolódik try-with-resources esetén",
      "Thread"
    ],
    "h": "6a147ad79bbf6ab632afaa55de80aa8e"
  },
  {
    "q": "Miért nem ajánlott kivételt használni flow control-ra?",
    "a": [
      "GC",
      "Teljesítmény okok",
      "Thread"
    ],
    "h": "009eae5baf4b2ef65e41e17e54b05233"
  },
  {
    "q": "Mi az egyedi (custom) exception előnye?",
    "a": [
      "Gyorsabb",
      "Jelentéssel bíró hibák",
      "Thread-safe"
    ],
    "h": "87086bfb6024c2a19d834911a298ed47"
  },
  {
    "q": "Mi a stack trace előállításának költsége?",
    "a": [
      "CPU",
      "Memória",
      "Mindkettő"
    ],
    "h": "3f7b787c625d42458bd5a7cbd5920c62"
  },
  {
    "q": "Miért rossz az üres catch blokk?",
    "a": [
      "GC",
      "Hibák elnyelése",
      "Thread"
    ],
    "h": "a9e77bee65eb4143143538ddc16c3580"
  },
  {
    "q": "Miért mondjuk, hogy a stream lazy?",
    "a": [
      "Azonnal fut",
      "Terminális műveletig nem hajtódik végre",
      "Thread-függő"
    ],
    "h": "1cf237d36a991cc2d79d85b7b9a0e35f"
  },
  {
    "q": "Mi a map() művelet?",
    "a": [
      "Szűrés",
      "Átalakítás",
      "Gyűjtés"
    ],
    "h": "527d5524a49dcff90e709e8a9a57d45a"
  },
  {
    "q": "Mi a filter() célja?",
    "a": [
      "Átalakít",
      "Szűr",
      "Aggregál"
    ],
    "h": "9a3fbb8bf78d6280875bfaa571170416"
  },
  {
    "q": "Mi a collect()?",
    "a": [
      "Köztes",
      "Terminális",
      "Thread"
    ],
    "h": "454721b3881b86f1b02d83f6c9f4788d"
  },
  {
    "q": "Mi a reduce() szerepe?",
    "a": [
      "Rendez",
      "Aggregál",
      "Szűr"
    ],
    "h": "c477a5270e783c178ea2fff7887a570b"
  },
  {
    "q": "Miért veszélyes mutable state stream-ben?",
    "a": [
      "GC",
      "Race condition",
      "Deadlock"
    ],
    "h": "11fadb067d7caa4222be600ff1cb6b67"
  },
  {
    "q": "Mi történik parallelStream használatakor?",
    "a": [
      "Új threadek",
      "ForkJoinPool használata",
      "ExecutorService"
    ],
    "h": "1f21104eea0e1c1036f399b978559b98"
  },
  {
    "q": "Mi a forEachOrdered célja?",
    "a": [
      "Gyorsabb",
      "Sorrend megtartása",
      "Thread-safe"
    ],
    "h": "869dc03a98d04abd5ba13a5be0048a9e"
  },
  {
    "q": "Mi a short-circuit művelet?",
    "a": [
      "Teljes bejárás",
      "Korai kilépés",
      "Thread"
    ],
    "h": "d56c2903a2d7547b74bf99d4f55a432d"
  },
  {
    "q": "Mi az Optional célja?",
    "a": [
      "Gyorsítás",
      "NullPointerException elkerülése",
      "Thread"
    ],
    "h": "63202538239b470f872b5b2b1f340de4"
  },
  {
    "q": "Mi a synchronized fő célja?",
    "a": [
      "Gyorsítás",
      "Thread safety",
      "GC"
    ],
    "h": "1c9fb76d581b85924256e2a038fd6500"
  },
  {
    "q": "Mi a monitor lock?",
    "a": [
      "CPU lock",
      "Objektumhoz tartozó lock",
      "Thread"
    ],
    "h": "9f14e79cfaca0911345d059d2429b35a"
  },
  {
    "q": "Mi a race condition?",
    "a": [
      "Deadlock",
      "Párhuzamos adatütközés",
      "GC"
    ],
    "h": "48c45341e0fdcb3a16ba182266a6274f"
  },
  {
    "q": "Mi a volatile fő hatása?",
    "a": [
      "Atomicitás",
      "Visibility biztosítása",
      "Lockolás"
    ],
    "h": "01ded27bf2def85fa9c0e794bad512b5"
  },
  {
    "q": "Mit jelent a happens-before kapcsolat?",
    "a": [
      "Ordering",
      "Láthatósági szabály",
      "GC"
    ],
    "h": "a62195ae021ac97e642f6dbc1520214a"
  },
  {
    "q": "Mi a ThreadLocal célja?",
    "a": [
      "Globális változó",
      "Thread-specifikus adat",
      "GC"
    ],
    "h": "2827720f308594f41a76f0faff78f127"
  },
  {
    "q": "Mi a deadlock?",
    "a": [
      "CPU túlterhelés",
      "Kölcsönös lock várakozás",
      "Starvation"
    ],
    "h": "ae3d0ea8c38925598e42f64f0f28e190"
  },
  {
    "q": "Mi a starvation?",
    "a": [
      "Deadlock",
      "Thread nem jut erőforráshoz",
      "GC"
    ],
    "h": "b15643808dcbb26c5dbe45d02ee655b4"
  },
  {
    "q": "Mi a Future.get() hátránya?",
    "a": [
      "Nem fut",
      "Blokkoló hívás",
      "Exception"
    ],
    "h": "1de89d500d1ccdea900b8d0fa488e5e5"
  },
  {
    "q": "Mi a ExecutorService célja?",
    "a": [
      "Thread pool kezelés",
      "GC",
      "Lock"
    ],
    "h": "5aa98fe8b524cd59f6b029c7638ac1ad"
  },
  {
    "q": "Mi a heap szerepe?",
    "a": [
      "Stack",
      "Objektumok tárolása",
      "Thread memória"
    ],
    "h": "c4c9897abbd72def255c250e06341909"
  },
  {
    "q": "Mi a stack szerepe?",
    "a": [
      "Objektum tárolás",
      "Metódus hívások",
      "Class metadata"
    ],
    "h": "cffa3f2a738bea0e41f3f5ec6608a7ef"
  },
  {
    "q": "Mi az OutOfMemoryError?",
    "a": [
      "Exception",
      "Memória kimerülés",
      "Figyelmeztetés"
    ],
    "h": "fa59b15c4dfb6d1202dae7c7d97442c5"
  },
  {
    "q": "Mi a GC fő célja?",
    "a": [
      "Gyorsítás",
      "Memória felszabadítás",
      "Thread leállítás"
    ],
    "h": "f1b0e8b62e505840751dd74d9f820533"
  },
  {
    "q": "Mit jelent a Stop-The-World?",
    "a": [
      "CPU pause",
      "Alkalmazás threadek megállnak",
      "Heap pause"
    ],
    "h": "24952630f3b6b9de3d6edb281f7f4f43"
  },
  {
    "q": "Mi a classloader feladata?",
    "a": [
      "Thread",
      "Osztályok betöltése",
      "GC"
    ],
    "h": "38aff3ecbdc505525305642a6b7f389a"
  },
  {
    "q": "Mi a Metaspace?",
    "a": [
      "Heap",
      "Class metadata",
      "Stack"
    ],
    "h": "2bc182ded66bc5c258a0f91981278f94"
  },
  {
    "q": "Mi a bytecode?",
    "a": [
      "Forráskód",
      "JVM által futtatott kód",
      "Gépi kód"
    ],
    "h": "e3e6aa0c30bb9cd38b22c9168be55f96"
  },
  {
    "q": "Mi a JIT compiler célja?",
    "a": [
      "Fordítás",
      "Runtime optimalizálás",
      "GC"
    ],
    "h": "f7876129563ec882607f8a8d9b674c1e"
  },
  {
    "q": "Mi a warm-up fázis jelentősége?",
    "a": [
      "GC",
      "JIT optimalizálás",
      "Thread start"
    ],
    "h": "8839042bdd9541bac430b7ac7895f7b2"
  },
  {
    "q": "Mi a Spring Bean?",
    "a": [
      "Osztály",
      "Spring által kezelt objektum",
      "Thread"
    ],
    "h": "59c00fa59bf94dfa9f6c45826a8d28d2"
  },
  {
    "q": "Mi a default bean scope?",
    "a": [
      "prototype",
      "singleton",
      "request"
    ],
    "h": "dba14014d8a56ce65640a5c31ee9d39d"
  },
  {
    "q": "Mi a dependency injection lényege?",
    "a": [
      "Új példány",
      "Függőség beadása",
      "GC"
    ],
    "h": "291a892f72f3413ce7466fe7cb93df2c"
  },
  {
    "q": "Mi a @Autowired szerepe?",
    "a": [
      "GC",
      "Bean injektálás",
      "Thread"
    ],
    "h": "38f82351127e75c04e28a2c822013173"
  },
  {
    "q": "Mi a @Component annotáció?",
    "a": [
      "Konfiguráció",
      "Bean jelölés",
      "Thread"
    ],
    "h": "5211dbf6e5b5b61ca5ccb7804152b520"
  },
  {
    "q": "Mi a @Configuration szerepe?",
    "a": [
      "Bean",
      "Konfigurációs osztály",
      "Thread"
    ],
    "h": "4e7c936b5d4a720f81ca454defa9fbe0"
  },
  {
    "q": "Mi a @Bean annotáció?",
    "a": [
      "Osztály",
      "Bean factory metódus",
      "Thread"
    ],
    "h": "583d5cd4eadcaee1972d7ca3070b3b55"
  },
  {
    "q": "Mi a @Profile célja?",
    "a": [
      "GC",
      "Környezeti feltétel",
      "Thread"
    ],
    "h": "19cd390938f94dbda2db5e11bc8f50b5"
  },
  {
    "q": "Mi a @Value annotáció?",
    "a": [
      "Inject",
      "Konfiguráció érték beolvasás",
      "Thread"
    ],
    "h": "ba49d6642f247fd1344915bfe2e89d01"
  },
  {
    "q": "Mi a @Primary szerepe?",
    "a": [
      "GC",
      "Preferált bean kijelölése",
      "Thread"
    ],
    "h": "487370731e404ae7a2d806c64288d690"
  },
  {
    "q": "Mi a @Transactional célja?",
    "a": [
      "GC",
      "Tranzakció kezelés",
      "Thread"
    ],
    "h": "bdbfd9d605eb3a2b04bdc0c0b04c0844"
  },
  {
    "q": "Mit jelent az ACID?",
    "a": [
      "Cache elvek",
      "Tranzakciós tulajdonságok",
      "GC"
    ],
    "h": "3071c327d4e57a3cb300e42f01d42a9a"
  },
  {
    "q": "Mi a rollback?",
    "a": [
      "Commit",
      "Visszagörgetés",
      "Lock"
    ],
    "h": "1617732a553461ff0ea15df2155e22bb"
  },
  {
    "q": "Mi a commit?",
    "a": [
      "Visszavon",
      "Véglegesít",
      "Thread"
    ],
    "h": "b7ea3bbdc42cb1c2b61e75c06feb27b7"
  },
  {
    "q": "Mi a dirty read?",
    "a": [
      "Olvasás",
      "Nem commitált adat olvasása",
      "GC"
    ],
    "h": "7133c28b3c27dfeab6a01de0f2042165"
  },
  {
    "q": "Mi az isolation szintek célja?",
    "a": [
      "GC",
      "Párhuzamos tranzakciók kezelése",
      "Thread"
    ],
    "h": "79f69b91e91759b8060222f21e126d6c"
  },
  {
    "q": "Mi az alapértelmezett isolation szint?",
    "a": [
      "READ_UNCOMMITTED",
      "READ_COMMITTED",
      "SERIALIZABLE"
    ],
    "h": "27621878d59a19cbf425b2e268486f98"
  },
  {
    "q": "Mi az N+1 probléma?",
    "a": [
      "GC",
      "Sok felesleges SQL lekérdezés",
      "Thread"
    ],
    "h": "a0e8aade2f656fcb75dd21c8fb70fe01"
  },
  {
    "q": "Mi a lazy loading?",
    "a": [
      "Azonnali",
      "Késleltetett betöltés",
      "Thread"
    ],
    "h": "9de0f6269ad010005286844f134e6bd0"
  },
  {
    "q": "Mi az eager loading?",
    "a": [
      "Késleltetett",
      "Azonnali betöltés",
      "Thread"
    ],
    "h": "ca60c1be7b8c0efb3196324027cf181b"
  },
  {
    "q": "Mi a REST?",
    "a": [
      "Protokoll",
      "Architektúra stílus",
      "Framework"
    ],
    "h": "dbdbcb515391a8682e68e9b52dbc2783"
  },
  {
    "q": "Mi a stateless szerver előnye?",
    "a": [
      "Gyors",
      "Jobban skálázható",
      "Thread-safe"
    ],
    "h": "e1f6fbb203cf4777779ca2ea19538c9d"
  },
  {
    "q": "Mi a DTO célja?",
    "a": [
      "GC",
      "Adatok továbbítása",
      "Thread"
    ],
    "h": "269eda50b306fe35239ac69061cad47a"
  },
  {
    "q": "Mi a mapper szerepe?",
    "a": [
      "GC",
      "Objektum átalakítás",
      "Thread"
    ],
    "h": "e2b1c89745b00af45e4c5d103f4e56d1"
  },
  {
    "q": "Mi az idempotens művelet?",
    "a": [
      "Egyszer fut",
      "Azonos eredmény többször",
      "Rollback"
    ],
    "h": "a4782037b2c3b080206e45ce68816eec"
  },
  {
    "q": "Mi a pagination célja?",
    "a": [
      "GC",
      "Nagy adathalmaz darabolása",
      "Thread"
    ],
    "h": "d234019f6c78af4c8505102c1115a384"
  },
  {
    "q": "Mi a cache-elés fő előnye?",
    "a": [
      "GC",
      "Teljesítmény növelés",
      "Thread"
    ],
    "h": "eb51bac06ba991ab8cb23befc23c63be"
  },
  {
    "q": "Mi a HTTP GET jellemzője?",
    "a": [
      "Állapotot módosít",
      "Idempotens",
      "Nem cache-elhető"
    ],
    "h": "b8437e2782d2fbde488d57b67338e0f3"
  },
  {
    "q": "Mi a HTTP POST jellemzője?",
    "a": [
      "Idempotens",
      "Állapotot módosít",
      "Cache"
    ],
    "h": "1901254ff2c6d51374618ad6b3f76426"
  },
  {
    "q": "Mi a logolás elsődleges célja?",
    "a": [
      "GC",
      "Diagnosztika",
      "Thread"
    ],
    "h": "c5813330f230b61c49cbaa959d4c6aaf"
  }
];