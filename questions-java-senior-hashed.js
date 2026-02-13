window.QUESTION_POOL = [
  {
    "q": "Mi a Java Memory Model (JMM) célja?",
    "a": [
      "GC optimalizálás",
      "Threadek közti láthatóság és ordering szabályozása",
      "Heap méret kezelése"
    ],
    "h": "77dc4f6d95c3115dfa8d589c0096114d"
  },
  {
    "q": "Mit jelent a happens-before kapcsolat?",
    "a": [
      "Lock sorrend",
      "Láthatósági garancia műveletek között",
      "Class betöltési sorrend"
    ],
    "h": "a62195ae021ac97e642f6dbc1520214a"
  },
  {
    "q": "Mit NEM garantál a volatile?",
    "a": [
      "Visibility",
      "Atomicitás",
      "Ordering"
    ],
    "h": "edc2ea72a58ea1edb30f55c7e6c4c32a"
  },
  {
    "q": "Mire NEM alkalmas önmagában a volatile?",
    "a": [
      "Visibility",
      "Atomic műveletek",
      "Ordering"
    ],
    "h": "8a71411973ff763db92aefe990f4e592"
  },
  {
    "q": "Mi történik synchronized blokk belépésekor?",
    "a": [
      "GC fut",
      "Memory barrier kerül be",
      "Thread priority változik"
    ],
    "h": "4013687b8c23c7596f1c473d85704077"
  },
  {
    "q": "Mi a memory visibility probléma oka?",
    "a": [
      "GC",
      "CPU cache incoherencia",
      "Heap fragmentáció"
    ],
    "h": "37cfa5640dc27ada042b6c34d79c03a1"
  },
  {
    "q": "Mi az instruction reordering?",
    "a": [
      "Fordítási hiba",
      "CPU/JIT optimalizálás",
      "GC algoritmus"
    ],
    "h": "38579d4cee7bb87bdcb9fbb5182fb7f1"
  },
  {
    "q": "Mi a stack frame tartalma?",
    "a": [
      "Objektumok",
      "Lokális változók és operand stack",
      "Class metadata"
    ],
    "h": "a91d18ae490f2e346709486e236268d1"
  },
  {
    "q": "Mi a safepoint?",
    "a": [
      "Thread váltási pont",
      "Olyan pont, ahol a JVM megállíthatja a threadeket",
      "GC thread"
    ],
    "h": "5011018a7716a96188f5a52dad78a3bc"
  },
  {
    "q": "Mi az escape analysis célja?",
    "a": [
      "Lock eltávolítás",
      "Stack allocation lehetősége",
      "Inlining"
    ],
    "h": "a5ed65ffddb9600776ddbcfc5bf0e799"
  },
  {
    "q": "Mi a Stop-The-World GC?",
    "a": [
      "Heap tisztítás",
      "Minden alkalmazás thread leáll",
      "CPU pause"
    ],
    "h": "82b46a4d480e092a75316bb2299bb162"
  },
  {
    "q": "Mi a Young Generation fő célja?",
    "a": [
      "Hosszú életű objektumok",
      "Rövid életű objektumok kezelése",
      "Class metadata"
    ],
    "h": "0d75077c2816a618d97a5e91a094f9ba"
  },
  {
    "q": "Mi a Survivor space szerepe?",
    "a": [
      "Objektum tárolás",
      "Objektumok életkorának mérése",
      "Fragmentáció csökkentés"
    ],
    "h": "115dee48197128f059a0e061c2ae9d09"
  },
  {
    "q": "Mi az Old Generation jellemzője?",
    "a": [
      "Gyakori GC",
      "Hosszú életű objektumok",
      "Thread stack"
    ],
    "h": "52c544ccd240a05b953f07c24a10f881"
  },
  {
    "q": "Mi a Full GC hatása?",
    "a": [
      "Csak young GC",
      "Teljes heap scan és hosszú pause",
      "Csak metadata tisztítás"
    ],
    "h": "ba30ce46ae0971aa4a4d297e613bfd13"
  },
  {
    "q": "Mi a CMS GC fő célja?",
    "a": [
      "Max throughput",
      "Alacsony latency",
      "Single-thread futás"
    ],
    "h": "62604ab9d31a3d9a239732777c396c0c"
  },
  {
    "q": "Mi a G1 GC alapelve?",
    "a": [
      "Generációs only",
      "Region alapú heap",
      "Stack alapú"
    ],
    "h": "5d01faf2b5170f7ccdbb33ab4a9de95f"
  },
  {
    "q": "Mi a GC root?",
    "a": [
      "Heap objektum",
      "Elérhető referenciák kezdőpontja",
      "Class fájl"
    ],
    "h": "df6e7770e26e0f2b421c793c1b99541d"
  },
  {
    "q": "Mi történik memory leak esetén Java-ban?",
    "a": [
      "GC nem fut",
      "Objektumok elérhetőek maradnak",
      "Stack overflow"
    ],
    "h": "6d23fba997847e0a1ec39b930d7da1d5"
  },
  {
    "q": "Miért problémás a finalize() használata?",
    "a": [
      "Gyors",
      "Nem determinisztikus",
      "Thread-safe"
    ],
    "h": "a2e8709fcccdaca4a35bf42960e09204"
  },
  {
    "q": "Mi a HashMap get() átlagos időkomplexitása?",
    "a": [
      "O(1)",
      "O(log n)",
      "O(n)"
    ],
    "h": "522026d9e80ebb70c4539ad1d75bac2e"
  },
  {
    "q": "Mi történik HashMap collision esetén Java 8-tól?",
    "a": [
      "LinkedList marad",
      "Red-Black Tree-re vált",
      "Rehash"
    ],
    "h": "45f7395b53d8866ac952b85972d40184"
  },
  {
    "q": "Mikor alakul át egy bucket fává HashMap-ben?",
    "a": [
      ">=4 elem",
      ">=8 elem",
      ">=16 elem"
    ],
    "h": "2d639c01da003b8cb803a4564bce67c9"
  },
  {
    "q": "Miért fontos az equals() / hashCode() szerződés?",
    "a": [
      "GC",
      "Hash alapú lookup helyessége",
      "Ordering"
    ],
    "h": "1b64d824161c7a453bb205287bf64eb9"
  },
  {
    "q": "Mi a ConcurrentHashMap lock stratégiája Java 8-tól?",
    "a": [
      "Global lock",
      "Segment lock",
      "Finom-granulált lockolás"
    ],
    "h": "f66d9c26346d4b0585a437e0adc697fb"
  },
  {
    "q": "Mi a CopyOnWriteArrayList fő hátránya?",
    "a": [
      "Nem thread-safe",
      "Írási műveletek drágák",
      "Olvasás lassú"
    ],
    "h": "dc526fd301c59226a592e804cec92c05"
  },
  {
    "q": "Mi a TreeMap belső adatstruktúrája?",
    "a": [
      "Hash",
      "Red-Black Tree",
      "B-Tree"
    ],
    "h": "0eaa3d3b5545d45be95db337058416b8"
  },
  {
    "q": "Miért nem thread-safe az ArrayList?",
    "a": [
      "GC",
      "Race condition lehet",
      "Ordering"
    ],
    "h": "3b5af3f563355100bdb24d264a126442"
  },
  {
    "q": "Mi a fail-fast iterator viselkedése?",
    "a": [
      "Thread-safe",
      "Concurrent módosításnál kivételt dob",
      "Másolaton dolgozik"
    ],
    "h": "007c7d010a85ded66671e904a31cff79"
  },
  {
    "q": "Mi a fail-safe iterator jellemzője?",
    "a": [
      "Lockol",
      "Másolaton iterál",
      "Exception-t dob"
    ],
    "h": "82b877776e35e29188f763cfc5a1540e"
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
    "q": "Mi a livelock?",
    "a": [
      "Blokkolás",
      "Aktív, de nincs előrehaladás",
      "GC"
    ],
    "h": "c123f1c39a3521bec989ad4ae66e0e8e"
  },
  {
    "q": "Mi a ForkJoinPool célja?",
    "a": [
      "IO-bound",
      "CPU-bound feladatok",
      "Thread lifecycle"
    ],
    "h": "a72c24a33f12f94c053fd899ffa75566"
  },
  {
    "q": "Mi a work-stealing algoritmus?",
    "a": [
      "Lock csere",
      "Task újraosztás idle threadekhez",
      "GC optimalizálás"
    ],
    "h": "91938433101e37ce89b9d648704a1086"
  },
  {
    "q": "Mi a ThreadLocal fő veszélye?",
    "a": [
      "Deadlock",
      "Memory leak",
      "Race condition"
    ],
    "h": "709807b66dfeef6d78300042dffbf486"
  },
  {
    "q": "Mi a CompletableFuture előnye?",
    "a": [
      "Blokkoló",
      "Aszinkron pipeline",
      "Thread-safe"
    ],
    "h": "e79533998b6834388afef8bc8294bf3c"
  },
  {
    "q": "Mi a Future.get() problémája?",
    "a": [
      "Nem fut",
      "Blokkol",
      "Exception dob"
    ],
    "h": "3bf6c76ff0163b4644e1029a61fcf801"
  },
  {
    "q": "Mi az atomic művelet?",
    "a": [
      "Osztott",
      "Megszakíthatatlan",
      "Thread-local"
    ],
    "h": "d475a38068668e59842acc57d106cf4e"
  },
  {
    "q": "Mi a CAS (Compare-And-Swap)?",
    "a": [
      "Lock",
      "Lock-free atomikus művelet",
      "GC algoritmus"
    ],
    "h": "e815dcea5d7a32577b43f4d5fac3e850"
  },
  {
    "q": "Miért veszélyes side-effect-et használni stream-ben?",
    "a": [
      "GC",
      "Nem determinisztikus eredmény",
      "Fordítási hiba"
    ],
    "h": "af30ecdecc4cdd7ac1d88fa4c27213e3"
  },
  {
    "q": "Mi történik parallelStream esetén?",
    "a": [
      "Új threadek",
      "ForkJoinPool használata",
      "ExecutorService"
    ],
    "h": "df473bb67beb4d5bd186c5eaded0cb09"
  },
  {
    "q": "Mi a stream lazy jellege?",
    "a": [
      "Azonnal fut",
      "Terminális műveletig nem fut",
      "Thread-függő"
    ],
    "h": "276756b8a15f10e58c43e0e550cee5db"
  },
  {
    "q": "Mi a spliterator szerepe?",
    "a": [
      "Iterator",
      "Partícionált bejárás",
      "Thread"
    ],
    "h": "d97c60f65f7d38e7547c848a498ce989"
  },
  {
    "q": "Mi a reduce() tipikus használata?",
    "a": [
      "Szűrés",
      "Aggregálás",
      "Rendezés"
    ],
    "h": "33558c1b38be5159cee37d49447ad83f"
  },
  {
    "q": "Miért nem garantált a sorrend parallelStream-nél?",
    "a": [
      "GC",
      "Thread scheduling",
      "Ordering hiánya"
    ],
    "h": "f3593f7626701593dbea7469a25ce43d"
  },
  {
    "q": "Mi a flatMap() célja?",
    "a": [
      "Rendez",
      "Lapít",
      "Szűr"
    ],
    "h": "6b0932ccfe576f0720a7f77cf2b5ab00"
  },
  {
    "q": "Mi a collector szerepe?",
    "a": [
      "Köztes",
      "Terminális",
      "Thread"
    ],
    "h": "30d81747727b357f2a2f77e7f96c7bae"
  },
  {
    "q": "Mi a boxing/unboxing költsége?",
    "a": [
      "GC",
      "Heap allokáció",
      "CPU lock"
    ],
    "h": "cdf13f3f3a4edf71513846ba101ed751"
  },
  {
    "q": "Miért veszélyes mutable objektum parallel stream-ben?",
    "a": [
      "GC",
      "Race condition",
      "Deadlock"
    ],
    "h": "24fc5cccae8519669eeb06ae3ea8e6d6"
  },
  {
    "q": "Mi a Spring AOP alapja?",
    "a": [
      "Inheritance",
      "Proxy",
      "Bytecode weaving"
    ],
    "h": "9e517f17a2f5c469e977f47b0285fea4"
  },
  {
    "q": "Miért nem működik self-invocation @Transactional esetén?",
    "a": [
      "GC",
      "Proxy megkerülése",
      "Thread"
    ],
    "h": "a4fd83a1c95c61d6492cf708e68e8fdd"
  },
  {
    "q": "Mi a JDK proxy feltétele?",
    "a": [
      "Osztály",
      "Interface megléte",
      "Abstract osztály"
    ],
    "h": "c125fac960bfb675d5a1117b14da0bd9"
  },
  {
    "q": "Mikor használ Spring CGLIB proxyt?",
    "a": [
      "Interface van",
      "Nincs interface",
      "Mindig"
    ],
    "h": "ba91d860701286b64a64236fce8db8b9"
  },
  {
    "q": "Mi az alapértelmezett rollback szabály @Transactional-nál?",
    "a": [
      "Minden exception",
      "RuntimeException",
      "Checked"
    ],
    "h": "e2efa33638abbf38dbcebb17467bf8f0"
  },
  {
    "q": "Mi a propagation REQUIRED jelentése?",
    "a": [
      "Új tranzakció",
      "Meglévőhöz csatlakozik",
      "Független"
    ],
    "h": "de41d308d86ac4aacca30852638c231c"
  },
  {
    "q": "Mi a lazy bean betöltés?",
    "a": [
      "Startup",
      "Első használatkor",
      "GC után"
    ],
    "h": "0a9a7cee37d7c66f184226690361afd2"
  },
  {
    "q": "Mi okozhat circular dependency-t?",
    "a": [
      "GC",
      "Bean graph ciklus",
      "Thread"
    ],
    "h": "c1db1aa2ad7cd57b00cda9d99b02510b"
  },
  {
    "q": "Mi a singleton scope jelentése Spring-ben?",
    "a": [
      "Egy thread",
      "Egy JVM",
      "Egy request"
    ],
    "h": "90277d312f38422c576a8fd36db7046c"
  },
  {
    "q": "Mi a prototype scope?",
    "a": [
      "Egy példány",
      "Minden injection új",
      "Thread-local"
    ],
    "h": "1be2bc305d821f48f9ccc744df8e3353"
  },
  {
    "q": "Mi a false sharing?",
    "a": [
      "GC hiba",
      "Cache line ütközés",
      "Deadlock"
    ],
    "h": "2a61bd1e0c03d7707e49c716873e204f"
  },
  {
    "q": "Mi a CPU cache line?",
    "a": [
      "Memória blokk",
      "Register",
      "Heap region"
    ],
    "h": "e076e056bf803a8d025b83b0e6f63ab0"
  },
  {
    "q": "Mi a branch prediction?",
    "a": [
      "CPU optimalizálás",
      "GC",
      "Thread scheduling"
    ],
    "h": "eb11a9a0302cb3c40576f2bbd9950d60"
  },
  {
    "q": "Mi a boxing overhead oka?",
    "a": [
      "CPU",
      "Heap allokáció",
      "Lock"
    ],
    "h": "549b8ebb1b09be264d780ba3d6364efe"
  },
  {
    "q": "Mi a throughput definíciója?",
    "a": [
      "Latency",
      "Egységnyi idő alatti feldolgozás",
      "GC idő"
    ],
    "h": "5f24f37a7be780ffe88cf0d865ee4bf1"
  },
  {
    "q": "Mi a latency?",
    "a": [
      "Átbocsátás",
      "Válaszidő",
      "Heap méret"
    ],
    "h": "db37d28b1d65ce7b193445369778bcaf"
  },
  {
    "q": "Miért gyorsabb a primitive használata?",
    "a": [
      "Nincs GC",
      "Kevesebb allokáció",
      "Thread-safe"
    ],
    "h": "639379e40ac3109378462979fde6e959"
  },
  {
    "q": "Miért fontos a warm-up mérés előtt?",
    "a": [
      "GC",
      "JIT optimalizáció",
      "Thread start"
    ],
    "h": "5849530108e2c2b6fa5b9a0b84eeefd9"
  },
  {
    "q": "Mi a profiling célja?",
    "a": [
      "GC futtatás",
      "Bottleneck azonosítás",
      "Thread stop"
    ],
    "h": "dacc18ac0fe24c7d580da7bd122deeee"
  },
  {
    "q": "Miért veszélyes a microbenchmark?",
    "a": [
      "Pontatlan mérés",
      "GC crash",
      "Thread deadlock"
    ],
    "h": "1a47a936c18b0a758ac51de9eba0e773"
  },
  {
    "q": "Mi a lock-free algoritmus előnye?",
    "a": [
      "Egyszerű",
      "Jobb skálázhatóság",
      "Determinista"
    ],
    "h": "7ef606d1400cee3cbd310fca1d35b99d"
  },
  {
    "q": "Mi az ABA probléma?",
    "a": [
      "GC",
      "CAS algoritmus hibája",
      "Deadlock"
    ],
    "h": "24297a8a3913193a2e288ebc341fe05c"
  },
  {
    "q": "Mi a spinlock?",
    "a": [
      "Alvó lock",
      "Aktív várakozás",
      "GC"
    ],
    "h": "dac88e1504162c4ea4fb7534d074bebe"
  },
  {
    "q": "Mi a backpressure célja?",
    "a": [
      "CPU",
      "Túlterhelés kezelése",
      "GC"
    ],
    "h": "435a79e90db7963fb503f4c84ccd502a"
  },
  {
    "q": "Mi a reactive programozás lényege?",
    "a": [
      "Thread",
      "Aszinkron adatfolyam",
      "GC"
    ],
    "h": "3b2bb51acfeb70370b0df0f7808d39a8"
  },
  {
    "q": "Mi a scheduler szerepe reactive rendszerekben?",
    "a": [
      "Task ütemezés",
      "GC",
      "Lock"
    ],
    "h": "c98d7d38f1de6228f75e86654d95db17"
  },
  {
    "q": "Mi a VarHandle célja?",
    "a": [
      "Lock",
      "Low-level concurrency API",
      "GC"
    ],
    "h": "10d84218596da9537bdf7736d4ab4562"
  },
  {
    "q": "Mi a sun.misc.Unsafe veszélye?",
    "a": [
      "Thread",
      "JVM crash lehetősége",
      "GC leak"
    ],
    "h": "027e3bce6dc019387781b16e21bc57bf"
  },
  {
    "q": "Miért nehéz helyesen lockolni?",
    "a": [
      "GC",
      "Ordering és deadlock kockázat",
      "Thread"
    ],
    "h": "f67c62e6cfb90dfb8a63a718fe605c9d"
  },
  {
    "q": "Mi a memory fence?",
    "a": [
      "GC",
      "CPU/JVM ordering gát",
      "Thread"
    ],
    "h": "0e3c6d8acb12c1bd1852fb62b1b8b34c"
  },
  {
    "q": "Mi történik OutOfMemoryError után?",
    "a": [
      "Program folytatódik",
      "Instabil állapot",
      "Automatikus restart"
    ],
    "h": "8e807300d03579b04d88fef97700680a"
  },
  {
    "q": "Mi a Metaspace szerepe?",
    "a": [
      "Heap",
      "Class metadata",
      "Stack"
    ],
    "h": "ff1d617bc8fd7181e58589bfe8215d05"
  },
  {
    "q": "Mi a classloader delegáció elve?",
    "a": [
      "Child-first",
      "Parent-first",
      "Random"
    ],
    "h": "75db83b086fad88f474f01168a25cc81"
  },
  {
    "q": "Mi a shaded dependency fő veszélye?",
    "a": [
      "GC",
      "Class conflict",
      "Thread"
    ],
    "h": "b67975658bbbadc1e77cd788d56fb8e1"
  },
  {
    "q": "Mi a fat jar egyik hátránya?",
    "a": [
      "Méret",
      "Class loading",
      "Mindkettő"
    ],
    "h": "3e3a4e33c5cf88e601de6fcf24794deb"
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
    "q": "Mi a eventual consistency?",
    "a": [
      "ACID",
      "Idővel konzisztens állapot",
      "Strong consistency"
    ],
    "h": "1aeab2d32deea9d0a77144e28991afdd"
  },
  {
    "q": "Mi a CAP tétel lényege?",
    "a": [
      "Mindhárom egyszerre",
      "Kettő választható",
      "Egy kötelező"
    ],
    "h": "acc31e76658f6c96e2c7c19270ca8638"
  },
  {
    "q": "Mi a circuit breaker pattern célja?",
    "a": [
      "Retry",
      "Hibák izolálása",
      "Cache"
    ],
    "h": "5dc582cc43b01b5569243f92ce9836bd"
  },
  {
    "q": "Mi a bulkhead pattern lényege?",
    "a": [
      "Thread pool izoláció",
      "GC",
      "Load balancing"
    ],
    "h": "235ce6d9adc106fe1f077fab0362670e"
  }
];