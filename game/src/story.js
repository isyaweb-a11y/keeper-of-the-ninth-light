// story.js — the whole adventure on paper: items, scenes, hotspots, dialogue
// and the puzzle chain. The storm is coming, the Ninth Light is dark, and the
// midnight ferry is counting on Wren. Bram the ferryman remembers kindness.

import { S, flag, setFlag, has, give, remove } from './state.js';

export const ITEMS = {
  'oil-can-empty': { name: 'empty oil can', look: 'The keeper\u2019s oil can. Bone dry, and faintly apologetic about it.' },
  'oil-can-full': { name: 'full oil can', look: 'Full of lamp oil. It sloshes with purpose.' },
  matches: { name: 'tin of matches', look: 'Strike-anywhere matches. The tin says KEEP DRY, in the tone of a woman who has seen things.' },
  scissors: { name: 'wick scissors', look: 'Heavy brass scissors for trimming the lamp wick. Also excellent for opening letters dramatically.' },
  net: { name: 'fishing net', look: 'Bram\u2019s landing net. Smells of mackerel and low tide.' },
  spectacles: { name: 'Bram\u2019s spectacles', look: 'Round spectacles, one arm bent. A barnacle has started a family on the frame.' },
  wrench: { name: 'brass wrench', look: 'A satisfying wrench. The kind that makes rust nervous.' },
  mint: { name: 'sea-mint leaves', look: 'Sea-mint from the cliff garden. Smells like a cold morning feels.' },
  kettle: { name: 'kettle', look: 'The cottage kettle, still warm from the stove embers.' },
  tea: { name: 'cup of mint tea', look: 'Hot mint tea. Steam curls up like it has somewhere better to be.' },
  fish: { name: 'a mackerel', look: 'One mackerel, recently deceased, still optimistic.' },
};

// Combining two inventory items: only the tea matters, the rest is commentary.
export const COMBINES = {
  'kettle+mint': (api) => {
    remove('kettle'); remove('mint'); give('tea');
    api.sfx('pour');
    api.toast('Made: cup of mint tea');
    api.think('Mint tea. Bram pretends not to like it. Bram is a liar.');
  },
};

export function objectiveText() {
  if (flag('lampLit') && flag('gearsWound')) return 'The Ninth Light is burning. The ferry will see her way home.';
  if (flag('lampLit')) return 'The lamp is lit. Now wind the clockwork so the beam turns.';
  if (flag('oilPoured') && flag('wickTrimmed')) return 'Oil in, wick trimmed. Strike a match, keeper.';
  if (flag('oilPoured')) return 'Oil\u2019s in. Trim that charred wick before lighting anything.';
  if (flag('wickTrimmed')) return 'Wick trimmed. The lamp still wants oil.';
  if (has('oil-can-full')) return 'A full oil can. Up to the lamp room, then: pour, trim, light.';
  if (flag('tapOpen')) return 'The tap turns now. Fill the oil can at the barrel.';
  if (has('wrench')) return 'Wrench in hand. That rusted oil tap on the dock doesn\u2019t stand a chance.';
  if (has('spectacles')) return 'Bram\u2019s spectacles, rescued. He\u2019ll open his toolbox for these.';
  if (flag('bramAsked') && has('net')) return 'Spectacles in the tide pool, net in hand. Scoop gently.';
  if (flag('bramAsked')) return 'Bram lost his spectacles in the tide pools. A net would help. His net, ideally.';
  if (flag('tapStuck')) return 'The oil tap is rusted shut. I need a wrench, and Bram\u2019s toolbox is locked.';
  if (has('oil-can-empty')) return 'Empty can. The oil barrel is down on the dock.';
  if (flag('readLog')) return 'Lamp dark, storm coming, ferry at midnight. Oil first: the can is by the cottage door.';
  return 'The light is out and the storm is coming. Check the keeper\u2019s logbook in the cottage.';
}

function bramTopics(api) {
  const topics = [];
  topics.push({
    text: 'About the lamp\u2026',
    run: (a) => {
      a.say('Bram', flag('lampLit')
        ? 'There she burns. Knew you had it in you, keeper.'
        : 'Dark as a coal cellar up there. Your gran never let that lamp sleep through a storm.');
      a.say('Wren', 'Gran also wrestled eels for fun. I\u2019m working on it.');
      bramTopics(a);
    },
  });
  if (!flag('bramAsked') && !flag('toolboxOpen')) {
    topics.push({
      text: 'I need your wrench. The oil tap is rusted shut.',
      run: (a) => {
        setFlag('bramAsked');
        a.say('Bram', 'Wrench is in my toolbox. Toolbox has a combination lock. Combination is written on the lid.');
        a.say('Wren', 'And you can\u2019t read the lid because\u2026?');
        a.say('Bram', 'Lost my spectacles. Tide pools, this morning. Something glinted, something splashed, and dignity left the harbour.');
        a.say('Wren', 'I\u2019ll fish them out. Try not to lose the harbour meanwhile.');
        bramTopics(a);
      },
    });
  }
  topics.push({
    text: 'How\u2019s the ferry?',
    run: (a) => {
      a.say('Bram', 'She comes in at midnight, storm or no storm, with the mail and Mrs. Abernathy\u2019s prize marrow.');
      a.say('Bram', 'No light, no harbour. She\u2019ll have to stand off the rocks till morning, and the marrow will have opinions.');
      bramTopics(a);
    },
  });
  if (flag('teaGiven')) {
    topics.push({
      text: 'More tea?',
      run: (a) => {
        a.say('Bram', 'You\u2019re spoiling me, keeper. Your gran charged a penny a cup and complained about the mint.');
        bramTopics(a);
      },
    });
  }
  topics.push({
    text: 'Back to work.',
    run: (a) => a.say('Bram', 'Mind the gull. He\u2019s been promoted twice and it\u2019s gone to his head.'),
  });
  api.choices(topics);
}

export const SCENES = {
  dock: {
    name: 'Gullharbour Dock',
    walkBand: { top: 462, bottom: 598 },
    scaleFar: 0.76, scaleNear: 1.04,
    spawn: [560, 548],
    hotspots: [
      {
        id: 'bram', name: 'Bram the ferryman', verb: 'Talk to',
        x: 398, y: 330, w: 110, h: 190, stand: [520, 540],
        look: (api) => api.think('Bram. Ferryman, gossip, and the only man alive who can read weather in a teacup.'),
        use: (api) => {
          if (has('spectacles') && !flag('toolboxOpen')) {
            remove('spectacles');
            setFlag('toolboxOpen');
            api.sfx('unlock');
            api.say('Wren', 'One pair of spectacles, lightly barnacled.');
            api.say('Bram', 'My eyes! I can see the harbour again. And the gull. Worse luck.');
            api.say('Bram', 'Toolbox is open, keeper. Wrench is yours. Mind you bring it back shinier.');
            return;
          }
          if (!flag('bramMet')) {
            setFlag('bramMet');
            api.say('Bram', 'Evening, keeper. You\u2019ve seen the sky, I take it.');
            api.say('Wren', 'I\u2019ve seen the sky, the sea, and my own bad decisions. The lamp\u2019s out, Bram.');
            api.say('Bram', 'Then we\u2019d best fix that before midnight, hadn\u2019t we?');
          }
          bramTopics(api);
        },
        useItem: {
          tea: (api) => {
            remove('tea'); setFlag('teaGiven');
            api.sfx('pickup');
            api.say('Wren', 'Mint tea. No charge, don\u2019t make it weird.');
            api.say('Bram', '\u2026Your gran would have charged a penny and complained about the mint.');
            api.say('Bram', 'Thank you, Wren. I\u2019ll remember this when the storm\u2019s telling lies about us.');
          },
          fish: (api) => api.say('Bram', 'That\u2019s Miso\u2019s tax, keeper. I don\u2019t touch the cat\u2019s tax.'),
        },
      },
      {
        id: 'toolbox', name: 'Bram\u2019s toolbox', verb: 'Open',
        x: 556, y: 428, w: 104, h: 62, stand: [608, 545],
        look: (api) => api.think(flag('toolboxOpen')
          ? 'Open. Tools arranged by size and superstition.'
          : 'Locked. The combination is written on the lid in handwriting only Bram\u2019s spectacles can read.'),
        use: (api) => {
          if (!flag('toolboxOpen')) {
            api.sfx('deny');
            api.think('Locked tight. I need Bram, and Bram needs his spectacles.');
            return;
          }
          if (!has('wrench') && !flag('tapOpen')) {
            give('wrench');
            api.sfx('clank');
            api.toast('Taken: brass wrench');
            api.think('The famous wrench. Heavier than it looks, like most responsibilities.');
          } else {
            api.think('Screwdrivers, twine, and a tin labelled EMERGENCY BISCUITS. Empty. Typical.');
          }
        },
      },
      {
        id: 'barrel', name: 'oil barrel', verb: 'Use',
        x: 706, y: 392, w: 96, h: 128, stand: [752, 552],
        look: (api) => api.think(flag('tapOpen')
          ? 'Lamp oil, ready to pour. It smells of pennies and patience.'
          : 'The oil barrel. Its tap has rusted into a small orange monument.'),
        use: (api) => {
          if (!flag('tapOpen')) {
            setFlag('tapStuck');
            api.sfx('creak');
            api.think('The tap won\u2019t budge. Rust has tenure here. I need a wrench.');
            return;
          }
          if (has('oil-can-empty')) {
            remove('oil-can-empty'); give('oil-can-full');
            api.sfx('pour');
            api.toast('Filled: oil can');
            api.think('Full to the brim. Careful up the stairs, keeper.');
          } else if (has('oil-can-full')) {
            api.think('The can is already full. Any more and I\u2019d be wearing it.');
          } else {
            api.think('Oil, plenty of it. I just need the can from the cottage.');
          }
        },
        useItem: {
          wrench: (api) => {
            if (flag('tapOpen')) { api.think('It turns sweetly now. No need to show off.'); return; }
            setFlag('tapOpen');
            api.sfx('clank');
            api.say('Wren', 'Come on\u2026 come on\u2026 there. Rust: nil. Keeper: one.');
          },
          'oil-can-empty': (api) => {
            if (!flag('tapOpen')) {
              setFlag('tapStuck');
              api.sfx('deny');
              api.think('I can hold the can under it all night; the tap still won\u2019t turn. Wrench first.');
              return;
            }
            remove('oil-can-empty'); give('oil-can-full');
            api.sfx('pour');
            api.toast('Filled: oil can');
            api.think('Full to the brim. Careful up the stairs, keeper.');
          },
        },
      },
      {
        id: 'net', name: 'fishing net', verb: 'Take',
        x: 826, y: 330, w: 74, h: 150, stand: [862, 545],
        visible: () => !has('net') && !flag('spectaclesFound'),
        look: (api) => api.think('Bram\u2019s landing net, hanging on its post like it pays rent.'),
        use: (api) => {
          give('net');
          api.sfx('pickup');
          api.toast('Taken: fishing net');
          api.think('Borrowing this. Bram would insist, if he could see me take it.');
        },
      },
      {
        id: 'boat', name: 'the ferry boat', verb: 'Look at',
        x: 52, y: 330, w: 300, h: 130, stand: [300, 535],
        look: (api) => api.think('The Gullharbour ferry. She\u2019s carried mail, marrows, and at least one runaway wedding.'),
        use: (api) => api.think('No sailing tonight. My job is the light, not the leaving.'),
      },
      {
        id: 'gull', name: 'the gull', verb: 'Talk to',
        x: 196, y: 268, w: 76, h: 62, stand: [300, 535],
        look: (api) => api.think('The harbour gull. Promoted twice, as Bram says. It shows.'),
        use: (api) => {
          api.sfx('gull');
          api.say('Wren', 'Evening, Captain.');
          api.narrate('The gull considers her, and finds her adequate.');
        },
      },
      {
        id: 'fish-bucket', name: 'bucket of mackerel', verb: 'Take from',
        x: 316, y: 470, w: 62, h: 52, stand: [352, 552],
        visible: () => !has('fish') && !flag('catFed'),
        look: (api) => api.think('Today\u2019s mackerel. Miso the cat collects her tax from this bucket.'),
        use: (api) => {
          give('fish');
          api.sfx('pickup');
          api.toast('Taken: a mackerel');
          api.think('One for Miso. A fed cat is a cat who isn\u2019t sitting on the lamp mechanism.');
        },
      },
      {
        id: 'notice', name: 'harbour notice board', verb: 'Read',
        x: 1096, y: 356, w: 96, h: 118, stand: [1128, 548],
        look: (api) => api.narrate('NOTICES: Ferry midnight, weather permitting. Lost: one spectacles, sentimental. Found: one gull, promoted.'),
        use: (api) => api.narrate('NOTICES: Ferry midnight, weather permitting. Lost: one spectacles, sentimental. Found: one gull, promoted.'),
      },
      {
        id: 'bell', name: 'harbour bell', verb: 'Ring',
        x: 1006, y: 318, w: 64, h: 120, stand: [1036, 545],
        look: (api) => api.think('The harbour bell. Rung for arrivals, departures, and showing off.'),
        use: (api) => {
          api.sfx('bell');
          if (!flag('bellRung')) {
            setFlag('bellRung');
            api.narrate('The bell rolls out over the water. Somewhere, a ship\u2019s cat lifts its head.');
          } else {
            api.think('Once is tradition. Twice is showing off. \u2026Tempting, though.');
          }
        },
      },
      {
        id: 'cottage-door', name: 'keeper\u2019s cottage', verb: 'Enter',
        x: 916, y: 372, w: 78, h: 112, stand: [952, 540],
        look: (api) => api.think('Home. Kettle, logbook, cat, and a hundred years of keepers looking over my shoulder.'),
        use: (api) => api.goto('quarters', 430, 545),
      },
      {
        id: 'to-pools', name: 'path to the tide pools', verb: 'Walk to',
        x: 0, y: 470, w: 120, h: 130, stand: [110, 560],
        look: (api) => api.think('The cliff path to the tide pools and the little garden Gran planted.'),
        use: (api) => api.goto('pools', 1140, 552),
      },
    ],
  },

  quarters: {
    name: 'Keeper\u2019s Cottage',
    walkBand: { top: 478, bottom: 600 },
    scaleFar: 0.8, scaleNear: 1.06,
    spawn: [430, 545],
    hotspots: [
      {
        id: 'logbook', name: 'keeper\u2019s logbook', verb: 'Read',
        x: 548, y: 392, w: 110, h: 54, stand: [600, 552],
        look: (api) => {
          setFlag('readLog');
          api.narrate('LOG, in Gran\u2019s hand: \u201cStorm by midnight. Ferry due. If the lamp dies, keeper: oil, trim the wick, then light. In that order, Wren.\u201d');
          api.think('She underlined \u201cin that order\u201d twice. Message received, Gran.');
        },
        use: (api) => {
          setFlag('readLog');
          api.narrate('LOG: \u201cOil, trim the wick, then light. In that order, Wren. And feed the cat.\u201d');
        },
      },
      {
        id: 'oil-can', name: 'oil can', verb: 'Take',
        x: 478, y: 500, w: 56, h: 62, stand: [505, 565],
        visible: () => !has('oil-can-empty') && !has('oil-can-full') && !flag('oilPoured'),
        look: (api) => api.think('The oil can, by the door where it always lives. Empty, naturally.'),
        use: (api) => {
          give('oil-can-empty');
          api.sfx('pickup');
          api.toast('Taken: empty oil can');
        },
      },
      {
        id: 'matches', name: 'tin of matches', verb: 'Take',
        x: 1078, y: 238, w: 58, h: 44, stand: [1100, 545],
        visible: () => !has('matches'),
        look: (api) => api.think('Matches on the mantel shelf, kept dry and out of Miso\u2019s reach. Mostly.'),
        use: (api) => {
          give('matches');
          api.sfx('pickup');
          api.toast('Taken: tin of matches');
        },
      },
      {
        id: 'scissors', name: 'wick scissors', verb: 'Take',
        x: 1148, y: 232, w: 52, h: 66, stand: [1160, 545],
        visible: () => !has('scissors') && !flag('wickTrimmed'),
        look: (api) => api.think('The wick scissors on their hook. Gran sharpened them every Sunday and judged everyone with them.'),
        use: (api) => {
          give('scissors');
          api.sfx('pickup');
          api.toast('Taken: wick scissors');
        },
      },
      {
        id: 'kettle', name: 'kettle', verb: 'Take',
        x: 942, y: 318, w: 76, h: 58, stand: [978, 552],
        visible: () => !has('kettle') && !has('tea') && !flag('teaGiven'),
        look: (api) => api.think('The kettle, warm on the stove. Tea solves most harbour problems. The rest need a wrench.'),
        use: (api) => {
          give('kettle');
          api.sfx('clank');
          api.toast('Taken: kettle');
        },
      },
      {
        id: 'stove', name: 'iron stove', verb: 'Look at',
        x: 896, y: 376, w: 140, h: 140, stand: [962, 558],
        look: (api) => api.think('Embers, banked low. The cottage smells of woodsmoke and lamp oil, which is to say: home.'),
        use: (api) => api.think('Warm enough. Save the coal for after the storm, when I\u2019ll want a hero\u2019s breakfast.'),
      },
      {
        id: 'cat', name: 'Miso the cat', verb: 'Pet',
        x: 640, y: 492, w: 96, h: 66, stand: [612, 568],
        look: (api) => api.think(flag('catFed')
          ? 'Miso, fed and magnanimous. The harbour runs on her approval.'
          : 'Miso, lighthouse cat, ninth of her name. She is owed a mackerel and knows it.'),
        use: (api) => {
          api.sfx('cat');
          if (!flag('catPetted')) {
            setFlag('catPetted');
            api.narrate('Miso permits exactly four strokes, then audits the hand that fed her.');
          } else {
            api.narrate('Miso purrs like a small, smug engine.');
          }
        },
        useItem: {
          fish: (api) => {
            remove('fish'); setFlag('catFed');
            api.sfx('cat');
            api.narrate('The mackerel vanishes with dignity. Miso\u2019s tax is paid; the lamp mechanism is safe tonight.');
          },
        },
      },
      {
        id: 'window', name: 'cottage window', verb: 'Look out',
        x: 108, y: 84, w: 232, h: 226, stand: [225, 540],
        look: (api) => api.think('The storm is stacking clouds like plates. Out there, the ferry is feeling her way toward a dark harbour.'),
        use: (api) => api.think('No time for weather-watching. The light, Wren. The light.'),
      },
      {
        id: 'stairs-up', name: 'stairs to the lamp room', verb: 'Climb',
        x: 1180, y: 300, w: 100, h: 220, stand: [1196, 552],
        look: (api) => api.think('Ninety-one steps. Gran counted them every night and cursed the ninety-first.'),
        use: (api) => api.goto('lamp', 1120, 552),
      },
      {
        id: 'door-out', name: 'cottage door', verb: 'Leave',
        x: 384, y: 216, w: 84, h: 258, stand: [428, 548],
        look: (api) => api.think('Out to the dock, the barrel, and Bram\u2019s opinions.'),
        use: (api) => api.goto('dock', 952, 545),
      },
    ],
  },

  pools: {
    name: 'Tide Pools & Gran\u2019s Garden',
    walkBand: { top: 452, bottom: 598 },
    scaleFar: 0.74, scaleNear: 1.04,
    spawn: [1140, 552],
    hotspots: [
      {
        id: 'tide-pool', name: 'the deep tide pool', verb: 'Search',
        x: 420, y: 452, w: 400, h: 140, stand: [620, 486],
        look: (api) => api.think(flag('spectaclesFound')
          ? 'A small world in a rock bowl: anemones, shrimp, and one crab with ambitions.'
          : 'Something glints down there among the anemones. Round. Spectacle-shaped.'),
        use: (api) => {
          if (flag('spectaclesFound')) {
            api.think('Just anemones now, waving like they\u2019re at a parade.');
            return;
          }
          if (has('net')) {
            api.think('Bare hands in a tide pool is how you meet the crab personally. The net, Wren.');
          } else {
            api.sfx('splash');
            api.think('Too deep and too cold to reach, and something down there just pinched at me. I need a net.');
          }
        },
        useItem: {
          net: (api) => {
            if (flag('spectaclesFound')) { api.think('Nothing left to scoop but compliments for the anemones.'); return; }
            setFlag('spectaclesFound');
            give('spectacles');
            api.sfx('splash');
            api.toast('Found: Bram\u2019s spectacles');
            api.think('Got them. One barnacle, slightly offended, comes along for the ride.');
          },
        },
      },
      {
        id: 'herbs', name: 'sea-mint patch', verb: 'Pick',
        x: 96, y: 396, w: 170, h: 84, stand: [210, 530],
        visible: () => !has('mint') && !has('tea') && !flag('teaGiven'),
        look: (api) => api.think('Gran\u2019s sea-mint. She said it cures colds, tempers, and most ferrymen.'),
        use: (api) => {
          give('mint');
          api.sfx('pickup');
          api.toast('Taken: sea-mint leaves');
        },
      },
      {
        id: 'crab', name: 'the crab', verb: 'Talk to',
        x: 852, y: 522, w: 84, h: 54, stand: [880, 562],
        look: (api) => api.think('A crab of unusual confidence. It has seen the spectacles. It is saying nothing.'),
        use: (api) => {
          api.say('Wren', 'You saw nothing.');
          api.narrate('The crab raises one claw. A salute, or a threat. With crabs it\u2019s both.');
        },
      },
      {
        id: 'standing-stone', name: 'carved standing stone', verb: 'Read',
        x: 1004, y: 236, w: 104, h: 240, stand: [1052, 540],
        look: (api) => api.narrate('Carved deep, in an old hand: \u201cNINE LIGHTS WE KEPT. THE NINTH KEEPS US.\u201d'),
        use: (api) => api.think('Eight lights lost to storms and time. Ours is the ninth. No pressure, then.'),
      },
      {
        id: 'to-dock', name: 'path back to the dock', verb: 'Walk to',
        x: 1150, y: 440, w: 130, h: 160, stand: [1170, 558],
        look: (api) => api.think('Back down to the dock, Bram, and the oil barrel.'),
        use: (api) => api.goto('dock', 130, 558),
      },
    ],
  },

  lamp: {
    name: 'The Lamp Room',
    walkBand: { top: 478, bottom: 600 },
    scaleFar: 0.8, scaleNear: 1.06,
    spawn: [1120, 552],
    hotspots: [
      {
        id: 'lamp', name: 'the great lamp', verb: 'Tend',
        x: 512, y: 150, w: 256, h: 300, stand: [640, 556],
        look: (api) => {
          if (flag('lampLit')) api.think('She burns. The lens throws her heart out over the water in a turning ribbon.');
          else if (flag('oilPoured') && flag('wickTrimmed')) api.think('Oil in, wick trimmed neat. All she wants now is a match.');
          else if (flag('oilPoured')) api.think('Oil in, but the wick is a charred little chimney. Trim it before lighting.');
          else if (flag('wickTrimmed')) api.think('Wick trimmed. The reservoir is dry as a sermon, though.');
          else api.think('The great lamp, cold and dark. Oil, trim, light. In that order, as Gran underlined twice.');
        },
        use: (api) => {
          if (flag('lampLit')) { api.think('Burn, then. Burn like you mean it.'); return; }
          if (has('oil-can-full')) { pourOil(api); return; }
          if (has('scissors') && !flag('wickTrimmed')) { trimWick(api); return; }
          if (has('matches') && flag('oilPoured') && flag('wickTrimmed')) { lightLamp(api); return; }
          api.think('Oil, trim, light. I\u2019m missing a step, and the logbook knows which.');
        },
        useItem: {
          'oil-can-full': (api) => pourOil(api),
          scissors: (api) => trimWick(api),
          matches: (api) => {
            if (!flag('oilPoured')) { api.sfx('deny'); api.think('Lighting a dry lamp just makes smoke and regrets. Oil first.'); return; }
            if (!flag('wickTrimmed')) { api.sfx('deny'); api.think('That charred wick would smoke the lens black. Trim it first.'); return; }
            lightLamp(api);
          },
          'oil-can-empty': (api) => api.think('An empty can and good intentions won\u2019t light anything. Fill it at the dock barrel.'),
        },
      },
      {
        id: 'gears', name: 'clockwork gears', verb: 'Wind',
        x: 812, y: 330, w: 130, h: 170, stand: [872, 556],
        look: (api) => api.think(flag('gearsWound')
          ? 'The clockwork turns the lens, slow and sure, the way it has for a hundred years.'
          : 'The clockwork that turns the lens. It wants winding, and a lit lamp to be worth turning.'),
        use: (api) => {
          if (flag('gearsWound')) { api.think('Turning. Turning. The harbour breathes out.'); return; }
          if (!flag('lampLit')) {
            api.sfx('gears');
            api.think('I could wind it now, but a turning dark lens helps nobody. Light first.');
            return;
          }
          setFlag('gearsWound');
          api.sfx('gears');
          api.say('Wren', 'There. Turn, old girl. Show them the way home.');
          api.endGame();
        },
      },
      {
        id: 'balcony', name: 'balcony door', verb: 'Look out',
        x: 120, y: 190, w: 130, h: 290, stand: [220, 552],
        look: (api) => api.think(flag('lampLit')
          ? 'Out on the black water, a ship\u2019s lights answer ours. She\u2019s turning for the harbour mouth.'
          : 'Black water, white teeth of rock, and somewhere out there a ferry feeling for a harbour that isn\u2019t lit.'),
        use: (api) => api.think('The balcony can wait. The lamp can\u2019t.'),
      },
      {
        id: 'lens-shelf', name: 'shelf of spare lenses', verb: 'Look at',
        x: 1010, y: 250, w: 150, h: 120, stand: [1080, 552],
        look: (api) => api.think('Spare lenses, polishing cloths, and Gran\u2019s notebook: \u201cThe light is a promise. Keep it boring and keep it lit.\u201d'),
        use: (api) => api.think('Everything polished, everything labelled. Gran ran a tight tower.'),
      },
      {
        id: 'stairs-down', name: 'stairs down', verb: 'Descend',
        x: 1186, y: 320, w: 94, h: 220, stand: [1206, 556],
        look: (api) => api.think('Ninety-one steps down. The ninety-first still owes me an apology.'),
        use: (api) => api.goto('quarters', 1196, 552),
      },
    ],
  },
};

function pourOil(api) {
  if (flag('oilPoured')) { api.think('She\u2019s full. Any more oil and she\u2019d be soup.'); return; }
  remove('oil-can-full');
  give('oil-can-empty');
  setFlag('oilPoured');
  api.sfx('pour');
  api.think('Oil in, slow and steady. One step of Gran\u2019s order done.');
}

function trimWick(api) {
  if (flag('wickTrimmed')) { api.think('Trimmed neat already. Gran would nod, once.'); return; }
  setFlag('wickTrimmed');
  api.sfx('clank');
  api.think('Snip. The wick stands neat as a Sunday collar.');
}

function lightLamp(api) {
  if (flag('lampLit')) return;
  setFlag('lampLit');
  api.sfx('match');
  api.sfx('lampWhoosh');
  api.say('Wren', 'Come on, old girl\u2026 there you are. There you are.');
  api.narrate('The Ninth Light wakes, and throws her first ribbon of gold across the storm.');
  api.think('Now wind the clockwork, so the beam turns and the ferry can read it.');
}

// Lines for the epilogue card: the game remembers what the player did.
export function epilogueLines() {
  const lines = [
    'The beam turns. Out on the black water the midnight ferry',
    'answers with her horn, and turns for home.',
    '',
  ];
  if (flag('teaGiven')) lines.push('Bram raises his empty cup to the light. He remembers the tea.');
  if (flag('catFed')) lines.push('Miso, tax paid, watches from the lamp-room rail like royalty.');
  else if (flag('catPetted')) lines.push('Miso permits the harbour to continue existing.');
  if (flag('bellRung')) lines.push('The harbour bell\u2019s note still hangs over the water.');
  lines.push('', 'Nine lights they kept. The ninth keeps us.', '', '— The End —');
  return lines;
}

export { S };
