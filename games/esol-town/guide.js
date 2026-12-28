// The guided start: three small steps in the street for somebody who has never played. Walk, talk to someone, open your card.
// game.js calls Guide.start when a new learner begins, Guide.tick while they walk, and Guide.talked when they stop talking to a neighbour.
window.Guide = (() => {
  const $ = id => document.getElementById(id); let api, step = 0, goal = null, helper = null, place = '', arrow = null, last = null;
  const GOAL = { x: 0, z: -5.9 }; // the other side of the zebra crossing. The traffic stops for people.
  // A yellow arrow that points down at the place to walk to, with a ring on the ground.
  function build() {
    const T = api.THREE, g = new T.Group(), yellow = new T.MeshBasicMaterial({ color: 0xffd23c }), cone = new T.Mesh(new T.ConeGeometry(0.5, 0.9, 20), yellow), stem = new T.Mesh(new T.CylinderGeometry(0.2, 0.2, 0.9, 16), yellow), ring = new T.Mesh(new T.RingGeometry(0.75, 1.05, 36), new T.MeshBasicMaterial({ color: 0xffd23c, side: T.DoubleSide }));
    cone.rotation.x = Math.PI; cone.position.y = 2.2; stem.position.y = 3.1; ring.rotation.x = -Math.PI / 2; ring.position.y = 0.12; g.add(cone, stem, ring); g.position.set(GOAL.x, 0, GOAL.z); api.scene.add(g); return g;
  }
  function start(where) { // where = the first place that the learner needs, for example "the shop"
    end(); place = where; step = 1; helper = api.town.walkers[1]; helper.x = 1.9; helper.z = helper.home; helper.stay = true; arrow = arrow || build(); arrow.visible = true;
    Object.assign(api.me, { x: 0, z: 6.4, sit: false }); api.face(Math.PI); api.walk();
  }
  function end() { if (helper) helper.stay = false; helper = null; if (arrow) arrow.visible = false; step = 0; last = null; }
  function finish() { if (!step) return; end(); api.mem.guided = true; api.save(); api.note(); }
  function go(n) { step = n; if (arrow) arrow.visible = n === 1; if (n === 3 && helper) helper.stay = false; api.note(); }
  function tick(me, dt) { if (step !== 1) return; if (arrow && !api.calm) arrow.position.y = Math.sin(performance.now() / 260) * 0.12; if (Math.hypot(me.x - GOAL.x, me.z - GOAL.z) < 1.6 || Math.hypot(me.x - helper.x, me.z - helper.z) < 2.4) go(2); }
  function talked(turns) { if (step && step < 3 && turns > 0) go(3); }
  function draw(on) { // called by showNote
    $('guide').hidden = !(step && on); if (!step || last === step + api.keys()) return; last = step + api.keys();
    const he = helper && helper.voice === 'f' ? 'her' : 'him', touch = api.coarse, easy = api.mem.easy;
    const [title, text] = [, ['Walk across the road', touch ? 'Put your finger on the left side of the screen, and push up. Walk to the yellow arrow.' : easy ? 'Hold down the ↑ key. Walk to the yellow arrow. The ← and → keys turn you round.' : 'Hold down the W key. Walk to the yellow arrow. Move the mouse to turn round.'],
      [`Talk to ${helper ? helper.name : 'someone'}`, `${touch ? 'Tap the yellow button.' : 'Go near, and press the E key.'} Ask ${he} the way to ${place}. Then say goodbye.`],
      ['Well done!', api.tasks() ? 'You are ready. Start the tasks from your teacher.' : 'You are ready. Open your card. It tells you what to do.']][step];
    $('guidestep').textContent = `Learn to play: ${step} of 3`; $('guidetitle').textContent = title; $('guidetext').textContent = text; $('guidego').hidden = step < 3; $('guidego').textContent = api.tasks() ? 'Start the tasks' : 'Open my card'; $('guideskip').hidden = step > 2;
  }
  function init(a) { api = a; $('guidego').onclick = () => { finish(); api.begin(); }; $('guideskip').onclick = () => { finish(); api.begin(); }; }
  return { init, start, finish, tick, talked, draw, get step() { return step; } };
})();
