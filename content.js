/*
  Marta Pereira da Costa — EPK
  Todo o conteúdo da página está neste ficheiro. Para alterar um texto, muda-o aqui.
  Fonte: "EPK (template)_editavel.docx" (Drive, relido a 09/12/2026), pasta "Fotos MPC_EPK",
  documento "PRESS QUOTES" e respostas da Marta de 09/12 e de 28/12/2026.
  - en: tradução da Addon.is, por aprovar pela Marta.
  - pt: texto do documento da Marta, só com duas gralhas corrigidas (assinaladas nas notas).
  - notes: dúvidas para a Marta/Catarina. Só aparecem com "review: true".
  Antes de lançar: pôr review em false e retirar o noindex (ver README).
*/
window.EPK = {
  review: true,        // mostra o botão das notas de revisão
  reviewOpen: false,   // as notas começam escondidas
  updated: "2026-12-28",
  artist: "Marta Pereira da Costa",

  hero: {
    tagline: { en: "Portuguese guitar: Fado, jazz & world music", pt: "Guitarra portuguesa: Fado, jazz e world music" },
    photo: "mpc-horizontal",
    credit: "Isabel Pinto",
    // fotografias usadas como faixas de imagem na versão visual
    bands: {
      pitch: { photo: "portrait-8434", credit: "Isabel Pinto" },
      bio: { photo: "mpc-vertical", credit: "Isabel Pinto" },
      press: { photo: "budapest-house-of-music", credit: "Hajdu János / Magyar Zene Háza" },
      live: { photo: "tivoli-live-band", credit: "Filipe Ferreira" }
    },
    notes: []
  },

  listen: {
    links: [
      { label: "Spotify", url: "https://open.spotify.com/artist/7uWRMlluoCcx4sWX8Ccyz0" },
      { label: "Apple Music", url: "https://music.apple.com/pt/artist/marta-pereira-da-costa/694165368" }
    ],
    notes: []
  },

  pitch: {
    en: "Marta Pereira da Costa breaks down barriers and bridges borders, giving her Portuguese guitar a voice and bringing Fado together with other colours and sounds. She takes Fado to the world and brings the world to Fado.",
    pt: "Marta Pereira da Costa quebra barreiras, unindo fronteiras, dando voz à sua guitarra portuguesa e juntando o Fado a outras cores e sonoridades. Leva o Fado ao Mundo e traz o Mundo para o Fado.",
    notes: []
  },

  bios: {
    versions: [
      {
        id: "short",
        label: { en: "Short", pt: "Curta" },
        words: 50,
        use: { en: "Festival programmes and social media", pt: "Programas de festivais e redes" },
        text: {
          en: [
            "Marta Pereira da Costa is the first woman to play the Portuguese guitar professionally in Fado. A composer and bandleader, she takes Fado to the world and brings the world to Fado. She has performed at the Kennedy Center, Lincoln Center and the United Nations, and her Tiny Desk concert has more than a million views."
          ],
          pt: [
            "Marta Pereira da Costa é a primeira mulher a tocar profissionalmente guitarra portuguesa no Fado. Compositora e líder de banda, leva o Fado ao mundo e traz o mundo ao Fado. Já atuou no Kennedy Center, no Lincoln Center e nas Nações Unidas, e o seu Tiny Desk tem mais de um milhão de visualizações."
          ]
        }
      },
      {
        id: "medium",
        label: { en: "Medium", pt: "Média" },
        words: 150,
        use: { en: "Press and dossiers", pt: "Imprensa e dossiers" },
        text: {
          en: [
            "Marta Pereira da Costa is the first woman to play the Portuguese guitar professionally in Fado, a historically male territory. Instrumentalist, composer and bandleader, she turns the guitar into a voice. She takes Fado to the world, with stops in Brazilian choro, Cape Verdean morna, world music and jazz, without ever losing her Portuguese identity.",
            "She received the Instrumentalist Award from the Amália Rodrigues Foundation in 2014. Her self-titled debut album was released in 2016 by Warner Music Portugal and features Rui Veloso, Dulce Pontes, Camané and Richard Bona. In 2024 she released “Sem Palavras”, with Latin Grammy-winning pianist Ivan Melon Lewis, and sold out Casa da Música and Tivoli BBVA. In 2025 she won Best Instrumental at the IPMA Awards.",
            "Over the past three years she has played around 40 concerts a year in more than 40 countries, from the Kennedy Center to the United Nations. Her Tiny Desk concert has passed one million views."
          ],
          pt: [
            "Marta Pereira da Costa é a primeira mulher a tocar profissionalmente guitarra portuguesa no Fado, um território historicamente masculino. Instrumentista, compositora e líder de banda, faz da guitarra uma voz. Leva o Fado ao mundo, com paragens pelo choro brasileiro, pela morna cabo-verdiana, pela world music e pelo jazz, sem nunca perder a identidade portuguesa.",
            "Recebeu o Prémio Instrumentista da Fundação Amália Rodrigues em 2014. O primeiro álbum, homónimo, saiu em 2016 pela Warner Music Portugal e conta com Rui Veloso, Dulce Pontes, Camané e Richard Bona. Em 2024 lançou “Sem Palavras”, com o pianista Ivan Melon Lewis, vencedor de um Grammy Latino, e esgotou a Casa da Música e o Tivoli BBVA. Em 2025 venceu o prémio de Melhor Instrumental nos Prémios IPMA.",
            "Nos últimos 3 anos deu cerca de 40 concertos por ano em mais de 40 países, do Kennedy Center às Nações Unidas. O seu Tiny Desk já ultrapassou um milhão de visualizações."
          ]
        }
      },
      {
        id: "long",
        label: { en: "Long", pt: "Longa" },
        words: 300,
        use: { en: "For journalists, on request", pt: "Só para jornalistas que pedirem" },
        text: {
          en: [
            "In the world of Fado, Marta Pereira da Costa is a rarity. Instrumentalist, composer and bandleader, she is the first woman to play the Portuguese guitar professionally in Fado, a historically male territory. In her hands, the guitar becomes a voice and Fado finds new paths.",
            "Marta takes Fado to the world and brings the world to Fado. Her concerts are a journey through traditional Portuguese music, with stops in Brazilian choro, Cape Verdean morna, world music and jazz. She plays these genres with sensitivity, in intense performances that always keep a very Portuguese identity.",
            "In 2011 she recorded the Portuguese guitar on Rodrigo Costa Félix’s “Fados de Amor”, which the Amália Rodrigues Foundation named Best Fado Album of 2012. The same foundation gave her its Instrumentalist Award in 2014. In 2016 she released her self-titled debut album on Warner Music Portugal. Produced by Filipe Raposo, it features Rui Veloso, Dulce Pontes, Camané, Pedro Jóia, Richard Bona and Tara Tiba. In 2019 she made her first major US tour, coast to coast, with eight sold-out concerts, among them SXSW, the Kennedy Center and Lincoln Center.",
            "In 2024 she released “Sem Palavras”, which pairs the Portuguese guitar with the piano of Latin Grammy winner Ivan Melon Lewis. The album has original pieces and works by Carlos Paredes, George Gershwin, Joaquín Rodrigo and Chick Corea. The premieres sold out Casa da Música and Tivoli BBVA. That year she received the Composition Award from A Voz do Operário. In 2025 she was nominated for Best Fado Album at the Play Awards and won Best Instrumental at the IPMA Awards, with “Dia de Feira”.",
            "She plays more than 40 concerts a year in more than 40 countries, from the United Nations to the Montreux Jazz Festival China. She has collaborated with Mayra Andrade, Toquinho, Hamilton de Holanda and Jaques Morelenbaum, among many others."
          ],
          pt: [
            "No mundo do Fado, Marta Pereira da Costa é uma raridade. Instrumentista, compositora e líder de banda, é a primeira mulher a tocar profissionalmente guitarra portuguesa no Fado, um território historicamente masculino. Nas suas mãos, a guitarra transforma-se em voz e o Fado descobre novos caminhos.",
            "Marta leva o Fado ao mundo e traz o mundo ao Fado. Os seus concertos são uma viagem pela música tradicional portuguesa, com paragens pelo choro brasileiro, pela morna cabo-verdiana, pela world music e pelo jazz. Toca estes géneros com sensibilidade, em atuações intensas que mantêm sempre uma identidade muito portuguesa.",
            "Em 2011 gravou a guitarra portuguesa de “Fados de Amor”, de Rodrigo Costa Félix, que a Fundação Amália Rodrigues distinguiu como Melhor Álbum de Fado de 2012. A mesma fundação deu-lhe o Prémio Instrumentista em 2014. Em 2016 editou o primeiro álbum, homónimo, pela Warner Music Portugal. A produção é de Filipe Raposo e o disco conta com Rui Veloso, Dulce Pontes, Camané, Pedro Jóia, Richard Bona e Tara Tiba. Em 2019 fez a primeira grande digressão pelos EUA, de costa a costa, com oito concertos esgotados, entre eles o SXSW, o Kennedy Center e o Lincoln Center.",
            "Em 2024 lançou “Sem Palavras”, que junta a guitarra portuguesa ao piano de Ivan Melon Lewis, vencedor de um Grammy Latino. O disco tem temas originais e obras de Carlos Paredes, George Gershwin, Joaquín Rodrigo e Chick Corea. As estreias esgotaram a Casa da Música e o Tivoli BBVA. Nesse ano recebeu o Prémio Composição da Voz do Operário. Em 2025 foi nomeada para Melhor Álbum de Fado nos Prémios Play e venceu Melhor Instrumental nos Prémios IPMA, com “Dia de Feira”.",
            "Dá mais de 40 concertos por ano em mais de 40 países, das Nações Unidas ao Montreux Jazz Festival China. Colaborou com Mayra Andrade, Toquinho, Hamilton de Holanda e Jaques Morelenbaum, entre muitos outros."
          ]
        }
      }
    ],
    quote: {
      en: "I know I play with great passion, and that is my truth.",
      pt: "Sei que toco com muita paixão e essa é a minha verdade."
    },
    notes: [
      "O inglês do pitch, das bios, da formação e da ficha técnica é tradução nossa. Precisa da tua aprovação."
    ]
  },

  lineup: {
    members: [
      {
        name: "Marta Pereira da Costa",
        instrument: { en: "Portuguese guitar", pt: "Guitarra portuguesa" },
        bio: {
          en: "Guitarist, composer and bandleader, the first woman to play the Portuguese guitar professionally in Fado. She plays around 40 concerts a year in more than 40 countries and has received awards from the Amália Rodrigues Foundation and at the IPMA Awards.",
          pt: "Guitarrista, compositora e líder de banda, a primeira mulher a tocar guitarra portuguesa profissionalmente no Fado. Dá cerca de 40 concertos por ano em mais de 40 países e foi premiada pela Fundação Amália Rodrigues e nos Prémios IPMA."
        }
      },
      {
        name: "João Pita Júnior",
        instrument: { en: "Guitar", pt: "Violista" },
        bio: {
          en: "Guitarist, teacher and producer trained at EMESP (São Paulo) and the Escola Portátil de Música (Rio de Janeiro), he has accompanied artists such as Alcione, Dona Ivone Lara, Cauby Peixoto and Zélia Duncan. Based in Lisbon since 2019, he has played with Maria João and Tito Paris and recorded NPR’s Tiny Desk Concert with Marta Pereira da Costa, with whom he has toured Australia, China, the USA, Brazil and India.",
          pt: "Violonista, professor e produtor formado na EMESP (São Paulo) e na Escola Portátil de Música (Rio de Janeiro), acompanhou nomes como Alcione, Dona Ivone Lara, Cauby Peixoto e Zélia Duncan. Vive em Lisboa desde 2019 e já tocou com Maria João e Tito Paris, além de gravar o Tiny Desk Concert da NPR com Marta Pereira da Costa, com quem tem feito digressões na Austrália, na China, nos EUA, no Brasil e na Índia."
        }
      },
      {
        name: "Carlos Miguel Antunes",
        instrument: { en: "Percussion", pt: "Percussionista" },
        bio: {
          en: "A professional musician since 1991, trained at Hot Clube de Portugal, he has accompanied artists such as Rui Veloso, Carlos do Carmo, Mariza, Ana Moura, Sérgio Godinho and Gilberto Gil, performed at jazz festivals in Portugal and abroad, has taught at the JBjazz school since it was founded, and is a co-founder of the trio Kolme.",
          pt: "Músico profissional desde 1991, formado no Hot Clube de Portugal, acompanhou artistas como Rui Veloso, Carlos do Carmo, Mariza, Ana Moura, Sérgio Godinho e Gilberto Gil, atuou em festivais de jazz em Portugal e no estrangeiro, dá aulas na escola JBjazz desde a fundação e é cofundador do trio Kolme."
        }
      },
      {
        name: "Rúben Alves",
        instrument: { en: "Piano", pt: "Pianista" },
        bio: {
          en: "A pianist trained in jazz in Barcelona, he has accompanied Mariza, Fausto and Carminho, currently plays with Rui Veloso and Cuca Roseta, and is a co-founder of the trio Kolme. He has released six albums of his own since 2000.",
          pt: "Pianista com formação em jazz em Barcelona, acompanhou Mariza, Fausto e Carminho, toca atualmente com Rui Veloso e Cuca Roseta e é cofundador do trio Kolme. Tem seis discos de autor editados desde 2000."
        }
      },
      {
        name: "Gonçalo Leonardo",
        instrument: { en: "Double bass", pt: "Contrabaixista" },
        bio: {
          en: "He studied with several musicians and lived in New York, where he recorded his debut album “East 97th”. He played with Dead Combo (2018–2020) and teaches at the Luiz Villas-Boas Jazz School (Hot Clube de Portugal). He is a member of Club Makumba and works with Marta Pereira da Costa and the Isabel Rato Quinteto.",
          pt: "Formou-se com vários músicos, viveu em Nova Iorque, onde gravou o álbum de estreia “East 97th”, tocou com os Dead Combo (2018–2020) e dá aulas na Escola de Jazz Luiz Villas-Boas (Hot Clube de Portugal). É membro dos Club Makumba e colabora com Marta Pereira da Costa e com o Isabel Rato Quinteto."
        }
      }
    ],
    notes: []
  },

  music: {
    albums: [
      {
        id: "sem-palavras", title: "Sem Palavras", year: 2024,
        cover: "sem-palavras-cover", coverCredit: "Maria Rita",
        spotifyAlbumId: "3cOGw8Jnkj7zmCZXkFJIXq",
        line: { en: "With pianist Ivan Melon Lewis. 12 tracks, released 10 May 2024.",
                pt: "Com o pianista Ivan Melon Lewis. 12 temas, editado a 10 de maio de 2024." },
        detail: { en: "Marta Pereira da Costa, Portuguese guitar. Ivan Melon Lewis, piano and production. Recorded in Madrid. Independent release.",
                  pt: "Marta Pereira da Costa, guitarra portuguesa. Ivan Melon Lewis, piano e produção. Gravado em Madrid. Edição independente." }
      },
      {
        id: "marta-pereira-da-costa", title: "Marta Pereira da Costa", year: 2016,
        cover: "first-album-cover", coverCredit: "",
        spotifyAlbumId: "7F8cKZhSaxXt4l7mZ60rXs",
        line: { en: "Debut album, released in 2016 by Warner Music Portugal.",
                pt: "Primeiro álbum, editado em 2016 pela Warner Music Portugal." },
        detail: { en: "Produced by Filipe Raposo. With Rui Veloso, Dulce Pontes, Camané, Pedro Jóia, Richard Bona and Tara Tiba.",
                  pt: "Produção de Filipe Raposo. Com Rui Veloso, Dulce Pontes, Camané, Pedro Jóia, Richard Bona e Tara Tiba." }
      }
    ],
    single: { en: "Current single: “Sem Palavras”, the title track of the album.",
              pt: "Single atual: “Sem Palavras”, o tema que dá nome ao álbum." },
    notes: [
      "Capa do primeiro disco: falta o crédito da fotografia, e o ficheiro que temos tem 894 px.",
      "Bandcamp: se quiseres chegar ao público americano por aí, é preciso criar uma conta nova. Fica para decidirmos; por agora estão Spotify e Apple Music."
    ]
  },

  video: {
    featured: [
      { id: "wzlZ68ts-IU", title: "Marta Pereira da Costa: Tiny Desk Concert", channel: "NPR Music" }
    ],
    groups: [
      { label: { en: "Videoclips & singles", pt: "Videoclipes & singles" },
        items: [
          { id: "iaL7iCVkybc", title: { en: "Encontro (with Richard Bona)", pt: "Encontro (com Richard Bona)" }, channel: "Marta Pereira da Costa" },
          { id: "qXr0zVt-BxY", title: { en: "Fado Laranjeira (with Camané)", pt: "Fado Laranjeira (com Camané)" }, channel: "Marta Pereira da Costa" },
          { id: "cQJq251-HBA", title: "Dia de Feira", channel: "Marta Pereira da Costa" }
        ] },
      { label: { en: "Live concerts", pt: "Concertos ao vivo" },
        items: [
          { id: "mWBZXDp36Yw", title: { en: "Moods, Zurich: highlights", pt: "Moods, Zurique: highlights" }, channel: "Marta Pereira da Costa" },
          { id: "dX3gpR3dBPs", title: "Kennedy Center, Millennium Stage (2019)", channel: "The Kennedy Center" },
          { id: "nLygbvNdRUw", title: "São João 2019, Porto", channel: "Marta Pereira da Costa" }
        ] }
    ],
    notes: []
  },

  photos: {
    folder: "https://drive.google.com/drive/folders/1OyzWyN408kN8t9L1QIeuzeqRG4VIhnQk",
    groups: [
      { id: "sessions", label: { en: "Sessions", pt: "Sessões" },
        items: [
          { key: "mpc-horizontal", drive: "1ufi678-nVB34VenHExLxgGY7jl2CqIyD", w: 6720, h: 4480,
            name: { en: "Marta Pereira da Costa, horizontal", pt: "Marta Pereira da Costa, horizontal" }, credit: "Isabel Pinto" },
          { key: "mpc-vertical", drive: "1vWGM4KomPjd_TINmxzShWv2yOZEnMl29", w: 4175, h: 5683,
            name: { en: "Marta Pereira da Costa, vertical", pt: "Marta Pereira da Costa, vertical" }, credit: "Isabel Pinto" },
          { key: "portrait-8434", drive: "1UeHuS9bXZaefJX9FpiCwS44X3HIzHkBF", w: 4480, h: 3662,
            name: { en: "Portrait", pt: "Retrato" }, credit: "Isabel Pinto" },
          { key: "portrait-8189", drive: "1ZasnNXIUCTMl_bAZMaGIXd3emNYTkDzE", w: 4480, h: 6720,
            name: { en: "Portrait", pt: "Retrato" }, credit: "Isabel Pinto" },
          { key: "portrait-8309", drive: "1l66wYXtp2PqDg7JIs8JR4lenCaWxdrZq", w: 6720, h: 4480,
            name: { en: "Portrait", pt: "Retrato" }, credit: "Isabel Pinto" },
          { key: "portrait-8338", drive: "1kF1wgH-iT2fUqzWJMR_dCV_goqTvYfTE", w: 4480, h: 6720,
            name: { en: "Portrait", pt: "Retrato" }, credit: "Isabel Pinto" },
          { key: "sem-palavras-cover", drive: "1ZZiFVh5kdlu4X_KjiMNhPJTCKS9Lxagp", w: 1080, h: 1080,
            name: { en: "“Sem Palavras” album cover", pt: "Capa do álbum “Sem Palavras”" }, credit: "Maria Rita" },
          { key: "first-album-cover", drive: null, w: 894, h: 886,
            name: { en: "“Marta Pereira da Costa” album cover", pt: "Capa do álbum “Marta Pereira da Costa”" }, credit: "" }
        ] },
      { id: "live", label: { en: "Live", pt: "Ao vivo" },
        items: [
          { key: "tivoli-live-band", drive: "1NvgPf0A3gCp885Dq5ScSD-z2HWJy-Nnu", w: 2048, h: 1365,
            name: { en: "Tivoli BBVA, Lisbon", pt: "Tivoli BBVA, Lisboa" }, credit: "Filipe Ferreira" },
          { key: "tivoli-live-hall", drive: "1eXdWze7KF5TSIJt_CtLcIn_BzvvhSgWc", w: 4000, h: 6000,
            name: { en: "Tivoli BBVA, Lisbon", pt: "Tivoli BBVA, Lisboa" }, credit: "Rafael Rodrigues" },
          { key: "montreux-jazz-china", drive: "1dGBpLq47Sc0fJpcuAyTIYoRxw01IAkTn", w: 9504, h: 6336,
            name: { en: "Montreux Jazz Festival China", pt: "Montreux Jazz Festival China" }, credit: "" },
          { key: "theatre-from-stage-2019", drive: "1rLit4KL2aeciBsA9KG8cJAJ21Jxy9Qx0", w: 1989, h: 1177,
            name: { en: "Teatro Circo, Braga", pt: "Teatro Circo, Braga" }, credit: "André Henriques (Barata)" },
          { key: "blue-note-sao-paulo", drive: "1sGyPxe1RjFCqCkjexqTus3lWDQR8go3y", w: 1620, h: 1080,
            name: { en: "Blue Note São Paulo", pt: "Blue Note São Paulo" }, credit: "Ashlley" },
          { key: "budapest-house-of-music", drive: "1bcLfXUBHlxlpINdRt83gLCQFhqdGQOK2", w: 2048, h: 1365,
            name: { en: "House of Music Hungary, Budapest", pt: "Casa da Música da Hungria, Budapeste" },
            credit: "Hajdu János / Magyar Zene Háza" }
        ] }
    ],
    notes: [
      "As fotos novas do primeiro disco ainda não estão na pasta da Drive. Quando as puseres, entram nas sessões.",
      "Montreux Jazz Festival China fica sem crédito, como disseste. Na pasta, as fotos do Tivoli já vêm com os nomes: Filipe Ferreira na horizontal e Rafael Rodrigues na vertical."
    ]
  },

  press: {
    featured: [
      { outlet: "New York Music Daily", country: { en: "USA", pt: "EUA" },
        title: "A Richly Chiming Lincoln Center Debut by Fado Guitarist Marta Pereira da Costa",
        author: "delarue", date: "2019-03-15",
        url: "https://newyorkmusicdaily.wordpress.com/2019/03/15/mpdc/" },
      { outlet: "NPR", country: { en: "USA", pt: "EUA" },
        title: "Marta Pereira da Costa: Tiny Desk Concert",
        author: "Felix Contreras", date: "2023-11-15",
        url: "https://www.npr.org/2023/11/15/1212606823/marta-pereira-da-costa-tiny-desk-concert" }
    ],
    latest: [
      { outlet: "Rolling Stone India", country: { en: "India", pt: "Índia" },
        title: "How Marta Pereira da Costa Is Breaking Fado’s Gender Barrier",
        author: "Sunil Sampat", date: "2026-10-08",
        url: "https://rollingstoneindia.com/fado-guitar-marta-pereira-da-costa-interview/" },
      { outlet: "Diplomatic Press Agency", country: { en: "Hungary", pt: "Hungria" },
        title: "Marta Pereira da Costa: The Soul of the Portuguese Guitar at the House of Music in Budapest",
        author: "Erika Macsari", date: "2025-09-29",
        url: "https://press.agency/marta-pereira-da-costa-the-soul-of-the-portuguese-guitar-at-the-house-of-music-in-budapest/" }
    ],
    reviews: [
      { quote: "Stunning performance.", source: "Lincoln Center", country: { en: "USA", pt: "EUA" }, year: 2019 },
      { quote: "…she knew she owned the crowd, and she didn’t try to hide it.", source: "New York Music Daily", country: { en: "USA", pt: "EUA" }, year: 2019,
        url: "https://newyorkmusicdaily.wordpress.com/2019/03/15/mpdc/" },
      { quote: "Without fear, without shame, she walked the Fado houses to learn from the best", source: "Executiva", country: { en: "Portugal", pt: "Portugal" }, year: 2015 },
      { quote: "This young lady is worth her weight in gold", source: "El Correo", country: { en: "Spain", pt: "Espanha" }, year: 2018 },
      { quote: "…substantial musical maturity and, above all, a courage to assume herself as a composer", source: "VIP", country: { en: "Portugal", pt: "Portugal" }, year: 2017 },
      { quote: "She is a woman in a men’s world. She breaks with tradition.", source: "Visão", country: { en: "Portugal", pt: "Portugal" }, year: 2016 },
      { quote: "…it’s clear we are being transported to another time and space…", source: "Felix Contreras, NPR", country: { en: "USA", pt: "EUA" }, year: 2023,
        url: "https://www.npr.org/2023/11/15/1212606823/marta-pereira-da-costa-tiny-desk-concert" },
      { quote: "The unofficial ambassador of Portugal’s Fado", source: "All Arts WNET", country: { en: "USA", pt: "EUA" }, year: 2019 },
      { quote: "Portuguese guitar pioneer presents Fado and beyond", source: "East Bay Times", country: { en: "USA", pt: "EUA" }, year: 2019 },
      { quote: "Marta Pereira Da Costa is, if anything, a trailblazer.", source: "Rolling Stone India", country: { en: "India", pt: "Índia" }, year: 2026,
        url: "https://rollingstoneindia.com/fado-guitar-marta-pereira-da-costa-interview/" },
      { quote: "Marta is a prolific artist, she composes from the heart.", source: "Diplomatic Press Agency", country: { en: "Hungary", pt: "Hungria" }, year: 2025,
        url: "https://press.agency/marta-pereira-da-costa-the-soul-of-the-portuguese-guitar-at-the-house-of-music-in-budapest/" }
    ],
    notes: [
      "Usámos os nomes, os anos e a redação do teu documento “PRESS QUOTES”, de onde vêm também as citações da All Arts WNET e do East Bay Times. As citações longas ficam numa frase."
    ]
  },

  live: {
    formats: [
      { format: { en: "Duo", pt: "Duo" },
        lineup: { en: "Portuguese guitar & piano", pt: "Guitarra Portuguesa & Piano" },
        duration: "75 min",
        venue: { en: "Theatres and seated venues, festivals", pt: "Teatros e salas sentadas, festivais" } },
      { format: { en: "Trio", pt: "Trio" },
        lineup: { en: "Portuguese guitar, acoustic guitar & double bass or percussion", pt: "Guitarra Portuguesa & Guitarra Acústica & cbx ou Percussão" },
        duration: "75 min",
        venue: { en: "Medium and large venues, events, showcases, festivals", pt: "Salas médias/grandes, eventos, showcases, festivais" } },
      { format: { en: "Quartet", pt: "Quarteto" },
        lineup: { en: "Portuguese guitar, acoustic guitar, double bass & percussion", pt: "Guitarra Portuguesa & Guitarra Acústica & Cbx & Percussão" },
        duration: "75 min",
        venue: { en: "Medium and large venues, showcases, festivals", pt: "Salas médias/grandes, showcases, festivais" } },
      { format: { en: "Quintet", pt: "Quinteto" },
        lineup: { en: "Portuguese guitar, acoustic guitar, double bass, piano & percussion", pt: "Guitarra Portuguesa & Guitarra Acústica & Cbx & Piano & Percussão" },
        duration: "75 min",
        venue: { en: "Large venues, events, festivals", pt: "Salas grandes, eventos, festivais" } }
    ],
    dates: [],  // { date: "2027-01-31", venue: "", city: "", country: "" }
    notes: []
  },

  tech: {
    riderFiles: [],        // { label: { en: "", pt: "" }, url: "" }
    hospitalityFile: null, // { url: "" }
    onRequest: {
      text: { en: "The full technical rider (input list, stage plot, monitors) and the hospitality rider are sent on request.",
              pt: "O rider técnico completo (input list, stage plot, monitores) e o rider de hospitalidade são enviados a pedido." },
      name: "Cláudia Figueiredo", role: { en: "Production", pt: "Produção" }, email: "claudia@bring-it-on.music"
    },
    minimum: [
      { label: { en: "PA", pt: "PA" },
        text: { en: "Professional system from a recognised brand (d&b, Alcons or Nexo), 3-way, with no limiter, controlled from the mixing desk.",
                pt: "Profissional e de marca reconhecida (d&b, Alcons ou Nexo), de 3 vias, sem limitador, controlado a partir da mesa." } },
      { label: { en: "Mixing desk", pt: "Mesa" },
        text: { en: "Digital, with 36 channels or more and Dante, MADI or USB. No Behringer, Yamaha TF, Yamaha LS9, Roland or Avid. It needs a house assistant who knows the desk, and it sits in the centre of the room.",
                pt: "Digital com 36 canais ou mais e Dante, MADI ou USB. Nada de Behringer, Yamaha TF, Yamaha LS9, Roland ou Avid. Precisa de um assistente que a conheça e fica ao centro da sala." } },
      { label: { en: "Monitors", pt: "Monitores" },
        text: { en: "6 floor monitors, 12\".", pt: "6 monitores de chão de 12\"." } },
      { label: { en: "Crew", pt: "Equipa" },
        text: { en: "House technicians present at soundcheck and during the concert. The artist’s engineer runs the desk.",
                pt: "Técnicos do local presentes no soundcheck e no concerto. Quem manda na mesa é o técnico da artista." } },
      { label: { en: "Stage", pt: "Palco" },
        text: { en: "2 × 2 m riser, 40 cm high, 3 black chairs without arms, 230 V power, black drapes, and a temperature between 20 and 24 °C.",
                pt: "Estrado de 2 × 2 m com 40 cm de altura, 3 cadeiras pretas sem braços, corrente de 230 V, panos pretos e entre 20 e 24 °C." } },
      { label: { en: "Timing", pt: "Timing" },
        text: { en: "Everything set up and working before the team arrives.",
                pt: "Tudo montado e a funcionar antes de a equipa chegar." } }
    ],
    setup: {
      en: "Set-up: 90 minutes, without lighting. Soundcheck: 90 to 120 minutes. Average times, depending on the format.",
      pt: "Montagem 90 minutos, sem iluminação. Soundcheck 90 a 120 minutos. Tempos médios consoante o formato."
    },
    notes: [
      "Os riders são enviados a pedido, pela produção. Cláudia, confirmas que os pedidos vão para o teu email e que tens os PDF prontos por formato?"
    ]
  },

  contacts: {
    people: [
      { role: { en: "Production", pt: "Produção" }, name: "Cláudia Figueiredo", email: "claudia@bring-it-on.music" },
      { role: { en: "Booking", pt: "Booking" }, name: "Catarina Vasconcelos", email: "info@martapereiradacosta.com" },
      { role: { en: "Press", pt: "Imprensa" }, name: "Catarina Vasconcelos", email: "info@martapereiradacosta.com" }
    ],
    socials: [
      { label: "Instagram", url: "https://www.instagram.com/martapereiradacosta/" },
      { label: "YouTube", url: "https://www.youtube.com/@martacosta82" },
      { label: "Facebook", url: "https://www.facebook.com/martapereiradacosta/" },
      { label: "TikTok", url: "https://www.tiktok.com/@marta.guitarra" },
      { label: "Website", url: "https://www.martapereiradacosta.com" }
    ],
    notes: [
      "Booking e imprensa ficam com o info@ por agora. Sugerimos criar mais tarde um booking@ que entregue na mesma caixa, sem mudar mais nada."
    ]
  }
};
