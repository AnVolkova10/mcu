// Content of the MCU Archive. See docs/CONTENT_GUIDE.md before editing.
import { defineEvents } from '@/domain/define';

export default defineEvents('captain-america-the-winter-soldier', [
  {
    id: 'zola-saves-his-mind',
    date: { year: 1972, order: 50 },
    title: 'Dying, Arnim Zola saves his mind on databanks',
    text: [
      "[Arnim Zola](arnim-zola) receives a terminal diagnosis. Science cannot save his body, but his mind, which he finds worth saving, goes onto 200,000 feet of databanks under S.H.I.E.L.D.'s first office at Camp Lehigh.",
    ],
    locations: [
      'camp-lehigh-military-training-base',
    ],
    whereabouts: {
      'arnim-zola': [],
    },
  },
  {
    id: 'winter-soldier-ambush-near-odessa',
    date: { year: 2009, order: 50 },
    title: 'The Winter Soldier ambushes Romanoff near Odessa',
    text: [
      'Escorting a nuclear engineer out of Iran, [Natasha Romanoff](black-widow) has her tires shot out near Odessa, and the car goes over a cliff. She pulls the engineer out, but the [Winter Soldier](bucky-barnes) is waiting: as she covers him, he shoots him straight through her with a Soviet slug that leaves no rifling.',
    ],
    locations: [
      'odessa-cliff-road',
    ],
    whereabouts: {
      'black-widow': [],
      'bucky-barnes': [],
    },
  },
  {
    id: 'rogers-retakes-the-lemurian-star',
    date: { year: 2014, order: 61 },
    title: 'Rogers meets Sam Wilson and retakes the Lemurian Star',
    text: [
      "At dawn in Washington, D.C., [Steve Rogers](steve-rogers), who now works for S.H.I.E.L.D., runs laps around the Reflecting Pool and keeps passing [Sam Wilson](falcon), a former pararescueman of the 58th: \"On your left.\" Sam works at the VA, and the two veterans talk about coming home; Sam tells him to listen to Marvin Gaye's *Trouble Man*. [Natasha Romanoff](black-widow) picks Steve up for a mission.",
      "Pirates led by [Georges Batroc](georges-batroc), a former French intelligence commando at the top of Interpol's Red Notice, have taken the *[Lemurian Star](object:lemurian-star)*, a S.H.I.E.L.D. satellite launch ship in the Indian Ocean, and hold its crew for a billion and a half, Agent [Jasper Sitwell](jasper-sitwell) among them. Steve jumps from a [Quinjet](object:quinjet) onto the deck without a parachute and clears it with his [shield](object:captain-america-shield), while [Brock Rumlow](brock-rumlow)'s S.T.R.I.K.E. team frees the hostages. Steve knocks Batroc out, but Batroc gets away with a grenade while Steve finds Natasha copying the ship's files onto a [drive](object:lemurian-star-drive), on a separate mission from Nick Fury.",
    ],
    locations: [
      'lincoln-memorial-reflecting-pool',
      'lemurian-star',
    ],
    objects: [
      { id: 'lemurian-star', at: ['lemurian-star'] },
      { id: 'quinjet', at: ['lemurian-star'] },
      { id: 'captain-america-shield', at: ['lemurian-star'] },
      { id: 'lemurian-star-drive', at: ['lemurian-star'] },
    ],
    whereabouts: {
      falcon: ['lincoln-memorial-reflecting-pool'],
      'georges-batroc': ['lemurian-star'],
      'jasper-sitwell': ['lemurian-star'],
      'brock-rumlow': ['lemurian-star'],
    },
  },
  {
    id: 'winter-soldier-shoots-fury',
    date: { year: 2014, order: 62 },
    title: 'The Winter Soldier shoots Fury, and Rogers becomes a fugitive',
    text: [
      "At the Triskelion, S.H.I.E.L.D.'s headquarters on an island in the Potomac, [Steve Rogers](steve-rogers) confronts [Nick Fury](fury), who shows him Project Insight: three new [Helicarriers](object:shield-helicarrier) built in bays under the building and linked to satellites launched from the *Lemurian Star*, to kill threats before they act. \"This isn't freedom,\" Steve answers. \"This is fear.\" He walks through the Captain America exhibit at the Smithsonian, visits an old and forgetful [Peggy Carter](peggy-carter) at her care home, and sits in on [Sam Wilson](falcon)'s support group for veterans at the VA.",
      "Fury finds the ship's files locked on his own authority and asks [Alexander Pierce](alexander-pierce), an old friend and the secretary of the World Security Council, to delay Insight. Driving to meet [Maria Hill](maria-hill), he is ambushed by gunmen dressed as police and then by a masked assassin, the [Winter Soldier](bucky-barnes), who flips his armored [SUV](object:furys-suv) with a grenade; Fury escapes through a hole he cuts in the street.",
      "That night Fury is waiting in Steve's apartment. He warns him on his phone's screen that they are being listened to and that S.H.I.E.L.D. is compromised; the Winter Soldier shoots him through the wall, and he hands Steve the [drive](object:lemurian-star-drive): \"Don't trust anyone.\" Steve's neighbor, the nurse he knows as Kate, breaks in as [Agent 13](sharon-carter) of S.H.I.E.L.D., sent by Fury to protect him, while Steve chases the gunman over the rooftops and sees him catch the [shield](object:captain-america-shield) with a [metal arm](object:winter-soldier-arm).",
      "At the hospital Fury dies on the table at 1:03 a.m., Hill takes the body, and Steve hides the drive in a vending machine. At the Triskelion Pierce shows him a live feed of [Batroc](georges-batroc), picked up in Algiers, hints that Fury hired the pirates and asks why Fury came to him; when Steve answers only that Fury told him to trust no one, [Rumlow](brock-rumlow)'s men try to take him in an elevator. Steve beats them, jumps, brings down a [Quinjet](object:quinjet) with his shield and escapes on his [motorcycle](object:captain-america-motorcycle), and Pierce declares him a fugitive.",
      "[Natasha Romanoff](black-widow) has taken the drive. She tells Steve about the Winter Soldier, a ghost credited with more than two dozen killings in fifty years; at an Apple Store in a mall they trace the drive's program to New Jersey, slip past Rumlow's team with a kiss and steal a car.",
    ],
    locations: [
      'triskelion',
      'smithsonian-institution-national-museum',
      'peggy-carter-care-home',
      'washington-veterans-center',
      'seventh-and-d-streets-sw',
      'steve-rogers-apartment-dc',
      'bethesda-hospital',
      'pentagon-city-mall',
    ],
    objects: [
      { id: 'shield-helicarrier', at: ['triskelion'] },
      { id: 'lemurian-star-drive', at: ['triskelion', 'seventh-and-d-streets-sw', 'steve-rogers-apartment-dc', 'bethesda-hospital', 'pentagon-city-mall'] },
      { id: 'furys-suv', at: ['seventh-and-d-streets-sw'] },
      { id: 'captain-america-shield', at: ['steve-rogers-apartment-dc', 'triskelion'] },
      { id: 'winter-soldier-arm', at: ['seventh-and-d-streets-sw', 'steve-rogers-apartment-dc'] },
      { id: 'quinjet', at: ['triskelion'] },
      { id: 'captain-america-motorcycle', at: ['triskelion'] },
    ],
    whereabouts: {
      'steve-rogers': ['triskelion', 'smithsonian-institution-national-museum', 'peggy-carter-care-home', 'washington-veterans-center', 'steve-rogers-apartment-dc', 'bethesda-hospital', 'triskelion', 'bethesda-hospital', 'pentagon-city-mall'],
      fury: ['triskelion', 'seventh-and-d-streets-sw', 'steve-rogers-apartment-dc', 'bethesda-hospital'],
      'peggy-carter': ['peggy-carter-care-home'],
      falcon: ['washington-veterans-center'],
      'alexander-pierce': ['triskelion'],
      'maria-hill': ['bethesda-hospital'],
      'bucky-barnes': ['seventh-and-d-streets-sw', 'steve-rogers-apartment-dc'],
      'sharon-carter': ['steve-rogers-apartment-dc'],
      'georges-batroc': [],
      'brock-rumlow': ['bethesda-hospital', 'triskelion', 'pentagon-city-mall'],
      'black-widow': ['bethesda-hospital', 'pentagon-city-mall'],
    },
  },
  {
    id: 'zola-reveals-hydra-inside-shield',
    date: { year: 2014, order: 63 },
    title: 'Zola reveals the Hydra hidden inside S.H.I.E.L.D. at Camp Lehigh',
    text: [
      "The drive leads [Steve Rogers](steve-rogers) and [Natasha Romanoff](black-widow) to Camp Lehigh, an old Army camp in Wheaton, New Jersey. A munitions bunker too close to the barracks hides S.H.I.E.L.D.'s first office, with a portrait of Howard Stark, and an elevator down to a room of old computers, where the [drive](object:lemurian-star-drive) wakes [Arnim Zola](arnim-zola): his mind lives on in their databanks.",
      "Zola tells them that S.H.I.E.L.D. recruited him after the war and that a new Hydra grew inside it, feeding crises for seventy years until humanity would trade its freedom for security; over a newspaper photo of Howard Stark's car crash, he says: \"Accidents will happen.\" While he stalls them, a S.H.I.E.L.D. missile destroys the bunker ([Zola](arnim-zola) dies in the explosion), and Steve covers Natasha with his [shield](object:captain-america-shield) in a pit under the floor.",
    ],
    locations: [
      'camp-lehigh-military-training-base',
    ],
    objects: [
      { id: 'lemurian-star-drive', at: ['camp-lehigh-military-training-base'] },
      { id: 'captain-america-shield', at: ['camp-lehigh-military-training-base'] },
    ],
    deaths: [
      'arnim-zola',
    ],
  },
  {
    id: 'shield-falls-hydra-exposed',
    date: { year: 2014, order: 64 },
    title: 'S.H.I.E.L.D. falls as Rogers and Romanoff expose Hydra',
    text: [
      "That night [Alexander Pierce](alexander-pierce) gives the [Winter Soldier](bucky-barnes) two new targets at his home and shoots his housekeeper, Renata, who walked in on them. At dawn [Steve Rogers](steve-rogers) and [Natasha Romanoff](black-widow) take refuge with [Sam Wilson](falcon), work out that Pierce sent the missile, and Sam joins them with the last pair of his wings, the [EXO-7 Falcon](object:exo-7-falcon), which they take from Fort Meade. Outside the Occidental, where Senator [Stern](senator-stern) has just whispered \"Hail Hydra\" to [Jasper Sitwell](jasper-sitwell), they seize Sitwell; Natasha kicks him off a rooftop, Sam catches him in mid-air, and Sitwell confesses that Zola's algorithm picks Insight's targets, anyone who is or may become a threat to Hydra, from a TV anchor in Cairo to Bruce Banner and Stephen Strange.",
      "On the expressway to the Triskelion, the Winter Soldier tears Sitwell out of the car and throws him into the traffic, and his men attack from above and below the road; in the street Steve rips off his mask and finds [Bucky Barnes](bucky-barnes), who does not know him. [Brock Rumlow](brock-rumlow)'s men arrest Steve, Sam and a wounded Natasha, but one of the guards in the van is [Maria Hill](maria-hill), who frees them and takes them to a hideout under a dam, where [Nick Fury](fury), who faked his death, is waiting.",
      "In a Hydra vault inside an old bank, technicians repair Bucky's [metal arm](object:winter-soldier-arm), and when he says he knew \"the man on the bridge\", Pierce has his memory wiped before the launch. At the dam Fury's plan is to swap the targeting blades of the three Helicarriers for their own; Steve insists on bringing down S.H.I.E.L.D. along with Hydra, and that morning he takes his old uniform from the Smithsonian, where a guard, [Stan Lee](stan-lee-creator), finds the mannequin empty: \"I am so fired.\"",
      'At the Triskelion, Steve tells every agent that Hydra has taken over S.H.I.E.L.D. under Pierce; a technician refuses to launch the ships and [Agent 13](sharon-carter) holds Rumlow at gunpoint, but the three [Helicarriers](object:shield-helicarrier) rise. Upstairs, Natasha drops her disguise as Councilwoman Hawley, holds Pierce at gunpoint and, once Fury arrives and unlocks the system with a scan of his lost eye, dumps every secret of S.H.I.E.L.D. and Hydra onto the internet, her own past included. Pierce triggers the explosive badges he gave the council members (*the Council* also dead).',
      "Steve and Sam swap the blades on two carriers; on the third the Winter Soldier wrecks Sam's wings and shoots Steve, who puts in the last blade, and Hill turns the carriers' guns on each other. As they fall into the Potomac and onto the Triskelion, Fury shoots Pierce dead, Rumlow is buried under the rubble and Sam leaps from the 41st floor into Fury and Natasha's helicopter. Steve refuses to fight, lets his [shield](object:captain-america-shield) fall into the river and tells Bucky he is with him \"to the end of the line\"; Bucky pulls him out of the water and walks away.",
      'Steve wakes in the hospital with his shield and Sam at his side: "On your left." Natasha tells a Senate subcommittee on Capitol Hill that they need people like her; Stern is arrested, Rumlow survives with burns, Hill goes to work for Stark Industries and Agent 13 for the CIA. At his own grave Fury, officially dead, leaves to hunt Hydra in Europe; Natasha gives Steve a file on the Winter Soldier from Kiev and tells him to call Sharon, Steve and Sam set out after Bucky, and Bucky, in plain clothes, finds his own memorial at the Smithsonian.',
    ],
    locations: [
      'alexander-pierce-residence',
      'sam-wilson-duplex',
      'the-occidental',
      'e-street-expressway',
      'shield-dam-facility',
      'ideal-federal-savings-bank',
      'smithsonian-institution-national-museum',
      'triskelion',
      'insight-helicarriers',
      'bethesda-hospital',
      'united-states-capitol-building',
      'nick-fury-grave',
    ],
    objects: [
      { id: 'exo-7-falcon', at: ['e-street-expressway', 'triskelion', 'insight-helicarriers'] },
      { id: 'winter-soldier-arm', at: ['e-street-expressway', 'ideal-federal-savings-bank', 'insight-helicarriers'] },
      { id: 'shield-helicarrier', at: ['triskelion', 'insight-helicarriers'] },
      { id: 'captain-america-shield', at: ['e-street-expressway', 'triskelion', 'insight-helicarriers', 'bethesda-hospital'] },
    ],
    deaths: [
      'jasper-sitwell',
      { name: 'Renata', note: "Pierce's housekeeper, shot by Pierce" },
      { name: 'Councilman Singh', note: "killed by Pierce's explosive badge" },
      { name: 'Councilman Rockwell', note: "killed by Pierce's explosive badge" },
      { name: 'Councilman Yen', note: "killed by Pierce's explosive badge" },
      'alexander-pierce',
    ],
    whereabouts: {
      'alexander-pierce': ['alexander-pierce-residence', 'ideal-federal-savings-bank', 'triskelion'],
      'bucky-barnes': ['alexander-pierce-residence', 'e-street-expressway', 'ideal-federal-savings-bank', 'insight-helicarriers', 'smithsonian-institution-national-museum'],
      'steve-rogers': ['sam-wilson-duplex', 'the-occidental', 'e-street-expressway', 'shield-dam-facility', 'smithsonian-institution-national-museum', 'triskelion', 'insight-helicarriers', 'bethesda-hospital', 'nick-fury-grave'],
      'black-widow': ['sam-wilson-duplex', 'the-occidental', 'e-street-expressway', 'shield-dam-facility', 'triskelion', 'united-states-capitol-building', 'nick-fury-grave'],
      falcon: ['sam-wilson-duplex', 'the-occidental', 'e-street-expressway', 'shield-dam-facility', 'smithsonian-institution-national-museum', 'triskelion', 'insight-helicarriers', 'triskelion', 'bethesda-hospital', 'nick-fury-grave'],
      'senator-stern': ['the-occidental'],
      'jasper-sitwell': ['the-occidental', 'e-street-expressway'],
      'brock-rumlow': ['e-street-expressway', 'ideal-federal-savings-bank', 'triskelion'],
      'maria-hill': ['e-street-expressway', 'shield-dam-facility', 'triskelion'],
      fury: ['shield-dam-facility', 'triskelion', 'nick-fury-grave'],
      'stan-lee-creator': ['smithsonian-institution-national-museum'],
      'sharon-carter': ['triskelion'],
    },
  },
  {
    id: 'strucker-studies-the-scepter',
    date: { year: 2014, order: 67 },
    title: 'Strucker studies the scepter and the twins who survived it',
    text: [
      "In a Hydra base, [Dr. List](dr-list) fears that the leaked files will expose their work, but Baron [Wolfgang von Strucker](wolfgang-von-strucker) answers that Hydra and S.H.I.E.L.D. are no longer currency: they will feed Hydra's other cells to Captain America and his colorful friends to keep them off their scent. They are studying a [scepter](stone:mind), and of the volunteers they tried it on only the twins survive ([Pietro](pietro) & [Wanda](scarlet-witch)): one runs too fast to see, the other moves blocks with her mind. \"This is the age of miracles,\" Strucker says.",
    ],
    locations: [
      'hydra-research-base',
    ],
    stones: ['mind'],
  },
]);
