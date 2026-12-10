// Content of the MCU Archive. See docs/CONTENT_GUIDE.md before editing.
import { defineEvents } from '@/domain/define';

export default defineEvents('the-incredible-hulk', [
  {
    id: 'bruce-banner-gamma-exposure',
    date: { year: 2005, order: 10 },
    title: 'Gamma exposure turns Bruce Banner into the Hulk',
    text: [
      "At Culver University in Virginia, [Bruce Banner](hulk) and his colleague and girlfriend, [Betty Ross](betty-ross), work on an experiment that her father, General [Thaddeus Ross](thaddeus-ross), tells them is about radiation resistance; it is really his attempt to revive the Army's World War II super-soldier program. Sure of his work, Banner tests it on himself: the gamma exposure turns him into [the Hulk](hulk), who wrecks the lab and puts Betty in the hospital, hurting her father too. Banner runs, and Ross makes him a fugitive from the Army.",
    ],
    locations: [
      'culver-university',
    ],
  },
  {
    id: 'ross-finds-banner-in-brazil',
    date: { year: 2010, order: 44 },
    title: "Ross's men find Bruce Banner in Brazil, and the Hulk breaks out",
    text: [
      'In Rocinha, a favela in Brazil, [Bruce Banner](hulk) has gone five months without turning into the Hulk: a watch warns him before his pulse reaches 200, and an aikido instructor teaches him to breathe. He works at a soda bottling plant and looks for a cure with a scientist he knows only online as ["Mr. Blue"](the-leader-samuel-sterns), to whom he sends a sample of his [blood](object:bruce-banner-blood).',
      'When he cuts his finger at the plant, a drop of his blood falls into a bottle of guarana soda, and in Milwaukee an old man, [Stan Lee](stan-lee-creator), drinks it and gets gamma sickness. Major [Kathleen Sparr](kathleen-sparr) brings the report to General [Thaddeus Ross](thaddeus-ross) at the Pentagon: the soda was bottled in Porto Verde, Brazil. Ross, who has hunted Banner for five years, gathers a team at Fort Johnson, in the Everglades, where General Joe Greller lends him a Royal Marine born in Russia and raised in England, [Emil Blonsky](emil-blonsky-abomination), to take Banner alive.',
      "Blonsky's commandos chase Banner across the rooftops of Rocinha to the bottling plant, where a gang of local toughs catches him first and beats him. His pulse passes 200, and the Hulk tears through the team, throws a forklift at Blonsky and disappears. In Banner's room Ross tells Blonsky that the creature was Banner, and Blonsky asks to be in on the next attempt.",
      'Banner wakes up in a forest in Guatemala and works his way north to Ciudad Hidalgo, in Mexico, where he gets by until he can buy some clothes and head for the United States.',
    ],
    locations: [
      'rocinha',
      'pingo-doce-bottling-plant',
      'milwaukee',
      'the-pentagon',
      'fort-johnson',
      'guatemalan-forest',
      'ciudad-hidalgo',
    ],
    whereabouts: {
      hulk: ['rocinha', 'pingo-doce-bottling-plant', 'rocinha', 'pingo-doce-bottling-plant', 'guatemalan-forest', 'ciudad-hidalgo'],
      'the-leader-samuel-sterns': [],
      'stan-lee-creator': ['milwaukee'],
      'kathleen-sparr': ['the-pentagon', 'fort-johnson', 'rocinha'],
      'thaddeus-ross': ['the-pentagon', 'fort-johnson', 'rocinha'],
      'emil-blonsky-abomination': ['fort-johnson', 'rocinha', 'pingo-doce-bottling-plant', 'rocinha'],
    },
  },
  {
    id: 'hulk-battles-army-at-culver',
    date: { year: 2010, order: 47 },
    title: "The Hulk fights Ross's army and Blonsky at Culver University",
    text: [
      'Two and a half weeks after Brazil, [Banner](hulk) is back at Culver University. His old friend Stanley, who runs a pizza parlor, gives him a room, and Banner bribes a security guard with a pizza to get into his old lab, but the data from the experiment has been erased. [Betty Ross](betty-ross), now dating a psychiatrist, [Leonard](doc-samson), finds him at the pizza parlor, takes him home and gives him a copy of the data she had saved.',
      "Meanwhile [Ross](thaddeus-ross) tells [Blonsky](emil-blonsky-abomination) what Banner never knew: the radiation research was part of the Army's revival of the World War II super-soldier program, and one of its serums was \"very promising\". Blonsky, at 39, wants the body he had ten years before, and Ross has him injected with a low dose of [the serum](object:super-soldier-serum).",
      "Leonard calls Ross, whose troops surround the campus as Banner is about to leave. Banner swallows the flash drive, and when the soldiers gas him in a glass walkway he turns into [the Hulk](hulk); gunfire and sonic cannons made by Stark Industries can't stop him, and he breaks most of Blonsky's bones with a kick. When a helicopter fires at him with Betty in the way, the Hulk shields her and carries her off to the Smoky Mountains, where they shelter from the storm in a cave.",
      "Leonard won't tell Ross where they have gone, and the serum soon has Blonsky back on his feet, \"ready for round three\". Banner and Betty hide in a motel, where he has to stop her kissing him to keep his pulse down, then set off for New York with no cards or phone.",
    ],
    locations: [
      'culver-university',
      'smoky-mountain-national-forest',
    ],
    cast: ['kathleen-sparr'],
    whereabouts: {
      'doc-samson': ['culver-university'],
      'thaddeus-ross': ['culver-university'],
      'emil-blonsky-abomination': ['culver-university'],
      'kathleen-sparr': ['culver-university'],
    },
    alsoIn: ['iron-man-2'],
  },
  {
    id: 'hulk-overpowers-abomination',
    date: { year: 2010, order: 50 },
    title: 'The Hulk defeats the Abomination in Harlem',
    text: [
      "On the way, [Banner](hulk) e-mails his data to [Mr. Blue](the-leader-samuel-sterns), and Ross's team, watching for the aliases \"Mr. Green\" and \"Mr. Blue\" in S.H.I.E.L.D.'s database, finds them. In New York, [Betty](betty-ross) and Banner meet Mr. Blue, Dr. Samuel Sterns, a cell biologist at Grayburn College, uptown. In his lab Sterns sets off a transformation and brings Banner back with [an antidote](object:sterns-antidote), though he can't tell whether it cured him or only stopped that one change.",
      "Sterns then shows them that he has turned the [blood](object:bruce-banner-blood) Banner sent him into a large supply, hoping to cure diseases with it. Banner wants it destroyed, but Ross's snipers tranquilize him and [Blonsky](emil-blonsky-abomination), healed and stronger, knocks him out; Banner and Betty are taken away in Ross's helicopter, and Betty tells [her father](thaddeus-ross) she will never forgive him.",
      "Left behind, Blonsky knocks out Major [Kathleen Sparr](kathleen-sparr), who was questioning Sterns, and makes Sterns give him Banner's blood, despite the warning that its mix with [the serum](object:super-soldier-serum) already in him could be \"an abomination\". He turns into a monster, [the Abomination](emil-blonsky-abomination), and goes on a rampage through Harlem; in the wreck of the lab, a drop of the blood falls into a cut on Sterns' forehead, and his head starts to swell.",
      'Banner talks Ross into letting him go and jumps from the helicopter over Harlem, unsure he can still change, and lands as [the Hulk](hulk). After a long fight around the Apollo Theater, in which he saves Betty and Ross, he chokes the Abomination with a chain, spares him when Betty asks, and escapes.',
      'Thirty-one days later, Banner is hiding in Bella Coola, in British Columbia. Instead of holding the change back, he practices bringing it on, and his eyes turn green as he smiles.',
    ],
    locations: [
      'grayburn-college',
      'harlem',
      'bella-coola',
    ],
    whereabouts: {
      'betty-ross': ['grayburn-college', 'harlem'],
      'thaddeus-ross': ['grayburn-college', 'harlem'],
      'emil-blonsky-abomination': ['grayburn-college', 'harlem'],
      'the-leader-samuel-sterns': ['grayburn-college'],
      'kathleen-sparr': ['grayburn-college'],
    },
  },
  {
    id: 'stark-visits-ross',
    date: { year: 2010, order: 65 },
    title: 'Tony Stark tells General Ross that a team is being put together',
    text: [
      'General [Thaddeus Ross](thaddeus-ross) is drinking in a bar when [Tony Stark](tony-stark) comes up to him. Stark tells him that the super-soldier program "was put on ice for a reason" and that he has always found hardware more reliable; then he asks what Ross would say if he told him they were putting a team together.',
    ],
    locations: [
      'ross-bar',
    ],
    alsoIn: ['one-shot-the-consultant'],
  },
]);
