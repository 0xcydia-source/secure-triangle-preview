(() => {
  'use strict';
  const root = document.getElementById('phases-root');
  if (!root || root.dataset.phasesReady) return;
  root.dataset.phasesReady = 'true';

  const stages = [
    { name: 'Foundation', tag: '01 / Groundwork', title: 'A solid starting point.', text: 'The work begins below the building: preparing the ground and forming the foundation that supports what comes next.', detail: 'Ground preparation · Footings · Slab' },
    { name: 'Structure', tag: '02 / The framework', title: 'The building takes shape.', text: 'Columns, beams and floor framing establish the primary structure and give the building its form.', detail: 'Columns · Beams · Floors' },
    { name: 'Envelope', tag: '03 / Inside meets outside', title: 'Shelter comes together.', text: 'The roof, exterior walls and openings create the building envelope, defining the boundary between inside and out.', detail: 'Roof · Exterior walls · Windows' },
    { name: 'Finishing', tag: '04 / The final layer', title: 'Spaces become places.', text: 'Interior finishes and fixtures bring the spaces together, ready for their intended use.', detail: 'Interiors · Fixtures · Final details' }
  ];

  root.innerHTML = `<div class="phases-shell">
    <div class="phases-heading"><div><p class="phases-eyebrow"><span></span> THE BUILDING JOURNEY</p><h2>From first layer<br>to <em>finished space.</em></h2></div><p class="phases-intro">Every building comes together in layers. Explore a simplified view of the journey, from the ground up.</p></div>
    <div class="phases-main"><div class="phases-visual"><div class="phases-visual-top"><span>THE ANATOMY OF A BUILD</span><span>ILLUSTRATIVE CONCEPT</span></div>
      <svg class="phases-drawing" viewBox="0 0 700 470" role="img" aria-labelledby="phases-svg-title phases-svg-desc"><title id="phases-svg-title">Building construction stages</title><desc id="phases-svg-desc">A simplified building diagram, shown progressively from foundation to completed interior.</desc>
        <defs><pattern id="phases-grid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" fill="none" stroke="#b8c9bd" stroke-width=".7" opacity=".48"/></pattern></defs>
        <rect width="700" height="470" fill="url(#phases-grid)"/><path d="M55 400H645" stroke="#82998b" stroke-width="1"/><path d="M65 408H635" stroke="#b3c3b7" stroke-width="1" stroke-dasharray="3 6"/>
        <g class="phases-layer" data-layer="0"><path d="M155 365L410 365L535 323L278 323Z" fill="#c4a588" stroke="#526e5e" stroke-width="2"/><path d="M155 365V384L410 384V365M410 384L535 342V323" fill="#b99271" stroke="#526e5e" stroke-width="2"/><path d="M177 350L430 350M199 342L451 342M221 335L474 335" stroke="#e5d4c1" stroke-width="1"/></g>
        <g class="phases-layer" data-layer="1"><path d="M188 351V160L405 160V351M405 160L510 124V329M188 160L293 124H510M188 259H405L510 224" fill="none" stroke="#536f60" stroke-width="9" stroke-linejoin="round"/><path d="M299 160V350M405 259L510 224M293 124V160" fill="none" stroke="#708b79" stroke-width="5"/></g>
        <g class="phases-layer" data-layer="2"><path d="M188 160L293 124H510L405 160Z" fill="#678475" stroke="#435f51" stroke-width="3"/><path d="M188 160H405V259H188Z" fill="#dce5d9" fill-opacity=".78" stroke="#607c6a" stroke-width="2"/><path d="M405 160L510 124V224L405 259Z" fill="#c2d4c7" fill-opacity=".84" stroke="#607c6a" stroke-width="2"/><path d="M215 181H275V237H215ZM322 181H380V237H322Z" fill="#a3c0bd" stroke="#607c6a" stroke-width="3"/><path d="M245 181V237M351 181V237" stroke="#e8eee7" stroke-width="3"/><path d="M430 174L485 155V207L430 226Z" fill="#a3c0bd" stroke="#607c6a" stroke-width="3"/></g>
        <g class="phases-layer" data-layer="3"><path d="M188 259H405V351H188Z" fill="#e8e8d9" stroke="#607c6a" stroke-width="2"/><path d="M405 259L510 224V329L405 351Z" fill="#d5dfd1" stroke="#607c6a" stroke-width="2"/><path d="M215 276H276V331H215Z" fill="#adc8c4" stroke="#607c6a" stroke-width="3"/><path d="M245 276V331" stroke="#edf1ea" stroke-width="3"/><path d="M328 282H373V351H328Z" fill="#a77a5f" stroke="#607c6a" stroke-width="2"/><circle cx="363" cy="319" r="2.5" fill="#f4e9d9"/><path d="M438 279L478 265V305L438 319Z" fill="#b5cec7" stroke="#607c6a" stroke-width="2"/><path d="M195 361H401" stroke="#f4e9d9" stroke-width="2"/></g>
        <path d="M120 113H149M134 99V127M560 277H584M572 265V289" stroke="#b6c6ba" stroke-width="1"/><text x="66" y="444" fill="#718b7b" font-size="10" letter-spacing="2">CONCEPT / NOT TO SCALE</text><text x="562" y="444" fill="#718b7b" font-size="10" letter-spacing="2">FIG. 01</text>
      </svg><div class="phases-caption"><span><i></i> PROGRESSIVE LAYERS</span><span class="phases-visual-stage">01 — FOUNDATION</span></div></div>
      <div class="phases-info"><p class="phases-info-kicker">EXPLORE THE PROCESS <span>↗</span></p><div class="phases-content" aria-live="polite" aria-atomic="true"><p class="phases-stage-tag"></p><h3></h3><p class="phases-description"></p><p class="phases-detail"></p></div><div class="phases-controls" aria-label="Construction stages">${stages.map((s, i) => `<button type="button" data-stage="${i}" aria-pressed="${i === 0}"><span class="phases-button-number">0${i + 1}</span><span>${s.name}</span><span class="phases-button-arrow" aria-hidden="true">↗</span></button>`).join('')}</div><p class="phases-note">An illustrative sequence. Actual construction varies by project.</p></div></div></div>`;

  const buttons = [...root.querySelectorAll('[data-stage]')];
  const layers = [...root.querySelectorAll('[data-layer]')];
  function select(index) {
    const stage = stages[index];
    root.querySelector('.phases-stage-tag').textContent = stage.tag;
    root.querySelector('.phases-content h3').textContent = stage.title;
    root.querySelector('.phases-description').textContent = stage.text;
    root.querySelector('.phases-detail').textContent = stage.detail;
    root.querySelector('.phases-visual-stage').textContent = `0${index + 1} — ${stage.name.toUpperCase()}`;
    root.querySelector('#phases-svg-desc').textContent = `Illustrative building diagram showing ${stage.name.toLowerCase()} and the preceding construction layers.`;
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    layers.forEach((layer, i) => { layer.style.display = i <= index ? '' : 'none'; });
  }
  buttons.forEach((button, index) => button.addEventListener('click', () => select(index)));
  select(0);
})();
