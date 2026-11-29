const PRODUCTS = [
    // ===== CARGA =====
    {
        id: 1,
        c: "Carga",
        n: "Cargador Ugreen Uno 65 W USB-C GaN",
        p: 129900,
        o: 159900,
        r: 4.8,
        v: 312,
        e: "🔌",
        d: "Cargador de pared compacto con tecnología GaN y diseño de robot. Entrega hasta 65 W para laptops, tablets y celulares.",
        imgs: [
            "https://http2.mlstatic.com/D_NQ_NP_2X_656522-CBT94998097760_102025-F-cargador-ugreen-uno-de-65-w-usb-c-nexode-robot-gan-de-3-p.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_806662-MLA119490007435_102026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_879126-MLA120682673339_112026-F.webp"

        ]
    },
    {
        id: 2,
        c: "Carga",
        n: "Cable Ugreen USB-C a USB-C 100 W, 2 metros",
        p: 34900,
        o: 0,
        r: 4.6,
        v: 540,
        e: "🪢",
        d: "Carga rápida de hasta 100 W (20 V / 5 A) con Power Delivery, para laptops, tablets y celulares USB-C. Para la máxima velocidad úsalo con un cargador de 100 W.",
        imgs: [
            "https://http2.mlstatic.com/D_NQ_NP_2X_983395-MLA97353882019_112025-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_849781-MLA97768466246_112025-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_965045-MLA98233414009_112025-F.webp"
        ]
    },
    {
        id: 3,
        c: "Carga",
        n: "Power bank Lummy Yin Master 20.000 mAh 65 W",
        p: 129900,
        o: 199900,
        r: 4.7,
        v: 205,
        e: "🔋",
        d: "Power bank Lummy LPB-07 de 20.000 mAh con salida de 65 W, ideal para cargar dispositivos móviles y otros gadgets de forma rápida y eficiente.",
        imgs: [
            "https://http2.mlstatic.com/D_NQ_NP_2X_695551-MCO120817079451_112026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_727420-MCO119585775824_112026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_707363-MCO119116270776_112026-F.webp"
        ]
    },
    {
        id: 4,
        c: "Carga",
        n: "Cargador Anker Nano USB-C 45 W con pantalla inteligente",
        p: 119900,
        o: 189900,
        r: 4.5,
        v: 231,
        e: "🧲",
        d: "Conector USB-C con pantalla inteligente. Compatible con Apple, Motorola, Samsung, Xiaomi y iPhone 15, 16 y 17.",
        imgs: [
            "https://http2.mlstatic.com/D_NQ_NP_2X_785200-MLA107125815892_022026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_943573-MLA107125490936_022026-F.webp",
            "https://panamericana.vtexassets.com/arquivos/ids/674346-1200-auto?v=639247617649330000&width=1200&height=auto&aspect=true"
        ]
    },
    {
        id: 5,
        c: "Carga",
        n: "Cargador de carro retráctil USB-C dual",
        p: 49900,
        o: 0,
        r: 4.4,
        v: 156,
        e: "🚗",
        d: "Cargador para carro con 2 cables USB-C retráctiles 5 en 1 y pantalla digital.",
        imgs: [
            "https://http2.mlstatic.com/D_NQ_NP_2X_996407-MCO118054663238_102026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_902639-MCO118054750340_102026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_726424-MCO119687656607_102026-F.webp"
        ]
    },
    {
        id: 6,
        c: "Carga",
        n: "Base de carga inalámbrica 3 en 1 Qi, negra",
        p: 30000,
        o: 60000,
        r: 4.6,
        v: 88,
        e: "⚡",
        d: "Carga hasta tres dispositivos al tiempo y sin cables: celular, reloj inteligente y audífonos inalámbricos compatibles con carga inductiva Qi.",
        imgs: [
            "https://http2.mlstatic.com/D_NQ_NP_2X_628993-MLA113660536779_062026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_710874-MLA109374499526_042026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_845435-MLA112494053042_062026-F.webp"
        ]
    },

    // ===== AUDIO =====
    {
        id: 7,
        c: "Audio",
        n: "Audífonos inalámbricos Xiaomi Redmi Buds 8 Lite",
        p: 79000,
        o: 99000,
        r: 4.7,
        v: 421,
        e: "🎧",
        d: "Cancelación de ruido híbrida (ANC) con micrófonos integrados que reduce los ruidos de baja frecuencia, como el metro o el aire acondicionado.",
        imgs: [
            "https://http2.mlstatic.com/D_NQ_NP_2X_626917-MLA102820237908_012026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_758154-MLA103333846897_012026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_789532-MLA102820040716_012026-F.webp"
        ]
    },
    {
        id: 8,
        c: "Audio",
        n: "Parlante JBL Flip 7 Bluetooth azul",
        p: 139900,
        o: 0,
        r: 4.5,
        v: 188,
        e: "🔊",
        d: "Resistente al agua con 12 horas de reproducción.",
        imgs: [
            "https://http2.mlstatic.com/D_NQ_NP_2X_771034-MLA99963131327_112025-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_658416-MLA83276631254_042025-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_679186-MLA83568241899_042025-F.webp"
        ]
    },
    {
        id: 9,
        c: "Audio",
        n: "Audífonos inalámbricos WH-CH720N con cancelación de ruido",
        p: 249000,
        o: 300000,
        r: 4.4,
        v: 377,
        e: "🎵",
        d: "Cancelación de ruido activa, hasta 35 horas de batería, llamadas con claridad y carga rápida para escuchar música sin interrupciones.",
        imgs: [
            "https://http2.mlstatic.com/D_NQ_NP_2X_774264-MLA100048207339_122025-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_756854-MLU75357531343_032024-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_631214-MLA74308322347_012024-F.webp"
        ]
    },
    {
        id: 10,
        c: "Audio",
        n: "Torre de sonido Bluetooth Sonivox VS-SS501 80 W",
        p: 399000,
        o: 0,
        r: 4.6,
        v: 74,
        e: "🔈",
        d: "Parlante de cabina con 80 W de potencia y hasta 8 horas de autonomía. Ideal para interiores y exteriores.",
        imgs: [
            "https://http2.mlstatic.com/D_NQ_NP_2X_666253-MLA119381896653_102026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_962947-MLA99533079654_122025-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_690042-MLA91554742808_092025-F.webp"
        ]
    },
    {
        id: 11,
        c: "Audio",
        n: "Micrófono inalámbrico de solapa Linkon x2",
        p: 69000,
        o: 90000,
        r: 4.7,
        v: 119,
        e: "🎙️",
        d: "Set de 2 micrófonos plug & play con base magnética y sonido 360°. Ligeros y con batería de larga duración para entrevistas, videos y streaming.",
        imgs: [
            "https://http2.mlstatic.com/D_NQ_NP_2X_772390-MLA110043199882_042026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_639680-MLA110043140584_042026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_749306-MLA110042558498_042026-F.webp"
        ]
    },
    {
        id: 12,
        c: "Audio",
        n: "Audífonos deportivos open-ear Olsen Bluetooth 6.0",
        p: 40000,
        o: 60000,
        r: 4.3,
        v: 203,
        e: "🏃",
        d: "Diseño de oído abierto con ajuste tipo clip: escuchas música, podcasts y llamadas sin aislarte del entorno. Ideales para caminar y entrenar.",
        imgs: [
            "https://http2.mlstatic.com/D_NQ_NP_2X_650362-MLA113594035176_072026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_759237-MLA113593506020_072026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_739517-MLA114869461503_072026-F.webp"
        ]
    },

    // ===== ESCRITORIO =====
    {
        id: 13,
        c: "Escritorio",
        n: "Mouse gamer RGB Xtrike Me GM-209W 8000 DPI",
        p: 39000,
        o: 55000,
        r: 4.6,
        v: 267,
        e: "🖱️",
        d: "Resolución de 8000 DPI para movimientos precisos y respuesta rápida, con 6 botones e iluminación RGB.",
        imgs: [
            "https://http2.mlstatic.com/D_NQ_NP_2X_687545-MLA111251799268_052026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_715692-MLU75028396470_032024-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_691089-MLA109746597671_032026-F.webp"
        ]
    },
    {
        id: 14,
        c: "Escritorio",
        n: "Combo gamer 4 en 1 Xtrike Me CMX-415",
        p: 60000,
        o: 80000,
        r: 4.9,
        v: 143,
        e: "⌨️",
        d: "Teclado gamer, mouse gamer, audífonos gamer y mousepad en un solo combo.",
        imgs: [
            "https://http2.mlstatic.com/D_NQ_NP_2X_992467-MLA100002935059_112025-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_735960-MLA113255136875_062026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_848258-MLA112115660094_062026-F.webp"
        ]
    },
    {
        id: 15,
        c: "Escritorio",
        n: "Hub USB-C 8 en 1 multipuerto",
        p: 15000,
        o: 30000,
        r: 4.4,
        v: 96,
        e: "🔀",
        d: "Lector SD y TF, salida de audio y puertos USB 3.0 en un solo hub USB-C.",
        imgs: [
            "https://http2.mlstatic.com/D_NQ_NP_2X_974112-CBT117455414879_092026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_674491-CBT115637966116_092026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_725020-CBT115637879290_092026-F.webp"
        ]
    },
    {
        id: 16,
        c: "Escritorio",
        n: "Base ajustable y plegable para portátil y tablet",
        p: 14900,
        o: 25000,
        r: 4.5,
        v: 174,
        e: "💻",
        d: "Aluminio, ajustable en altura y fácil de guardar. Su estructura estable permite adaptar el ángulo de visión para mayor ergonomía.",
        imgs: [
            "https://http2.mlstatic.com/D_NQ_NP_2X_661367-MCO116003913923_082026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_737202-MCO116004063639_082026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_685209-MCO116004123391_082026-F.webp"
        ]
    },
    {
        id: 17,
        c: "Escritorio",
        n: "Monitor Sat 21,45 pulgadas Full HD IPS Slim",
        p: 399000,
        o: 599000,
        r: 4.6,
        v: 62,
        e: "🖥️",
        d: "Monitor IPS de 21,45 pulgadas con resolución Full HD y tasa de refresco de 100 Hz.",
        imgs: [
            "https://http2.mlstatic.com/D_NQ_NP_2X_793989-MCO116763667407_082026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_739672-MCO115351219874_082026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_891748-MCO116724185037_082026-F.webp"
        ]
    },
    {
        id: 18,
        c: "Escritorio",
        n: "Cámara web Full HD 1080p con autofoco y micrófono",
        p: 39000,
        o: 0,
        r: 4.5,
        v: 258,
        e: "📹",
        d: "Resolución Full HD 1080p (2 millones de píxeles) con colores reales, enfoque automático rápido y alta sensibilidad. Videollamadas fluidas con micrófono integrado.",
        imgs: [
            "https://http2.mlstatic.com/D_NQ_NP_2X_865030-MCO82363355023_022025-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_617799-MCO82363355053_022025-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_892971-MCO82363355123_022025-F.webp"
        ]
    },
    {
        id: 19,
        c: "Escritorio",
        n: "Mousepad XXL",
        p: 44900,
        o: 59900,
        r: 4.7,
        v: 335,
        e: "🗒️",
        d: "90 x 40 cm con base antideslizante y bordes cosidos.",
        imgs: [
            "https://http2.mlstatic.com/D_NQ_NP_2X_762672-MLA99596543902_122025-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_772313-MLA91471521356_092025-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_700541-MLA91471628084_092025-F.webp"
        ]
    },

    // ===== ALMACENAMIENTO =====
    {
        id: 20,
        c: "Almacenamiento",
        n: "Memoria USB-C 128 GB portátil",
        p: 49900,
        o: 59900,
        r: 4.3,
        v: 352,
        e: "💾",
        d: "USB 3.2 con cuerpo metálico y lectura de hasta 150 MB/s.",
        imgs: [
            "https://http2.mlstatic.com/D_NQ_NP_2X_776590-CBT118998618234_112026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_819235-CBT118998090766_112026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_667479-CBT122067634265_112026-F.webp"
        ]
    },
    {
        id: 21,
        c: "Almacenamiento",
        n: "SSD M.2 Adata Legend 860 de 1 TB",
        p: 329900,
        o: 419900,
        r: 4.8,
        v: 129,
        e: "🗄️",
        d: "Lectura y escritura secuencial de 6.000 / 5.000 MB/s: 3 veces más rápido que un SSD PCIe Gen3 estándar y 10 veces más que un SSD SATA. Compacto y resistente a golpes.",
        imgs: [
            "https://http2.mlstatic.com/D_NQ_NP_2X_758217-MLA99502165768_112025-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_609215-MLA82159186637_012025-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_729009-MLA82158940197_012025-F.webp"
        ]
    },
    {
        id: 22,
        c: "Almacenamiento",
        n: "Tarjeta microSD Kingston 256 GB",
        p: 69900,
        o: 0,
        r: 4.6,
        v: 421,
        e: "🗃️",
        d: "Clase 10 U3 con adaptador SD incluido.",
        imgs: [
            "https://http2.mlstatic.com/D_NQ_NP_2X_654048-MLA89376394162_082025-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_682501-MLA89376431980_082025-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_951499-MLA99901221651_112025-F.webp"
        ]
    },
    {
        id: 23,
        c: "Almacenamiento",
        n: "Disco duro externo portátil 320 GB",
        p: 159000,
        o: 200000,
        r: 4.5,
        v: 187,
        e: "📀",
        d: "USB 3.0 con software de respaldo automático.",
        imgs: [
            "https://http2.mlstatic.com/D_NQ_NP_2X_600740-MCO114327599799_072026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_769862-MCO114334936419_072026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_983470-MCO114336774855_072026-F.webp"
        ]
    },
    {
        id: 24,
        c: "Almacenamiento",
        n: "Lector de memorias SD y microSD USB-C 3 en 1",
        p: 35000,
        o: 0,
        r: 4.4,
        v: 98,
        e: "📇",
        d: "Lee SD y microSD al mismo tiempo, con adaptador OTG.",
        imgs: [
            "https://http2.mlstatic.com/D_NQ_NP_2X_883389-MCO110149787045_042026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_784564-MCO109297068614_042026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_752267-MCO110149786785_042026-F.webp"
        ]
    },

    // ===== CELULAR =====
    {
        id: 25,
        c: "Celular",
        n: "Funda para celular con carga magnética",
        p: 20000,
        o: 30000,
        r: 4.4,
        v: 410,
        e: "📱",
        d: "Protección contra caídas y compatible con carga magnética.",
        imgs: [
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNq1n1K9bO6ZXTvn9gOC7kV-6EIg55-9SmkoP38gHilU6M8Y4nWVlCoMWX&s=10",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_4LRcEAM67Gn32T6Q758k8Vw_XDoBDO--4Tj0vvYH-XtcyEWjq4a9kBU&s=10",
            "https://acdn-us.mitiendanube.com/stores/001/174/136/products/86381dc5bdb03ce676c9b1d5161ec048bd511086b90531520d12bf5b034bf50e5055-4ddfc29980e29c144e17640810464490-1024-1024.webp"
        ]
    },
    {
        id: 26,
        c: "Celular",
        n: "Vidrio templado para celular",
        p: 19900,
        o: 0,
        r: 4.5,
        v: 689,
        e: "🛡️",
        d: "Pack de 2 con kit de instalación sin burbujas.",
        imgs: [
            "https://http2.mlstatic.com/D_NQ_NP_2X_888146-MCO117668179112_102026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_666481-MCO119283710735_102026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_810822-MCO119285428999_102026-F.webp"
        ]
    },
    {
        id: 27,
        c: "Celular",
        n: "Soporte magnético para carro",
        p: 29000,
        o: 44900,
        r: 4.5,
        v: 233,
        e: "🚘",
        d: "Fijación firme al tablero con imán de neodimio.",
        imgs: [
            "https://http2.mlstatic.com/D_NQ_NP_2X_747790-MCO113944129386_072026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_926470-MCO95002945025_102025-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_986627-MCO94643653396_102025-F.webp"
        ]
    },
    {
        id: 28,
        c: "Celular",
        n: "Aro de luz LED 26 cm con trípode",
        p: 59900,
        o: 79900,
        r: 4.4,
        v: 301,
        e: "🔆",
        d: "Tres tonos de luz y soporte para celular incluido. Ideal para grabar videos, transmisiones en vivo, maquillaje y procesos estéticos.",
        imgs: [
            "https://http2.mlstatic.com/D_NQ_NP_2X_830170-MLA94801912346_102025-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_696474-MLA93498312953_092025-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_964263-MLA93082431454_092025-F.webp"
        ]
    },
    {
        id: 29,
        c: "Celular",
        n: "DJI Osmo Mobile 8 estabilizador con seguimiento",
        p: 520000,
        o: 950000,
        r: 4.7,
        v: 54,
        e: "🎥",
        d: "Estabilización mecánica de 3 ejes que elimina temblores y vibraciones, para tomas suaves incluso al caminar. Ideal para vloggers, streamers y creadores de contenido.",
        imgs: [
            "https://http2.mlstatic.com/D_NQ_NP_2X_926500-MLA97454553571_112025-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_895906-MLA97455274859_112025-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_729874-MLA97454533495_112025-F.webp"
        ]
    },
    {
        id: 30,
        c: "Celular",
        n: "Smartwatch Redmi Watch 6 Active AMOLED",
        p: 142000,
        o: 170000,
        r: 4.3,
        v: 276,
        e: "⌚",
        d: "Smartwatch liviano y cómodo para el trabajo, los entrenamientos, las caminatas y el seguimiento del sueño.",
        imgs: [
            "https://http2.mlstatic.com/D_NQ_NP_2X_991748-MLA114600598916_082026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_995516-MLA114601010940_082026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_791477-MLA117199512279_092026-F.webp"
        ]
    },

    // ===== GAMING =====
    {
        id: 31,
        c: "Gaming",
        n: "Control con cable USB-C y joystick de efecto Hall",
        p: 70000,
        o: 99000,
        r: 4.7,
        v: 192,
        e: "🎮",
        d: "Joysticks de efecto Hall que evitan la deriva y mantienen la precisión a largo plazo. Plug & play, sin controladores; compatible con PC y Switch. Agarre ergonómico y botones muy sensibles.",
        imgs: [
            "https://http2.mlstatic.com/D_NQ_NP_2X_905155-CBT114507265182_082026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_962765-CBT114507295060_082026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_615707-CBT114506921742_082026-F.webp"
        ]
    },
    {
        id: 32,
        c: "Gaming",
        n: "HyperX Cloud Stinger 2 Core para PS5 y PS4",
        p: 139000,
        o: 200000,
        r: 4.5,
        v: 164,
        e: "👾",
        d: "Audífonos gamer livianos para PlayStation. Se conectan directo al control de PS5 o PS4 con jack de 3,5 mm, sin baterías ni configuraciones.",
        imgs: [
            "https://http2.mlstatic.com/D_NQ_NP_2X_755470-MLA99505492820_112025-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_602047-MLA109631803422_042026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_915093-MLA82146177234_022025-F.webp"
        ]
    },
    {
        id: 33,
        c: "Gaming",
        n: "Teclado mecánico gamer Mofii AK96 retroiluminado",
        p: 119000,
        o: 0,
        r: 4.4,
        v: 138,
        e: "🕹️",
        d: "Teclado mecánico de tamaño completo con conexión USB-C para energía y datos. Conectividad estable para Mac y PC.",
        imgs: [
            "https://http2.mlstatic.com/D_NQ_NP_2X_957400-MCO111153099672_052026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_732423-MCO111153099676_052026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_932655-MCO112156181671_052026-F.webp"
        ]
    },
    {
        id: 34,
        c: "Gaming",
        n: "Mouse gamer HyperX Pulsefire Core",
        p: 79000,
        o: 99000,
        r: 4.6,
        v: 245,
        e: "🎯",
        d: "Mouse RGB cómodo con sensor óptico Pixart 3327, hasta 6200 DPI y seguimiento preciso.",
        imgs: [
            "https://http2.mlstatic.com/D_NQ_NP_2X_939755-MLA95959369245_102025-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_847774-MLA91955696951_092025-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_964728-MLA110507999523_042026-F.webp"
        ]
    },
    {
        id: 35,
        c: "Gaming",
        n: "Capturadora de video HDMI 4K para Xbox, PS4 y PS5",
        p: 119000,
        o: 0,
        r: 4.6,
        v: 47,
        e: "📼",
        d: "Entrada HDMI de hasta 4K y grabación de hasta Full HD a 60 fps por USB 3.0. Perfecta para transmisiones en vivo.",
        imgs: [
            "https://http2.mlstatic.com/D_NQ_NP_2X_833327-MCO72341548853_102023-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_889374-MCO70144771256_062023-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_665717-MCO70166027065_062023-F.webp"
        ]
    },
    {
        id: 36,
        c: "Gaming",
        n: "Base refrigerante gamer con 6 ventiladores y luz RGB",
        p: 59000,
        o: 99900,
        r: 4.4,
        v: 211,
        e: "❄️",
        d: "Usa tu notebook durante largos periodos con una base cooler Link On de 6 ventiladores, pantalla LCD y luz RGB.",
        imgs: [
            "https://http2.mlstatic.com/D_NQ_NP_2X_953837-MCO112633264200_062026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_807091-MCO120805225571_112026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_780951-MCO112633264202_062026-F.webp"
        ]
    },

    // ===== HOGAR INTELIGENTE =====
    {
        id: 37,
        c: "Hogar inteligente",
        n: "Bombillo inteligente WiFi",
        p: 29900,
        o: 0,
        r: 4.5,
        v: 502,
        e: "💡",
        d: "Funciona con Alexa, Google Assistant y la app Lexmana Home. Enciéndelo, apágalo, ajusta el brillo o cambia el color con tu voz o desde el celular.",
        imgs: [
            "https://http2.mlstatic.com/D_NQ_NP_2X_683820-MCO91837976420_092025-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_678720-MCO93188150481_092025-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_747060-MCO92239717475_092025-F.webp"
        ]
    },
    {
        id: 38,
        c: "Hogar inteligente",
        n: "Enchufe inteligente Domótica Superior",
        p: 25000,
        o: 49000,
        r: 4.6,
        v: 318,
        e: "🔌",
        d: "Toma sencilla para automatización del hogar. Tres polos, corriente nominal de 10 A y voltaje de 110 V.",
        imgs: [
            "https://http2.mlstatic.com/D_NQ_NP_2X_830229-MLA82484728253_022025-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_957807-MLA101663598582_122025-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_978633-MLA102167023761_122025-F.webp"
        ]
    },
    {
        id: 39,
        c: "Hogar inteligente",
        n: "Cámara de seguridad TP-Link C200 2 MP",
        p: 129900,
        o: 169900,
        r: 4.5,
        v: 266,
        e: "📷",
        d: "Visión nocturna, audio bidireccional, conexión inalámbrica y sensor de movimiento. Admite almacenamiento de hasta 512 GB.",
        imgs: [
            "https://http2.mlstatic.com/D_NQ_NP_2X_891806-MLA99449025632_112025-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_642165-MLA96099088691_102025-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_867995-MLA96099108351_102025-F.webp"
        ]
    },
    {
        id: 40,
        c: "Hogar inteligente",
        n: "Timbre inteligente OKEY M9 con cámara",
        p: 59000,
        o: 0,
        r: 4.4,
        v: 91,
        e: "🔔",
        d: "Permite ver y atender a quien llega desde el celular. Cámara, micrófono y altavoz integrados para hablar sin abrir la puerta.",
        imgs: [
            "https://http2.mlstatic.com/D_NQ_NP_2X_737301-MCO113734450226_072026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_720992-MCO113735603808_072026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_883932-MCO115026767609_072026-F.webp"
        ]
    },
    {
        id: 41,
        c: "Hogar inteligente",
        n: "Tira LED RGB multicolor 10 m con control",
        p: 19000,
        o: 29000,
        r: 4.5,
        v: 387,
        e: "🌈",
        d: "Cinta de luces LED RGB con adhesivo para fijarla en cualquier superficie. Ideal para dormitorio, sala o estudio.",
        imgs: [
            "https://http2.mlstatic.com/D_NQ_NP_2X_869447-MCO113999220750_072026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_602162-MCO113999395376_072026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_760262-MCO115315308207_072026-F.webp"
        ]
    },

    // ===== REDES =====
    {
        id: 42,
        c: "Redes",
        n: "Router Tenda TX12 Pro AX3000 Wi-Fi 6 doble banda",
        p: 219900,
        o: 269900,
        r: 4.7,
        v: 173,
        e: "📡",
        d: "Wi-Fi 6 de doble banda con hasta 2.976 Mbps, CPU de 1,3 GHz y 5 antenas de alta ganancia. Incluye OFDMA, MU-MIMO, WPA3 y EasyMesh.",
        imgs: [
            "https://http2.mlstatic.com/D_NQ_NP_2X_676035-MLA97347108177_112025-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_912136-MLA115564426346_082026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_752023-MLA115563958814_082026-F.webp"
        ]
    },
    {
        id: 43,
        c: "Redes",
        n: "Repetidor WiFi",
        p: 29000,
        o: 0,
        r: 4.2,
        v: 245,
        e: "📶",
        d: "Amplía la señal en toda la casa en minutos.",
        imgs: [
            "https://http2.mlstatic.com/D_NQ_NP_2X_913993-MCO119042725024_112026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_955699-MCO119042902762_112026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_863572-MCO119042193660_112026-F.webp"
        ]
    },
    {
        id: 44,
        c: "Redes",
        n: "Adaptador USB Wi-Fi 6 Tenda W311MI AX300 nano",
        p: 39900,
        o: 0,
        r: 4.3,
        v: 132,
        e: "🛰️",
        d: "Wi-Fi 6 con velocidad de hasta 286 Mbps. Más velocidad y menor latencia para tu PC o portátil.",
        imgs: [
            "https://http2.mlstatic.com/D_NQ_NP_2X_852008-MLA120468470700_112026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_739831-MLA109016859714_032026-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_763002-MLA109851032233_032026-F.webp"
        ]
    },
    {
        id: 45,
        c: "Redes",
        n: "Cable de red Sisdata Cat 7 plano de 10 metros",
        p: 29900,
        o: 0,
        r: 4.6,
        v: 118,
        e: "🌐",
        d: "Diseñado para 10 Gigabit Ethernet: hasta 600 MHz y 10 Gbps. Donde uses un cable Cat 5 o Cat 6, el Cat 7 rinde mejor.",
        imgs: [
            "https://http2.mlstatic.com/D_NQ_NP_2X_686904-MLA99923172599_112025-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_886935-MLA88392517877_072025-F.webp",
            "https://http2.mlstatic.com/D_NQ_NP_2X_957741-MLA87661510119_072025-F.webp"
        ]
    }
];

/* Configuración */
const SUPPORT_EMAIL = "johancalderonpedraza@gmail.com";
const FREE_SHIPPING_FROM = 150000;
const SHIPPING_COST = 12000;

const WHATSAPP_NUMBER = "573223400282";

"use strict";

/* ---------- Utilidades ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const money = (n) => "$" + n.toLocaleString("es-CO");
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const discount = (p) => (p.o ? Math.round((1 - p.p / p.o) * 100) : 0);
const byId = (id) => PRODUCTS.find((p) => p.id === Number(id));
const pics = (p) => (p.imgs || []).filter(Boolean).slice(0, 6);
const vids = (p) => [].concat(p.video || []).filter(Boolean);
const rating = (p) => `<span class="rating" aria-label="${p.r} de 5">★ ${p.r}<small>(${p.v})</small></span>`;

const ICON = {
    play: '<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>',
    playBig: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>',
    prev: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>',
    next: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>'
};

/* Si una foto no carga, se muestra el emoji del producto */
function imgFail(el) {
    const s = document.createElement("span");
    s.className = "emoji";
    s.textContent = el.dataset.e || "📦";
    el.replaceWith(s);
}
const imgTag = (u, p, extra = "") =>
    `<img ${p.fit ? `style="object-fit:${p.fit}" ` : ""}${extra} src="${esc(u)}" alt="${esc(p.n)}" data-e="${p.e}" loading="lazy" draggable="false" onerror="imgFail(this)">`;
const cover = (p) => (pics(p).length ? imgTag(pics(p)[0], p) : `<span class="emoji">${p.e}</span>`);

/* ---------- Video (YouTube o archivo .mp4/.webm) ---------- */
const ytId = (u) => {
    const m = String(u).match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/);
    return m ? m[1] : null;
};

function videoSlide(u) {
    const id = ytId(u);
    if (id) {
        return `<div class="gslide gslide--video"><iframe data-src="https://www.youtube.com/embed/${id}?rel=0&modestbranding=1&playsinline=1" title="Video del producto" allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>`;
    }
    return `<div class="gslide gslide--video"><video src="${esc(u)}" controls playsinline preload="metadata"></video></div>`;
}

function videoThumb(u) {
    const id = ytId(u);
    return `<span class="thumb__vid">${id ? `<img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy">` : ""}${ICON.playBig}</span>`;
}

function syncVideos(root, idx) {
    $$(".gslide", root).forEach((s, k) => {
        const v = $("video", s);
        const f = $("iframe", s);
        if (v && k !== idx) v.pause();
        if (f) {
            if (k === idx) { if (!f.getAttribute("src")) f.src = f.dataset.src; }
            else f.removeAttribute("src");
        }
    });
}

/* ---------- Carrusel con deslizamiento (táctil y mouse) ---------- */
function Carousel(root, { loop = false, onChange = () => {} } = {}) {
    const track = $("[data-track]", root);
    let i = 0, startX = 0, startY = 0, dx = 0, dragging = false, moved = false, pid = null, block = false;
    const count = () => track.children.length;
    const width = () => root.clientWidth;
    const set = (x, animate) => {
        track.style.transition = animate ? "" : "none";
        track.style.transform = `translate3d(${x}px,0,0)`;
    };

    function go(k, animate = true) {
        const n = count();
        if (!n) return;
        i = loop ? (k + n) % n : Math.max(0, Math.min(n - 1, k));
        set(-i * width(), animate);
        onChange(i, n);
    }

    root.addEventListener("pointerdown", (e) => {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        startX = e.clientX; startY = e.clientY; dx = 0;
        dragging = true; moved = false; pid = e.pointerId;
    });

    root.addEventListener("pointermove", (e) => {
        if (!dragging || e.pointerId !== pid) return;
        dx = e.clientX - startX;
        if (!moved) {
            if (Math.abs(dx) < 8) return;
            if (Math.abs(e.clientY - startY) > Math.abs(dx)) { dragging = false; return; }
            moved = true;
            try { root.setPointerCapture(pid); } catch (_) {}
            root.classList.add("dragging");
        }
        let off = dx;
        if (!loop && ((i === 0 && dx > 0) || (i === count() - 1 && dx < 0))) off = dx / 3;
        set(-i * width() + off, false);
    });

    const end = (e) => {
        if (!dragging || e.pointerId !== pid) return;
        dragging = false;
        root.classList.remove("dragging");
        if (!moved) return;
        const limit = Math.min(60, width() * 0.15);
        if (dx < -limit) go(i + 1); else if (dx > limit) go(i - 1); else go(i);
        block = true;
        setTimeout(() => (block = false), 0);
    };
    root.addEventListener("pointerup", end);
    root.addEventListener("pointercancel", end);

    root.addEventListener("click", (e) => { if (block) { e.stopPropagation(); e.preventDefault(); } }, true);

    const onResize = () => go(i, false);
    window.addEventListener("resize", onResize);

    return {
        go,
        next: () => go(i + 1),
        prev: () => go(i - 1),
        get index() { return i; },
        destroy: () => window.removeEventListener("resize", onResize)
    };
}

/* ---------- WhatsApp ---------- */
const waUrl = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
const openWA = (text) => window.open(waUrl(text), "_blank", "noopener");

/* ---------- Estado ---------- */
const state = { cat: "Todas", q: "", sort: "", cart: {}, shown: 12, key: "" };

try { state.cart = JSON.parse(localStorage.getItem("technology-cart") || "{}"); } catch (e) { state.cart = {}; }
Object.keys(state.cart).forEach((id) => { if (!byId(id)) delete state.cart[id]; });
const persist = () => { try { localStorage.setItem("technology-cart", JSON.stringify(state.cart)); } catch (e) {} };

/* ---------- Catálogo ---------- */
function renderCats() {
    const cats = ["Todas", "Ofertas", ...new Set(PRODUCTS.map((p) => p.c))];
    $("#cats").innerHTML = cats
        .map((c) => `<button data-cat="${c}" ${c === state.cat ? 'aria-current="true"' : ""}>${c}</button>`)
        .join("");
}

function filtered() {
    const list = PRODUCTS.filter((p) => {
        const inCat = state.cat === "Todas" || (state.cat === "Ofertas" ? p.o : p.c === state.cat);
        return inCat && (p.n + " " + p.d + " " + p.c).toLowerCase().includes(state.q);
    });
    const sorts = {
        asc: (a, b) => a.p - b.p,
        desc: (a, b) => b.p - a.p,
        rating: (a, b) => b.r - a.r,
        disc: (a, b) => discount(b) - discount(a)
    };
    if (sorts[state.sort]) list.sort(sorts[state.sort]);
    return list;
}

function card(p, i) {
    return `
    <article class="card reveal" style="--i:${i % 8}" data-open="${p.id}" tabindex="0">
      <div class="card__media">
        ${cover(p)}
        ${p.o ? `<span class="badge">-${discount(p)}%</span>` : ""}
        ${vids(p).length ? `<span class="card__play" title="Incluye video">${ICON.play}</span>` : ""}
      </div>
      <div class="card__body">
        <span class="card__cat">${p.c}</span>
        <h3 class="card__name">${esc(p.n)}</h3>
        ${rating(p)}
        <div class="card__prices">
          <span class="card__price">${money(p.p)}</span>
          ${p.o ? `<span class="card__old">${money(p.o)}</span>` : ""}
        </div>
        <span class="card__cuotas">12 cuotas de ${money(Math.round(p.p / 12))}</span>
        ${p.p >= FREE_SHIPPING_FROM ? '<span class="card__ship">Envío gratis</span>' : ""}
        <button class="btn btn--ghost" data-add="${p.id}">Agregar al carrito</button>
      </div>
    </article>`;
}

function renderGrid() {
    const key = state.cat + "|" + state.q + "|" + state.sort;
    if (key !== state.key) { state.key = key; state.shown = 12; }
    const list = filtered();
    $("#title").textContent = state.cat === "Todas" ? "Todos los productos" : state.cat;
    $("#results").textContent = `${list.length} resultado${list.length === 1 ? "" : "s"}`;
    $("#grid").innerHTML = list.length
        ? list.slice(0, state.shown).map(card).join("")
        : '<p class="empty">No encontramos productos con esa búsqueda. Prueba con otras palabras o cambia de categoría.</p>';
    $("#more").classList.toggle("hidden", list.length <= state.shown);
    observeCards();
}

/* Efecto de aparición al hacer scroll */
const observer = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => {
        entries.forEach((en) => {
            if (en.isIntersecting) { en.target.classList.add("in"); observer.unobserve(en.target); }
        });
    }, { threshold: 0.08 })
    : null;

function observeCards() {
    $$(".reveal:not(.in)").forEach((el) => (observer ? observer.observe(el) : el.classList.add("in")));
}

window.addEventListener("scroll", () => $("#header").classList.toggle("scrolled", window.scrollY > 10), { passive: true });

/* ---------- Detalle con galería de fotos y video ---------- */
let detailCar = null;

function openDetail(id) {
    const p = byId(id);
    if (!p) return;
    const photos = pics(p);
    const videos = vids(p);

    const slides = [
        ...photos.map((u) => `<div class="gslide">${imgTag(u, p)}</div>`),
        ...videos.map(videoSlide)
    ];
    if (!slides.length) slides.push(`<div class="gslide"><span class="emoji">${p.e}</span></div>`);
    const total = slides.length;

    const thumbs = [
        ...photos.map((u) => `<img src="${esc(u)}" alt="" loading="lazy" draggable="false" onerror="this.style.visibility='hidden'">`),
        ...videos.map(videoThumb)
    ];

    $("#detail").innerHTML = `
    <div class="detail">
      <div class="gallery">
        <div class="gallery__stage" id="stage">
          <div class="gallery__track" data-track>${slides.join("")}</div>
          ${total > 1 ? `
            <button class="round-btn gallery__nav gallery__nav--prev" data-nav="-1" aria-label="Anterior">${ICON.prev}</button>
            <button class="round-btn gallery__nav gallery__nav--next" data-nav="1" aria-label="Siguiente">${ICON.next}</button>
            <span class="gallery__count" id="galCount">1 / ${total}</span>` : ""}
        </div>
        ${total > 1 ? `<div class="thumbs" id="thumbs">${thumbs.map((t, k) =>
            `<button class="thumb ${k >= photos.length ? "thumb--video" : ""} ${k === 0 ? "on" : ""}" data-go="${k}" aria-label="${k >= photos.length ? "Ver video" : "Foto " + (k + 1)}">${t}</button>`).join("")}</div>` : ""}
      </div>
      <div class="detail__info">
        <button class="icon-btn" data-close aria-label="Cerrar">×</button>
        <span class="card__cat">${p.c}</span>
        <h3>${esc(p.n)}</h3>
        ${rating(p)}
        <span class="detail__price">${money(p.p)}</span>
        ${p.o ? `<span class="detail__old"><s>${money(p.o)}</s> <b>-${discount(p)}%</b></span>` : ""}
        <span class="card__cuotas">12 cuotas de ${money(Math.round(p.p / 12))} sin interés</span>
        <p class="detail__desc">${esc(p.d)}</p>
        ${p.p >= FREE_SHIPPING_FROM ? '<span class="card__ship">Envío gratis a todo el país</span>' : ""}
        <div class="detail__qty">
          <select id="detailQty" aria-label="Cantidad">${[1, 2, 3, 4, 5].map((n) => `<option>${n}</option>`).join("")}</select>
          <button class="btn" data-add-detail="${p.id}">Agregar al carrito</button>
        </div>
        <button class="btn btn--ghost" data-wa-detail="${p.id}">Comprar por WhatsApp</button>
      </div>
    </div>`;

    $("#detail").showModal();

    const stage = $("#stage");
    detailCar = Carousel(stage, {
        onChange: (i, n) => {
            $$(".thumb").forEach((b, k) => b.classList.toggle("on", k === i));
            const on = $(".thumb.on");
            if (on) on.scrollIntoView({ block: "nearest", inline: "nearest" });
            const c = $("#galCount");
            if (c) c.textContent = `${i + 1} / ${n}`;
            const pv = $('[data-nav="-1"]'), nx = $('[data-nav="1"]');
            if (pv) pv.disabled = i === 0;
            if (nx) nx.disabled = i === n - 1;
            syncVideos(stage, i);
        }
    });
    detailCar.go(0, false);
}

$("#detail").addEventListener("click", (e) => {
    const nav = e.target.closest("[data-nav]");
    if (nav && detailCar) return detailCar.go(detailCar.index + Number(nav.dataset.nav));
    const th = e.target.closest("[data-go]");
    if (th && detailCar) return detailCar.go(Number(th.dataset.go));
    if (e.target === e.currentTarget || e.target.closest("[data-close]")) return e.currentTarget.close();
    const wa = e.target.closest("[data-wa-detail]");
    if (wa) {
        const p = byId(wa.dataset.waDetail), q = Number($("#detailQty").value);
        return openWA(`Hola, me interesa este producto de Technology:\n${p.n}\nCantidad: ${q}\nPrecio: ${money(p.p * q)}`);
    }
    const add = e.target.closest("[data-add-detail]");
    if (add) {
        addToCart(add.dataset.addDetail, Number($("#detailQty").value));
        $("#detail").close();
    }
});

$("#detail").addEventListener("keydown", (e) => {
    if (!detailCar) return;
    if (e.target.matches("select, input, textarea")) return;
    if (e.key === "ArrowRight") detailCar.next();
    if (e.key === "ArrowLeft") detailCar.prev();
});

/* Al cerrar se vacía el contenido: así el video deja de reproducirse */
$("#detail").addEventListener("close", () => {
    if (detailCar) detailCar.destroy();
    detailCar = null;
    $("#detail").innerHTML = "";
});

/* ---------- Carrito ---------- */
function addToCart(id, qty = 1) {
    state.cart[id] = (state.cart[id] || 0) + qty;
    renderCart();
    toast(`Agregado: ${byId(id).n}`);
}

function totals() {
    const subtotal = Object.entries(state.cart).reduce((s, [id, q]) => s + byId(id).p * q, 0);
    const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_COST;
    return { subtotal, shipping, total: subtotal + shipping };
}

function renderCart() {
    const ids = Object.keys(state.cart).filter((id) => state.cart[id] > 0);
    $("#items").innerHTML = ids.length
        ? ids.map((id) => {
            const p = byId(id), q = state.cart[id];
            return `
        <div class="line">
          <div class="line__img">${cover(p)}</div>
          <span class="line__name">${esc(p.n)}</span>
          <span class="line__price">${money(p.p * q)}</span>
          <div class="line__ctrl">
            <button data-dec="${id}" aria-label="Quitar uno">−</button>
            <span>${q}</span>
            <button data-inc="${id}" aria-label="Agregar uno">+</button>
            <button class="rm" data-rm="${id}">Eliminar</button>
          </div>
        </div>`;
        }).join("")
        : '<p class="empty">Tu carrito está vacío.</p>';

    const t = totals();
    $("#subtotal").textContent = money(t.subtotal);
    $("#shipping").textContent = t.shipping ? money(t.shipping) : "Gratis";
    $("#total").textContent = money(t.total);
    $("#formTotal").textContent = money(t.total);
    const n = ids.reduce((s, id) => s + state.cart[id], 0);
    const badge = $("#count");
    if (n > Number(badge.textContent)) { badge.classList.remove("bump"); void badge.offsetWidth; badge.classList.add("bump"); }
    badge.textContent = n;
    $("#checkout").disabled = !ids.length;
    $("#waCart").disabled = !ids.length;
    persist();
}

function showView(v) {
    $("#viewCart").classList.toggle("hidden", v !== "cart");
    $("#viewForm").classList.toggle("hidden", v !== "form");
    $("#viewDone").classList.toggle("hidden", v !== "done");
    $("#cartTitle").textContent = { cart: "Tu carrito", form: "Datos de envío", done: "Compra exitosa" }[v];
}

function toggleCart(open) {
    $("#cart").classList.toggle("open", open);
    $("#scrim").classList.toggle("open", open);
    if (open) showView("cart");
}

let toastTimer;
function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 1800);
}

/* ---------- Eventos ---------- */
$("#cats").addEventListener("click", (e) => {
    const c = e.target.dataset.cat;
    if (!c) return;
    state.cat = c;
    renderCats();
    renderGrid();
});

$("#searchForm").addEventListener("submit", (e) => {
    e.preventDefault();
    state.q = $("#q").value.trim().toLowerCase();
    renderGrid();
    $("#catalog").scrollIntoView({ behavior: "smooth" });
});
$("#q").addEventListener("input", (e) => { state.q = e.target.value.trim().toLowerCase(); renderGrid(); });
$("#more").addEventListener("click", () => { state.shown += 12; renderGrid(); });
$("#sort").addEventListener("change", (e) => { state.sort = e.target.value; renderGrid(); });

$("#heroCta").addEventListener("click", () => {
    state.cat = "Ofertas";
    renderCats();
    renderGrid();
    $("#catalog").scrollIntoView({ behavior: "smooth" });
});

$("#grid").addEventListener("click", (e) => {
    const add = e.target.closest("[data-add]");
    if (add) return addToCart(add.dataset.add);
    const c = e.target.closest("[data-open]");
    if (c) openDetail(c.dataset.open);
});
$("#grid").addEventListener("keydown", (e) => {
    if (e.key !== "Enter" || e.target.closest("button")) return;
    const c = e.target.closest("[data-open]");
    if (c) openDetail(c.dataset.open);
});

$("#items").addEventListener("click", (e) => {
    const d = e.target.dataset;
    if (d.inc) state.cart[d.inc]++;
    if (d.dec) state.cart[d.dec] = Math.max(0, state.cart[d.dec] - 1);
    if (d.rm) delete state.cart[d.rm];
    renderCart();
});

$("#openCart").addEventListener("click", () => toggleCart(true));
$("#closeCart").addEventListener("click", () => toggleCart(false));
$("#scrim").addEventListener("click", () => toggleCart(false));
$("#checkout").addEventListener("click", () => showView("form"));
$("#waCart").addEventListener("click", () => {
    const lines = Object.entries(state.cart).filter(([, q]) => q > 0)
        .map(([id, q]) => `• ${q} x ${byId(id).n} – ${money(byId(id).p * q)}`);
    const t = totals();
    openWA(`Hola, quiero hacer este pedido en Technology:\n${lines.join("\n")}\n\nEnvío: ${t.shipping ? money(t.shipping) : "Gratis"}\nTotal: ${money(t.total)}`);
});
$("#back").addEventListener("click", () => showView("cart"));
$("#newOrder").addEventListener("click", () => toggleCart(false));

$("#orderForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const ref = "TCH-" + Math.floor(100000 + Math.random() * 900000);
    $("#doneMsg").textContent = `Gracias, ${f.get("nombre").split(" ")[0]}. Tu pedido ${ref} por ${money(totals().total)} fue registrado. Enviaremos la confirmación a ${f.get("correo")}.`;
    state.cart = {};
    renderCart();
    e.target.reset();
    showView("done");
});

document.addEventListener("keydown", (e) => { if (e.key === "Escape") toggleCart(false); });

/* ---------- Carrusel de ofertas (hero) ---------- */
function initSlider() {
    const offers = PRODUCTS.filter((p) => p.o).sort((a, b) => discount(b) - discount(a)).slice(0, 6);
    const root = $("#sliderRoot");
    const dots = $("#dots");
    const slider = $("#slider");
    const INTERVAL = 4500;
    let timer = null;

    $("#prev").innerHTML = ICON.prev;
    $("#next").innerHTML = ICON.next;

    $("#sliderTrack").innerHTML = offers.map((p) => `
    <article class="slide" data-open="${p.id}">
      <div class="slide__img"><span class="badge">-${discount(p)}%</span>${cover(p)}</div>
      <div class="slide__info">
        <span class="slide__cat">${p.c}</span>
        <h3 class="slide__name">${esc(p.n)}</h3>
        <span class="slide__old">${money(p.o)}</span>
        <span class="slide__price">${money(p.p)}</span>
        <span class="slide__cuotas">12 cuotas de ${money(Math.round(p.p / 12))}</span>
        <button class="btn" type="button">Ver producto</button>
      </div>
    </article>`).join("");
    dots.innerHTML = offers.map((_, n) => `<button data-go="${n}" aria-label="Oferta ${n + 1}"></button>`).join("");

    const car = Carousel(root, {
        loop: true,
        onChange: (i) => $$("button", dots).forEach((b, k) => b.setAttribute("aria-current", k === i))
    });

    const stop = () => clearInterval(timer);
    const start = () => {
        stop();
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) timer = setInterval(() => car.next(), INTERVAL);
    };

    $("#prev").addEventListener("click", () => { car.prev(); start(); });
    $("#next").addEventListener("click", () => { car.next(); start(); });
    dots.addEventListener("click", (e) => { const n = e.target.dataset.go; if (n !== undefined) { car.go(Number(n)); start(); } });
    root.addEventListener("click", (e) => { const a = e.target.closest("[data-open]"); if (a) openDetail(a.dataset.open); });
    slider.addEventListener("mouseenter", stop);
    slider.addEventListener("mouseleave", start);
    slider.addEventListener("focusin", stop);
    slider.addEventListener("focusout", start);
    slider.addEventListener("pointerdown", stop);
    slider.addEventListener("pointerup", start);

    car.go(0, false);
    start();
}

/* ---------- Soporte por correo ---------- */
function supportLinks() {
    const f = new FormData($("#supportForm"));
    const subject = encodeURIComponent("Soporte Technology");
    const body = encodeURIComponent(`Hola, soy ${f.get("nombre")}.\n\n${f.get("mensaje")}`);
    return {
        gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${SUPPORT_EMAIL}&su=${subject}&body=${body}`,
        app: `mailto:${SUPPORT_EMAIL}?subject=${subject}&body=${body}`
    };
}

function openSupport(e) {
    if (e) e.preventDefault();
    $("#supportMail").textContent = SUPPORT_EMAIL;
    $("#support").showModal();
}

$("#openSupport").addEventListener("click", openSupport);
$("#footSupport").addEventListener("click", openSupport);

$("#support").addEventListener("click", (e) => {
    if (e.target === e.currentTarget || e.target.closest("[data-close-support]")) e.currentTarget.close();
});

$("#supportForm").addEventListener("submit", (e) => {
    e.preventDefault();
    window.open(supportLinks().gmail, "_blank", "noopener");
});

$("#viaMail").addEventListener("click", () => {
    if ($("#supportForm").reportValidity()) window.location.href = supportLinks().app;
});

$("#copyMail").addEventListener("click", (e) => {
    const b = e.currentTarget;
    const done = () => { b.textContent = "¡Copiado!"; setTimeout(() => (b.textContent = "Copiar"), 1500); };
    (navigator.clipboard ? navigator.clipboard.writeText(SUPPORT_EMAIL) : Promise.reject()).then(done).catch(() => { b.textContent = "Copia manual"; });
});

/* ---------- Garantía y enlaces de WhatsApp ---------- */
function openWarranty(e) {
    if (e) e.preventDefault();
    $("#warranty").showModal();
}
$("#openWarranty").addEventListener("click", openWarranty);
$$("[data-warranty]").forEach((a) => a.addEventListener("click", openWarranty));
$("#warranty").addEventListener("click", (e) => {
    if (e.target === e.currentTarget || e.target.closest("[data-close-dialog]")) e.currentTarget.close();
});

$$("[data-wa]").forEach((a) => { a.href = waUrl("Hola, tengo una consulta sobre Technology."); });

renderCats();
renderGrid();
renderCart();
initSlider();