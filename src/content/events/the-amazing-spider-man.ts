// Content of the MCU Archive. See docs/CONTENT_GUIDE.md before editing.
import { defineEvents } from '@/domain/define';

export default defineEvents('the-amazing-spider-man', [
  {
    id: 'richard-and-mary-leave-peter',
    date: { year: 1999, approx: true, order: 25 },
    title: 'Richard and Mary Parker leave their son, Peter, with Ben and May',
    text: [
      "Playing hide-and-seek at home one night, four-year-old [Peter Parker](spider-man) finds his father's study broken into. [Richard Parker](richard-parker) gathers the papers he had hidden there and, with his wife, [Mary](mary-parker), drives Peter through the rain to the house of Richard's brother, [Ben](ben-parker), and Ben's wife, [May](may-parker), in Queens.",
      "They tell Peter he will stay there for a little while and tell Ben and May that he doesn't like crust on his sandwiches and sleeps with a little light on. Richard tells his son to be good, and the couple leave without saying where they are going.",
    ],
    locations: [
      'parker-house-forest-hills',
    ],
  },
  {
    id: 'oscorp-spider-bites-peter',
    date: { year: 2012, order: 40 },
    title: 'An Oscorp spider bites Peter Parker, and his uncle Ben is killed',
    text: [
      "At Midtown Science High School, [Peter Parker](spider-man), a senior who lives with his uncle [Ben](ben-parker) and his aunt [May](may-parker) in Queens, refuses to photograph [Flash Thompson](flash-thompson) bullying a classmate and gets beaten up, and [Gwen Stacy](gwen-stacy) draws Flash away. That night, clearing a flooded basement, Peter finds his father's old briefcase and learns from Ben that his father worked at Oscorp with [Dr. Curt Connors](curt-connors-lizard).",
      "Passing himself off as an intern, Peter joins a tour of Oscorp Tower led by Gwen, Connors's head intern. He overhears Connors's superior, [Dr. Rajit Ratha](rajit-ratha), say that [Norman Osborn](norman-osborn) is dying and needs Connors's work, slips into a lab where genetically modified spiders spin biocable, and one bites him on the neck. On the subway home, with his [skateboard](object:peter-parker-skateboard), he wakes up with the strength and grip of a spider.",
      "Peter visits Connors at home and tells him he is [Richard Parker](richard-parker)'s son. Connors says their work on cross-species genetics was mocked until Richard bred the spiders, and that Richard then vanished with his research; Peter gives him his father's [decay rate algorithm](object:decay-rate-algorithm), the piece his work was missing, and Connors invites him to the tower.",
      "At school Peter humiliates Flash on the basketball court and shatters the backboard, and Ben, who has had to switch shifts to see the principal, tells him to pick up May at nine. Peter asks Gwen out and then spends the evening at Oscorp, where Connors's [formula](object:cross-species-formula), completed with the algorithm, lets a three-legged mouse regrow its leg, and he forgets May.",
      "Ben tells Peter that his father believed that if you could do good things for other people you had a moral obligation to do them, and Peter storms out. At a corner store the clerk won't sell him milk two cents short, and Peter lets a thief run off with the till; Ben, out looking for Peter, grabs the thief, the gun goes off, and Ben dies in the street. The police show Peter a sketch of the killer, who has a star tattooed on his left hand.",
    ],
    locations: [
      'midtown-science-high-school',
      'parker-house-forest-hills',
      'oscorp-tower',
    ],
    objects: [
      { id: 'decay-rate-algorithm', at: ['parker-house-forest-hills', 'oscorp-tower'] },
      { id: 'peter-parker-skateboard', at: ['midtown-science-high-school', 'oscorp-tower'] },
      'cross-species-formula',
    ],
    deaths: [
      'ben-parker',
    ],
    whereabouts: {
      'spider-man': ['midtown-science-high-school', 'parker-house-forest-hills', 'oscorp-tower', 'parker-house-forest-hills', 'midtown-science-high-school', 'oscorp-tower', 'parker-house-forest-hills'],
      'gwen-stacy': ['midtown-science-high-school', 'oscorp-tower', 'midtown-science-high-school'],
      'flash-thompson': ['midtown-science-high-school'],
      'ben-parker': ['parker-house-forest-hills', 'midtown-science-high-school', 'parker-house-forest-hills'],
      'may-parker': ['parker-house-forest-hills'],
      'curt-connors-lizard': ['oscorp-tower'],
      'rajit-ratha': ['oscorp-tower'],
      'norman-osborn': [],
      'richard-parker': [],
    },
  },
  {
    id: 'spider-man-stops-the-lizard',
    date: { year: 2012, order: 50 },
    title: 'Spider-Man stops the Lizard, and Captain Stacy dies',
    text: [
      "[Flash](flash-thompson) tells Peter he is sorry about his uncle. With the police sketch, [Peter](spider-man) hunts men who look like the killer; he builds [web-shooters](object:web-shooters) that fire Oscorp's biocable, models a mask on a luchador poster and makes himself a spandex [suit](object:spider-man-suit). Outside police headquarters, Gwen's father, [Captain George Stacy](captain-stacy), calls the masked vigilante an anarchist as a crook webbed by Spider-Man drops behind him, and after Spider-Man leaves a car thief webbed to a wall, Stacy notes that thirty-eight of New York's finest lost to one guy in a unitard. At home, [May](may-parker) waits up for Peter and tells him that secrets have a cost.",
      'At Oscorp, [Ratha](rajit-ratha) orders [Connors](curt-connors-lizard) to start human trials to save [Norman Osborn](norman-osborn). When Connors refuses, Ratha fires him, reminds him that [Richard Parker](richard-parker) said the same thing about fifteen years before, and takes the [formula](object:cross-species-formula) to test on veterans at a hospital in Brooklyn as a flu shot. Alone in his lab, Connors injects himself and wakes up with a new right arm.',
      "That Thursday [Gwen](gwen-stacy) invites Peter to dinner. He comes in by the fire escape, clashes with her father over the masked vigilante and, on the roof, shows Gwen who he is, and they kiss. Turned into a giant lizard, Connors goes after Ratha's car on the Williamsburg Bridge and throws cars over the side; Spider-Man catches them, lends his mask to a boy, Jack, to help him out of a burning car, and gives the boy's father his name.",
      "The next day Peter finds Connors alone in his lab, elated, and realizes he is the creature. Stacy, whose daughter Connors has just recommended for college, laughs him out of his office but orders everything on Connors. That night the Lizard wounds Peter in the sewers and finds the camera he left behind; Peter limps to Gwen's room and tells her that stopping Connors is his responsibility, because he gave him the equation.",
      "The Lizard comes for Peter at school, where the librarian, [Stan Lee](stan-lee-creator), keeps listening to music while they fight behind him. In the sewers Peter finds his lab and learns that Connors means to spread the formula over the city from the top of Oscorp Tower with the [Ganali device](object:ganali-device), and he asks Gwen to make an [antidote](object:lizard-antidote) in Oscorp's lab. Surfacing near Canal Street, the Lizard turns police officers into lizards and heads north on Seventh Avenue.",
      "Stacy unmasks the wounded Spider-Man, recognizes Peter and lets him go. Jack's father has the crane operators on Sixth Avenue swing their booms over the street to give him a path, and on the roof of Oscorp Tower, while Stacy holds the Lizard off, Peter swaps the antidote into the device, and its cloud turns Connors and the officers back. Dying of the wounds the Lizard gave him, Stacy tells Peter that the city needs him and makes him promise to leave Gwen out of it.",
      "Connors is arrested. Peter watches Stacy's funeral from a rooftop, tells Gwen he can't see her anymore, and she guesses that her father made him promise. May tells him that if there's one thing he is, it's good, and he listens again to the voicemail [Ben](ben-parker) left him the night he died. Late to class again, Peter tells his teacher it won't happen again; told not to make promises he can't keep, he whispers to Gwen that those are the best kind.",
      "In his cell, Connors is visited by a man in the shadows, [Gustav Fiers](gustav-fiers), who asks whether he told the boy the truth about his father. Connors says he didn't and tells him to leave Peter alone.",
    ],
    locations: [
      'midtown-science-high-school',
      'nypd-headquarters-bowling-green',
      'parker-house-forest-hills',
      'oscorp-tower',
      'stacy-apartment',
      'williamsburg-bridge',
      'canal-street-sewers',
    ],
    objects: [
      { id: 'web-shooters', at: ['nypd-headquarters-bowling-green', 'williamsburg-bridge', 'canal-street-sewers', 'midtown-science-high-school', 'canal-street-sewers', 'oscorp-tower'] },
      { id: 'spider-man-suit', at: ['williamsburg-bridge', 'canal-street-sewers', 'midtown-science-high-school', 'canal-street-sewers', 'oscorp-tower'] },
      { id: 'ganali-device', at: ['oscorp-tower'] },
      'cross-species-formula',
      'lizard-antidote',
    ],
    deaths: [
      'captain-stacy',
    ],
    whereabouts: {
      'spider-man': ['midtown-science-high-school', 'nypd-headquarters-bowling-green', 'parker-house-forest-hills', 'midtown-science-high-school', 'stacy-apartment', 'williamsburg-bridge', 'oscorp-tower', 'nypd-headquarters-bowling-green', 'canal-street-sewers', 'stacy-apartment', 'midtown-science-high-school', 'canal-street-sewers', 'oscorp-tower', 'parker-house-forest-hills', 'midtown-science-high-school'],
      'gwen-stacy': ['midtown-science-high-school', 'stacy-apartment', 'oscorp-tower', 'midtown-science-high-school'],
      'captain-stacy': ['nypd-headquarters-bowling-green', 'stacy-apartment', 'nypd-headquarters-bowling-green', 'oscorp-tower'],
      'curt-connors-lizard': ['oscorp-tower', 'williamsburg-bridge', 'oscorp-tower', 'canal-street-sewers', 'midtown-science-high-school', 'canal-street-sewers', 'oscorp-tower'],
      'rajit-ratha': ['oscorp-tower', 'williamsburg-bridge'],
      'may-parker': ['parker-house-forest-hills'],
      'flash-thompson': ['midtown-science-high-school'],
      'stan-lee-creator': ['midtown-science-high-school'],
      'ben-parker': [],
      'norman-osborn': [],
      'richard-parker': [],
      'gustav-fiers': [],
    },
  },
]);
