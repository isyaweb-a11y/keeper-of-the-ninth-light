// test-hooks.js — the maker's workbench: ?autopilot=1 plays the whole game
// start to ending and reports, ?shot=<name> stages the four screenshots, and
// window.__gameTest lets a headless browser drive and inspect the game.

import { S, resetGame, setFlag, give } from './state.js';
import { SCENES, COMBINES } from './story.js';

export function installTestHooks(api, engine) {
  const params = new URLSearchParams(window.location.search);

  function drainDialogue(pickText) {
    let guard = 0;
    while (S.dialogue.length && guard++ < 200) {
      const entry = S.dialogue[0];
      if (entry.choices) {
        const wanted = pickText
          ? entry.choices.find((c) => c.text.includes(pickText))
          : entry.choices[entry.choices.length - 1];
        S.dialogue.shift();
        (wanted || entry.choices[entry.choices.length - 1]).run(api);
        pickText = null;
      } else {
        engine.advanceDialogue();
      }
    }
  }

  function use(hotspotId, itemId) {
    const hotspot = SCENES[S.scene].hotspots.find((h) => h.id === hotspotId);
    if (!hotspot) throw new Error(`no hotspot ${hotspotId} in ${S.scene}`);
    engine.interactWith(hotspot, itemId || null);
    drainDialogue();
  }

  function look(hotspotId) {
    const hotspot = SCENES[S.scene].hotspots.find((h) => h.id === hotspotId);
    hotspot.look(api);
    drainDialogue();
  }

  // Plays the intended solution, kindnesses included, and checks the ending.
  function runAutopilot() {
    const report = { steps: [], ok: false };
    const step = (name, fn) => { fn(); report.steps.push(name); };
    try {
      S.testMode = true;
      engine.startGame();
      drainDialogue();
      step('ring the harbour bell', () => use('bell'));
      step('take a mackerel for Miso', () => use('fish-bucket'));
      step('enter the cottage', () => use('cottage-door'));
      step('read the logbook', () => look('logbook'));
      step('take the oil can', () => use('oil-can'));
      step('take the matches', () => use('matches'));
      step('take the wick scissors', () => use('scissors'));
      step('take the kettle', () => use('kettle'));
      step('feed Miso', () => use('cat', 'fish'));
      step('back to the dock', () => use('door-out'));
      step('try the rusted tap', () => use('barrel'));
      step('ask Bram for the wrench', () => {
        const bram = SCENES.dock.hotspots.find((h) => h.id === 'bram');
        engine.interactWith(bram, null);
        drainDialogue('wrench');
      });
      step('borrow the fishing net', () => use('net'));
      step('walk to the tide pools', () => use('to-pools'));
      step('pick sea-mint', () => use('herbs'));
      step('scoop the spectacles', () => use('tide-pool', 'net'));
      step('brew mint tea', () => {
        COMBINES['kettle+mint'](api);
        drainDialogue();
      });
      step('return to the dock', () => use('to-dock'));
      step('give Bram his spectacles', () => use('bram'));
      step('give Bram the tea', () => use('bram', 'tea'));
      step('take the wrench', () => use('toolbox'));
      step('free the oil tap', () => use('barrel', 'wrench'));
      step('fill the oil can', () => use('barrel', 'oil-can-empty'));
      step('enter the cottage again', () => use('cottage-door'));
      step('climb to the lamp room', () => use('stairs-up'));
      step('pour the oil', () => use('lamp', 'oil-can-full'));
      step('trim the wick', () => use('lamp', 'scissors'));
      step('light the lamp', () => use('lamp', 'matches'));
      step('wind the clockwork', () => use('gears'));
      S.time += 10; // let the ending arrive
      report.flags = { ...S.flags };
      report.inventory = [...S.inventory];
      report.scene = S.scene;
      report.ok = !!(
        S.flags.lampLit && S.flags.gearsWound && S.flags.teaGiven &&
        S.flags.catFed && S.flags.bellRung && S.flags.toolboxOpen
      );
    } catch (err) {
      report.error = String(err && err.stack || err);
    }
    window.__gameTest.result = report;
    console.log('AUTOPILOT_RESULT ' + JSON.stringify(report));
    return report;
  }

  // Stage a screenshot: real game state, real render, nothing composited.
  function stageShot(name) {
    resetGame();
    S.testMode = true; // dialogue fully shown, no typewriter half-lines
    S.mouse.inside = true;
    if (name === 'cover') {
      S.scene = 'dock';
      give('oil-can-empty'); give('matches'); give('scissors');
      S.wren.x = 676; S.wren.y = 554; S.wren.facing = -1;
      S.mouse.x = 608; S.mouse.y = 462; // over the toolbox
      api.say('Bram', 'Dark as a coal cellar up there, keeper. Ferry\u2019s due at midnight, storm or no storm.');
    } else if (name === 'quarters') {
      S.scene = 'quarters';
      give('matches'); give('scissors'); give('kettle');
      S.wren.x = 772; S.wren.y = 558; S.wren.facing = -1;
      S.mouse.x = 604; S.mouse.y = 424; // over the logbook
      api.think('Oil, trim, light. In that order. Gran underlined it twice.');
    } else if (name === 'pools') {
      S.scene = 'pools';
      give('net'); give('mint'); give('matches');
      S.selected = 'net';
      S.wren.x = 486; S.wren.y = 502; S.wren.facing = 1;
      S.mouse.x = 620; S.mouse.y = 518; // over the deep pool
      api.think('Something glints down there. Round. Spectacle-shaped. Hold still, you.');
    } else if (name === 'lamp') {
      S.scene = 'lamp';
      setFlag('oilPoured'); setFlag('wickTrimmed');
      setFlag('lampLit'); setFlag('gearsWound'); setFlag('catFed');
      give('oil-can-empty'); give('matches'); give('scissors');
      S.wren.x = 424; S.wren.y = 558; S.wren.facing = 1;
      S.mouse.x = 876; S.mouse.y = 402; // over the gears
      api.think('There you are, old girl. Show them the way home.');
    }
  }

  window.__gameTest = {
    state: S,
    runAutopilot,
    stageShot,
    result: null,
  };

  if (params.has('shot')) {
    stageShot(params.get('shot'));
  }
  if (params.has('autopilot')) {
    setTimeout(runAutopilot, 60);
  }
}
