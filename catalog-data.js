// Add one object per Bey. Store image files under images/ and use relative paths.
// Each observation is a part-specific note with an optional image and source.
window.MIDFAKE_CATALOG = {
  eras: [
    { id: "pre-hybrid", name: "Pre Hybrid", range: "Pre generation", description: "Individual entries from the Pre hybrid era." },
    { id: "metal-fusion", name: "Metal Fusion", range: "First generation", description: "Individual entries from the Metal Fusion era." },
    { id: "metal-masters", name: "Metal Masters", range: "Second generation", description: "Add individual Metal Masters releases here as you research them." },
    { id: "metal-fury", name: "Metal Fury", range: "4D system", description: "Add individual Metal Fury releases here as you research them." },
    { id: "zero-g", name: "Zero-G", range: "Shogun Steel", description: "Add individual Zero-G releases here as you research them." },
    { id: "special-variants", name: "Special Variants", range: "Special Variants", description: "Recolors and limited variants of released beyblades" }
  ],
  beys: [
    {
      id: "Pegasus'105F",
      era: "pre-hybrid",
      name: "Pegasus",
      combo: "105F",
      status: "In progress",
      image: "images/Pegasus/Pegasis105F.webp",
      imageAlt: "Add a clear photo of Pegasus 105F",
      summary: "Add part-by-part observations and reference sources as you research them.",
      observations: []
    },
    {
      id: "storm-pegasus-105rf",
      era: "metal-fusion",
      name: "Storm Pegasus",
      combo: "105RF",
      status: "Notes added",
      image: "images/Storm Pegasus/s-l1200.jpg",
      imageAlt: "Storm Pegasus 105RF product photo",
      summary: "Storm Pegasus's midfake is easiest to identifty by the performance tip. though a slight shine in the metal wheel might also be a clue, always check the seller for potential obvious midfakes in their collection, always ask for a picture of the facebolt code.",
      observations: [
        {
          component: "Performance tip · RF",
          note: "Rubber Flat performance tips are slightly more plastic-feeling than regular Rubber Flat tips, besides that the indentation on the bottom isn't as good as the genuine one.",
          midfakeImage: "images/Storm Pegasus/tip.webp",
          midfakeImageAlt: "Bottom view of the Storm Pegasus example being compared",
          genuineImage: "images/Storm Pegasus/09StormPegasis.webp",
          genuineImageAlt: "Add a genuine Storm Pegasus RF bottom-view reference",
          sourceLabel: "Video reference",
          sourceUrl: "https://www.youtube.com/watch?v=Q06DvVg3aSI&t"
        }
      ]
    },
    {
      id: "rock-leone-145wb",
      era: "metal-fusion",
      name: "Rock Leone",
      combo: "145WB",
      status: "Notes added",
      image: "images/Rock Leone/RL.jpg",
      imageAlt: "Add a clear photo of Rock Leone 145WB",
      summary: "For Rock Leone the differences are in the facebolt sticker and facebolt code, and the metal wheel finish. Below is a clear comparison of both the metal wheels and stickers. The reason why only these 2 parts are compared is because these are most obvious differences between the midfake and genuine Rock Leone.",
      observations: [
        {
          component: "Facebolt sticker & code",
          note: "The draft reports that some examples have a blurred or pixelated facebolt sticker and recommends asking for a clear code photo. This is a lead to investigate, not proof by itself.",
          midfakeImage: "images/Rock Leone/fb.webp",
          midfakeImageAlt: "Add a close-up of the Rock Leone facebolt sticker and code",
          genuineImage: "images/Rock Leone/fb2.webp",
          genuineImageAlt: "Add a close-up of the genuine Rock Leone facebolt sticker and code",
          sourceLabel: "Reddit reference listed in draft",
          sourceUrl: "https://www.reddit.com/r/BeybladeMetal/comments/197anff/rock_leone_midfake/",
          sourceLabel2: "Youtube reference",
          sourceUrl2: "https://www.youtube.com/watch?v=L54bS_L9shc"
        },
        {
          component: "Rock Metal wheel",
          note: "The details in this metal wheel are very hard to notice in the pictures, the shine makes it slightly obvious but sometimes new beyblades could still be shiny. I'd recommend checking out this image's source listed in the Youtube video.",
          midfakeImage: "images/Rock Leone/mf.webp",
          midfakeImageAlt: "Add a Rock Leone metal wheel comparison photo",
          genuineImage: "images/Rock Leone/legit.webp",
          genuineImageAlt: "Add a Rock Leone genuine metal wheel comparison photo",
          sourceLabel: "Youtube reference",
          sourceUrl: "https://www.youtube.com/watch?v=L54bS_L9shc"
        }
      ]
    },
    {
      id: "flame-sagittario-c145s",
      era: "metal-fusion",
      name: "Flame Sagittario",
      combo: "C145S",
      status: "Notes added",
      image: "images/Flame Sagittario/FlameSagittario.webp",
      imageAlt: "Add a clear photo of Flame Sagittario C145S",
      summary: "Flame Sagittario's midfake is easiest to identify by the packaging and facebolt sticker. The packaging has a slightly more faded color than the genuine one, and the facebolt sticker has yellow inside the eyes of the saggitarius, while the genuine one only has a solid orange color.",
      observations: [

        {
          component: "Packaging",
          note: "The packaging for this beyblade has a slightly more faded color than the genuine one.",
          midfakeImage: "images/Flame Sagittario/MidfakeBox.webp",
          midfakeImageAlt: "Add a photo of the Flame Sagittario packaging",
          genuineImage: "images/Flame Sagittario/GenuineBox.webp",
          genuineImageAlt: "Add a photo of the genuine Flame Sagittario packaging",
          sourceLabel: "Reddit reference listed in draft",
          sourceUrl: "https://www.reddit.com/r/BeybladeMetal/comments/zxl5t2/flame_sagittario_midfake_takara_tomyhasbro/?tl=sv"
        },
        {
          component: "Facebolt sticker",
          note: "The midfake has a noticable difference in the facebolt sticker, it has yellow inside the eyes of the saggitarius, while the genuine one only has a solid orange color, making this one nice and easy to see.",
          midfakeImage: "images/Flame Sagittario/mid.webp",
          midfakeImageAlt: "Add a close-up of the Flame Sagittario facebolt sticker",
          genuineImage: "images/Flame Sagittario/gen.webp",
          genuineImageAlt: "Add a close-up of the genuine Flame Sagittario facebolt sticker",
          sourceLabel: "Reddit reference listed in draft",
          sourceUrl: "https://www.reddit.com/r/BeybladeMetal/comments/zxl5t2/flame_sagittario_midfake_takara_tomyhasbro/?tl=sv"
        }
      ]
    },
    {
      id: "Dark Wolf DF145FS",
      era: "metal-fusion",
      name: "Dark Wolf",
      combo: "DF145FS",
      status: "notes added",
      image: "images/Dark Wolf/DarkWolf.webp",
      imageAlt: "Add a clear photo of Dark Wolf DF145FS",
      summary: "Dark Wolf has a subtle midfake, make sure to ask for a facebolt code when purchasing one. If you know a this beyblade is from Hasbro, you don't have to worry about midfakes.",
      observations: [
        {
        component: "Fusion wheel",
        note: "The midfake metal wheel has slightly worse molding and a bit of a shine to it compared to the authentic.",
        midfakeImage: "images/Dark Wolf/mid.webp",
        midfakeImageAlt: "Add a close-up of the Dark Wolf fusion wheel",
        genuineImage: "images/Dark Wolf/gen.webp",
        genuineImageAlt: "Add a close-up of the genuine Dark Wolf fusion wheel.",
        sourceLabel: "Tiktok reference",
        sourceUrl: "https://www.tiktok.com/@ghostblader999/video/7468726800256961814"}
      ]
    },
    {
      id: "Dark Bull H145SD",
      era: "metal-fusion",
      name: "Dark Bull",
      combo: "H145SD",
      status: "In progress",
      image: "images/Dark Bull/DarkBull.webp",
      imageAlt: "Add a clear photo of Dark Bull H145SD",
      summary: "Dark Bull has a subtle midfake, make sure to ask for a facebolt code when purchasing one. If you know a this beyblade is from Hasbro, you don't have to worry about midfakes.",
      observations: [
        {
        component: "Dark Metal wheel",
        note: "The midfake metal wheel has slightly worse molding and a bit of a shine to it compared to the authentic.",
        midfakeImage: "images/Dark Bull/mid.webp",
        midfakeImageAlt: "Add a close-up of the Dark Bull metal wheel",
        genuineImage: "images/Dark Bull/gen.webp",
        genuineImageAlt: "Add a close-up of the genuine Dark Bull metal wheel.",
        sourceLabel: "Tiktok reference",
        sourceUrl: "https://www.tiktok.com/@ghostblader999/video/7468726800256961814"
        }
      ]
    },
    {
      id: "Storm Aquario M145Q",
      era: "metal-fusion",
      name: "Storm Aquario",
      combo: "M145Q",
      status: "notes added",
      image: "images/Storm Aquario/StormAquario.webp",
      imageAlt: "Add a clear photo of Storm Aquario M145Q",
      summary: "Storm Aquario's midfake is easiest to identify by the metal wheel and clear wheel, of which they have a different color and shine to it compared to the genuine one.",
      observations: [
        {
        component: "Metal wheel",
        note: "The midfake metal wheel has slightly worse molding and it has this weird shine.",
        midfakeImage: "images/Storm Aquario/mid.webp",
        midfakeImageAlt: "Add a close-up of the Storm Aquario metal wheel",
        genuineImage: "images/Storm Aquario/gen.webp",
        genuineImageAlt: "Add a close-up of the genuine Storm Aquario metal wheel.",
        sourceLabel: "Tiktok reference",
        sourceUrl: "https://www.tiktok.com/@vitalbeyblade/video/7657227407740636418",
        sourceLabel2: "World Hobby Shop reference",
        sourceUrl2: "https://worldhobbyshop.in/storm-aquario-m145q/"
        },  
        {
        component: "Clear Wheel color",
        note: "The midfake clear wheel has a slightly different color compared to the genuine one.",
        midfakeImage: "images/Storm Aquario/mid2.webp",
        midfakeImageAlt: "Add a close-up of the Storm Aquario clear wheel",
        genuineImage: "images/Storm Aquario/gen2.webp",
        genuineImageAlt: "Add a close-up of the genuine Storm Aquario clear wheel.",
        sourceLabel: "Tiktok reference",
        sourceUrl: "https://www.tiktok.com/@vitalbeyblade/video/7657227407740636418",
        sourceLabel2: "Beyblade Art Shop reference",
        sourceUrl2: "https://beybladeartshop.com/products/storm-aquario-m145q-a"
        }
      ]
    },
    {
      id: "Storm Capricorne M145Q",
      era: "metal-fusion",
      name: "Storm Capricorne",
      combo: "M145Q",
      status: "In progress",
      image: "images/Storm Capricorne/StormCapricorne.webp",
      imageAlt: "Add a clear photo of Storm Capricorne M145Q",
      summary: "Placeholder",
      observations: []
    },
    {
      id: "Flame Libra T125ES",
      era: "metal-fusion",
      name: "Flame Libra",
      combo: "T125ES",
      status: "In progress",
      image: "images/Flame Libra/FlameLibra.webp",
      imageAlt: "Add a clear photo of Flame Libra T125ES",
      summary: "Placeholder",
      observations: []
    },
    {
      id: "Twisted Tempo (Basalt Horogium) 145WD",
      era: "metal-masters",
      name: "Twisted Tempo (Basalt Horogium)",
      combo: "145WD",
      status: "notes added",
      image: "images/Twisted Tempo/Basalt_Horogium_145WD.webp",
      imageAlt: "Add a clear photo of Twisted Tempo (Basalt Horogium) 145WD",
      summary: "Twisted Tempo can clearly be identified by the molding issues on the bottom of the metal wheel, which are clearly visible in the pictures. The midfake also has a slightly different color and shine to it compared to the genuine one.",
      observations: [
        {
        component: "Metal wheel",
        note: "Molding issues on the bottom of the metal wheel, clearly visible on the pictures",
        midfakeImage: "images/Twisted Tempo/mid.webp",
        genuineImage: "images/Twisted Tempo/gen.webp",
        midfakeImageAlt: "Add a close-up of the Twisted Tempo metal wheel",
        genuineImageAlt: "Add a close-up of the genuine Twisted Tempo metal wheel.",
        sourceLabel: "Source: Vinted  listing, no longer available",
        sourceUrl: "https://Vinted.com"
        }
      ]
    },
    {
      id: "Lightning L-Drago 100HF",
      era: "metal-fusion",
      name: "Lightning L-Drago",
      combo: "100HF",
      status: "In progress",
      image: "images/Lightning L-Drago/LightningLDrago.webp",
      imageAlt: "Add a clear photo of Lightning L-Drago 100HF",
      summary: "Placeholder",
      observations: []
    },
    {
      id: "Dark Gasher (Cancer) CH120FS",
      era: "metal-fusion",
      name: "Dark Gasher (Cancer)",
      combo: "CH120FS",
      status: "In progress",
      image: "images/Dark Gasher/DarkGasher.webp",
      imageAlt: "Add a clear photo of Dark Gasher CH120FS",
      summary: "Placeholder",
      observations: []
    },
    {
      id: "Burn Fireblaze (Phoenix) 135MS",
      era: "metal-fusion",
      name: "Burn Fireblaze (Phoenix)",
      combo: "135MS",
      status: "In progress",
      image: "images/Burn Phoenix (Fireblaze)/bey.jpg",
      imageAlt: "Add a clear photo of Burn Fireblaze (Phoenix) 135MS",
      summary: "Placeholder",
      observations: []
    },
    {
      id: "Earth Eagle (Aquila) 145WD",
      era: "metal-fusion",
      name: "Earth Eagle (Aquila)",
      combo: "145WD",
      status: "In progress",
      image: "images/Earth Eagle/EarthEagle.jpg",
      imageAlt: "Add a clear photo of Earth Eagle (Aquila) 145WD",
      summary: "Placeholder",
      observations: []
    },
    {
      id: "Earth Virgo GB145BS",
      era: "metal-fusion",
      name: "Earth Virgo",
      combo: "GB145BS",
      status: "In progress",
      image: "images/Earth Virgo/EarthVirgo.webp",
      imageAlt: "Add a clear photo of Earth Virgo GB145BS",
      summary: "Placeholder",
      observations: []
    },
    {
      id: "Poison Serpent SW145SD",
      era: "metal-fusion",
      name: "Poison Serpent",
      combo: "SW145SD",
      status: "In progress",
      image: "images/Poison Serpent/PoisonSerpent.webp",
      imageAlt: "Add a clear photo of Poison Serpent SW145SD",
      summary: "Placeholder",
      observations: []
    },
    {
      id: "Evil (Killer) Gemios DF145FS",
      era: "metal-fusion",
      name: "Evil (Killer) Gemios",
      combo: "DF145FS",
      status: "In progress",
      image: "images/Evil Gemios/EvilGemios.webp",
      imageAlt: "Add a clear photo of Evil (Killer) Gemios DF145FS",
      summary: "Placeholder",
      observations: []
    },
    {
      id: "Galaxy Pegasus W105R²F",
      era: "metal-masters",
      name: "Galaxy Pegasus",
      combo: "W105R²F",
      status: "In progress",
      image: "images/Galaxy Pegasus/GalaxyPegasus.webp",
      imageAlt: "Add a clear photo of Galaxy Pegasus W105R²F",
      summary: "Placeholder",
      observations: []
    },
    {
      id: "Big Bang Pegasus F:D (Cosmic Pegasus) F:D",
      era: "metal-fury",
      name: "Big Bang Pegasus F:D (Cosmic Pegasus)",
      combo: "F:D",
      status: "Notes added",
      image: "images/Big Bang Pegasus/BigBangPegasus.webp",
      imageAlt: "Add a clear photo of Big Bang Pegasus F:D (Cosmic Pegasus)",
      summary: "Big Bang Pegasus F:D (Cosmic Pegasus) has a midfake that is easiest to identify via the clear wheel and PC frame, both of which have a different color than the genuine one. The F:D also has a different color than the genuine one.",
      observations: [
        {
          component: "Clear wheel",
          note: "The midfake clear wheel has a different color than the genuine one.",
          midfakeImage: "images/Big Bang Pegasus/mid_clear.webp",
          midfakeImageAlt: "Add a close-up of the Big Bang Pegasus clear wheel",
          genuineImage: "images/Big Bang Pegasus/gen_clear.webp",
          genuineImageAlt: "Add a close-up of the genuine Big Bang Pegasus clear wheel.",
          sourceLabel: "YouTube reference",
          sourceUrl: "https://www.youtube.com/watch?v=2p2-5H87HRQ&t=906s"
        },
        {
          component: "PC frame",
          note: "The midfake PC frame has a different color than the genuine one.",
          midfakeImage: "images/Big Bang Pegasus/mid.webp",
          midfakeImageAlt: "Add a close-up of the Big Bang Pegasus PC frame",
          genuineImage: "images/Big Bang Pegasus/gen.webp",
          genuineImageAlt: "Add a close-up of the genuine Big Bang Pegasus PC frame.",
          sourceLabel: "YouTube reference",
          sourceUrl: "https://www.youtube.com/watch?v=2p2-5H87HRQ&t=906s"
        },
        {
          component: "F:D",
          note: "F:D is different in color from the genuine one.",
          midfakeImage: "images/Big Bang Pegasus/mid_FD.webp",
          midfakeImageAlt: "Add a close-up of the Big Bang Pegasus F:D",
          genuineImage: "images/Big Bang Pegasus/gen_FD.webp",
          genuineImageAlt: "Add a close-up of the genuine Big Bang Pegasus F:D.",
          sourceLabel: "YouTube reference",
          sourceUrl: "https://www.youtube.com/watch?v=2p2-5H87HRQ&t=906s"
        }
      ]
    },
    {
      id: "Samurai Pegasus W105R²F",
      era: "zero-g",
      name: "Samurai Pegasus",
      combo: "W105R²F",
      status: "In progress",
      image: "images/Samurai Pegasus/SamuraiPegasus.webp",
      imageAlt: "Add a clear photo of Samurai Pegasus W105R²F",
      summary: "Placeholder",
      observations: []
    },
    {
     id: "Ray Striker (Unicorno) D125CS",
     era: "metal-masters",
     name: "Ray Striker (Unicorno)",
     combo: "D125CS",
     status: "in progress",
     image: "images/Ray Striker/RayUnicorno.webp",
     imageAlt: "Add a clear photo of Ray Striker D125CS",
     summary: "Placeholder",
     observations: [] 

    },
    {
      id: "Burn Phoenix 90WF",
      era: "special-variants",
      name: "Burn Phoenix Blizzard Version",
      combo: "90WF",
      status: "in progress",
      image: "images/Burn Phoenix Blizzard V/BurnFireblazeBlizzard.webp",
      imageAlt: "Placeholder",
      summary: "Placeholder",
      observations: []
    },
    {
      id: "Diablo Nemesis X:D",
      era: "metal-fury",
      name: "Diablo Nemesis",
      combo: "X:D",
      status: "Notes added",
      image: "images/Diablo Nemesis/DiabloNemesis.webp",
      imageAlt: "Placeholder",
      summary: "Diablo Nemesis has one of the most obvious midfakes, the metal core and frame have different attachment sizes. Another none visual note is that the springs in the midfake are stiff compared to the authentic one.",
      observations: [
        {
          component: "Facebolt",
          note: "The midfake facebolt is a different color than the genuine one, even if its not by a lot, it is still noticeable.",
          midfakeImage: "images/Diablo Nemesis/mid_fb.webp",
          midfakeImageAlt: "Add a close-up of the Diablo Nemesis facebolt",
          genuineImage: "images/Diablo Nemesis/gen_fb.webp",
          genuineImageAlt: "Add a close-up of the genuine Diablo Nemesis facebolt.",
          sourceLabel: "YouTube reference",
          sourceUrl: "https://www.youtube.com/watch?v=_zJDxtvoFt4"
        },
        {
          component: "Metal wheel Core",
          note: "The midfake core has smaller laches for the frame to sit on.",
          midfakeImage: "images/Diablo Nemesis/mid_core.webp",
          midfakeImageAlt: "Add a close-up of the Diablo Nemesis metal wheel",
          genuineImage: "images/Diablo Nemesis/gen_core.webp",
          genuineImageAlt: "Add a close-up of the genuine Diablo Nemesis metal wheel.",
          sourceLabel: "YouTube reference",
          sourceUrl: "https://www.youtube.com/watch?v=_zJDxtvoFt4"
        },
        {
          component: "Metal wheel frame",
          note: "The midfake frame has larger openings than the genuine one.",
          midfakeImage: "images/Diablo Nemesis/mid_frame.webp",
          midfakeImageAlt: "Add a close-up of the Diablo Nemesis metal wheel frame",
          genuineImage: "images/Diablo Nemesis/gen_frame.webp",
          genuineImageAlt: "Add a close-up of the genuine Diablo Nemesis metal wheel frame.",
          sourceLabel: "YouTube reference",
          sourceUrl: "https://www.youtube.com/watch?v=_zJDxtvoFt4"
        },
        {
          component: "X:D",
          note: "The midfake X:D has a different color than the genuine one (Sometimes the midfake has phillips screws instead of Y screws).",
          midfakeImage: "images/Diablo Nemesis/mid_XD.webp",
          midfakeImageAlt: "Add a close-up of the Diablo Nemesis X:D",
          genuineImage: "images/Diablo Nemesis/gen_XD.webp",
          genuineImageAlt: "Add a close-up of the genuine Diablo Nemesis X:D.",
          sourceLabel: "YouTube reference",
          sourceUrl: "https://www.youtube.com/watch?v=_zJDxtvoFt4"
        }
      ]
    },
    {
      id: "Jade Jupiter S130RB",
      era: "metal-fury",
      name: "Jade Jupiter",
      combo: "S130RB",
      status: "Notes added",
      image: "images/Jade Jupiter/JadeJupiter.webp",
      imageAlt: "Placeholder",
      summary: "Jade Jupiter has a midfake that is easiest to identify via the performance tip, the midfake has a line going through the middle of the rubber ball tip, while the genuine one is smooth.",
      observations: [
        {
          component: "Rubber ball tip",
          note: "The midfake rubber ball has a line going through the middle of it, while the genuine one is smooth.",
          midfakeImage: "images/Jade Jupiter/mid.webp",
          midfakeImageAlt: "Add a close-up of the Jade Jupiter rubber ball tip",
          genuineImage: "images/Jade Jupiter/gen.webp",
          genuineImageAlt: "Add a close-up of the genuine Jade Jupiter rubber ball tip.",
          sourceLabel: "Beys and bricks reference",
          sourceUrl: "https://beysandbricks.com/jade-jupiter-s130rb-metal-fury-beyblade-bb-116/",
          sourceLabel2: "YouTube reference",
          sourceUrl2: "https://youtu.be/jGlfCUEI0SM?t=171"
        }

      ]
    },
    {
      id: "Dark Capricorne 105RF",
      era: "metal-fusion",
      name: "Dark Capricorne",
      combo: "105RF",
      status: "Notes added",
      image: "images/Dark Capricorne/Dark_Capricorne_105RF.webp",
      imageAlt: "Placeholder",
      summary: "Dark Capricorne is another beyblade with a dark metal wheel, and a rubber flat tip as well, both of which we have already covered, but i will show again.",
      observations: [
        {
          component: "Dark metal wheel & Rubber flat tip",
          note: "The midfake metal wheel has slightly worse molding and a bit of a shine to it compared to the authentic.",
          midfakeImage: "images/Dark Capricorne/mid.webp",
          midfakeImageAlt: "Add a close-up of the Dark Capricorne dark metal wheel",
          genuineImage: "images/Dark Capricorne/gen.webp",
          genuineImageAlt: "Add a close-up of the genuine Dark Capricorne dark metal wheel.",
          sourceLabel: "Random Vinted listing",
          sourceUrl: "https://www.vinted.be/items/7395460062-dark-capricorn-bb-56-d-avec-boite-toupie-beyblade-metal-fight-takara-tomy",
          sourceLabel2: "Reddit reference",
          sourceUrl2: "https://www.reddit.com/r/BeybladeMetal/comments/1fndh30/the_dark_capricorn_midfake/"
        }

      ]
    },
    {
      id: "Blitz Unicorno (Striker) 100RSF",
      era: "metal-fury",
      name: "Blitz Unicorno (Striker)",
      combo: "100RSF",
      status: "Notes added",
      image: "images/Blitz Unicorno/BlitzUnicorno.webp",
      imageAlt: "Placeholder",
      summary: "Blitz Unicorno is a popular sought after beyblade, making a midfake like a poison infecting the market, it can be identified in the following ways.",
      observations: [
        {
          component: "Rubber semi-flat tip",
          note: "Like rubber ball tips, the midfake rubber semi-flat tip has a line going through the middle of it, while the genuine one is smooth.",
          midfakeImage: "images/Blitz Unicorno/mid.webp",
          midfakeImageAlt: "Add a close-up of the Blitz Unicorno rubber semi-flat tip",
          genuineImage: "images/Blitz Unicorno/gen.webp",
          genuineImageAlt: "Add a close-up of the genuine Blitz Unicorno component 1.",
          sourceLabel: "Beys and bricks reference",
          sourceUrl: "https://beysandbricks.com/blitz-unicorno-100rsf-metal-fury-beyblade-bb-117/",
          sourceLabel2: "Vinted bey seller reference",
          sourceUrl2: "https://www.vinted.be/member/150480722"
        }
      ]
    },
    {
      id: "Flash Sagittario 230WD",
      era: "metal-fury",
      name: "Flash Sagittario",
      combo: "230WD",
      status: "Notes added",
      image: "images/Flash Sagittario/Flash_Sagittario_230WD.webp",
      imageAlt: "Placeholder",
      summary: "Flash Sagittario is a beyblade with a very subtle midfake, but it has some key red flags to look out for.",
      observations: [
        {
          component: "Facebolt sticker",
          note: "The midfake facebolt sticker has a slightly different texture and color compared to the genuine one.",
          midfakeImage: "images/Flash Sagittario/mid.webp",
          midfakeImageAlt: "Add a close-up of the Flash Sagittario facebolt sticker",
          genuineImage: "images/Flash Sagittario/gen.webp",
          genuineImageAlt: "Add a close-up of the genuine Flash Sagittario component 1.",
          sourceLabel: "Reddit reference",
          sourceUrl: "https://www.reddit.com/r/BeybladeMetal/comments/weh8qj/flash_sagittario_real_vs_midfake_comparison/"
        },
        {
          component: "WD Tip",
          note: "The WD performance tip is more rounded on the midfake version.",
          midfakeImage: "images/Flash Sagittario/mid2.webp",
          midfakeImageAlt: "Add a close-up of the Flash Sagittario WD tip",
          genuineImage: "images/Flash Sagittario/gen2.webp",
          genuineImageAlt: "Add a close-up of the genuine Flash Sagittario WD tip",
          sourceLabel: "Reddit reference",
          sourceUrl: "https://www.reddit.com/r/BeybladeMetal/comments/weh8qj/flash_sagittario_real_vs_midfake_comparison/"
        }
      ]
    },
    {
      id: "Phantom Orion B:D",
      era: "metal-fury",
      name: "Phantom Orion",
      combo: "B:D",
      status: "Notes added",
      image: "images/Phantom Orion/PhantomOrion_BD.webp",
      imageAlt: "Placeholder",
      summary: "Phantom Orion has a few noticable differences between the midfake and genuine version, the facebolt sticker is the most obvious one, but the metal wheel is also a good indicator.",
      observations: [
        {
          component: "Facebolt sticker",
          note: "The midfake facebolt sticker has a slightly different texture and color compared to the genuine one.",
          midfakeImage: "images/Phantom Orion/mid.webp",
          midfakeImageAlt: "Add a close-up of the Phantom Orion facebolt sticker",
          genuineImage: "images/Phantom Orion/gen.webp",
          genuineImageAlt: "Add a close-up of the genuine Phantom Orion component 1.",
          sourceLabel: "Reddit reference",
          sourceUrl: "https://www.reddit.com/r/BeybladeMetal/comments/viuwgx/finally_got_a_real_orion_today_i_have_to_say_the/"
        },
        {
          component: "Phantom Metal wheel",
          note: "The metal wheel detailing on the midfake is pretty much inaccurate to the authentic bey.",
          midfakeImage: "images/Phantom Orion/mid3.webp",
          midfakeImageAlt: "Add a close-up of the Phantom Orion Phantom Metal wheel",
          genuineImage: "images/Phantom Orion/gen3.webp",
          genuineImageAlt: "Add a close-up of the genuine Phantom Orion Phantom Metal wheel",
          sourceLabel: "Reddit reference",
          sourceUrl: "https://www.reddit.com/r/BeybladeMetal/comments/viuwgx/finally_got_a_real_orion_today_i_have_to_say_the/"
        }
      ]
    }
  ]
};
