(() => {
  'use strict';
  const root = document.getElementById('brief-root');
  if (!root) return;

  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const heading = el('div', 'st-brief-heading');
  heading.append(el('p', 'st-brief-kicker', 'A GOOD PLACE TO START'), el('h2', '', 'Tell us what you’re building.'), el('p', '', 'Share a few details and turn your ideas into a simple project brief.'));
  const layout = el('div', 'st-brief-layout');
  const form = el('form', 'st-brief-form');
  form.addEventListener('submit', event => event.preventDefault());
  const fields = {};
  function selectField(key, label, options) {
    const wrapper = el('div', 'st-brief-field');
    const input = el('select');
    input.id = `st-brief-${key}`;
    input.name = key;
    const labelNode = el('label', '', label);
    labelNode.htmlFor = input.id;
    options.forEach((option, index) => {
      const node = el('option', '', option);
      node.value = index === 0 ? '' : option;
      input.append(node);
    });
    wrapper.append(labelNode, input);
    form.append(wrapper);
    fields[key] = input;
  }
  selectField('type', 'Project type', ['Select a project type', 'Building construction', 'Project coordination', 'Fit-out and finishing', 'Other']);
  selectField('phase', 'Project phase', ['Select a project phase', 'Early idea', 'Planning and design', 'Ready to build', 'Already in progress', 'Other']);
  function textField(key, label, placeholder, multiline) {
    const wrapper = el('div', 'st-brief-field');
    const input = el(multiline ? 'textarea' : 'input');
    input.id = `st-brief-${key}`;
    input.name = key;
    input.placeholder = placeholder;
    if (multiline) input.rows = 4;
    else input.type = 'text';
    const labelNode = el('label', '', label);
    labelNode.htmlFor = input.id;
    wrapper.append(labelNode, input);
    form.append(wrapper);
    fields[key] = input;
  }
  textField('location', 'Project location', 'City or region', false);
  const priorityGroup = el('fieldset', 'st-brief-priorities');
  priorityGroup.append(el('legend', '', 'Your priorities'));
  priorityGroup.append(el('p', 'st-brief-hint', 'Select all that apply.'));
  const checks = el('div', 'st-brief-checks');
  ['Quality', 'Budget', 'Timeline', 'Design', 'Sustainability', 'Coordination'].forEach((name, index) => {
    const label = el('label', 'st-brief-check');
    const input = el('input');
    input.type = 'checkbox';
    input.name = 'priorities';
    input.value = name;
    input.id = `st-brief-priority-${index}`;
    label.append(input, el('span', '', name));
    checks.append(label);
  });
  priorityGroup.append(checks);
  form.append(priorityGroup);
  textField('notes', 'Anything else?', 'Tell us about your vision, scope or questions.', true);

  const summary = el('aside', 'st-brief-summary');
  summary.setAttribute('aria-labelledby', 'st-brief-summary-title');
  const summaryTitle = el('h3', '', 'Your project brief');
  summaryTitle.id = 'st-brief-summary-title';
  const summaryIntro = el('p', 'st-brief-summary-intro', 'A starting point for our conversation.');
  const list = el('dl', 'st-brief-list');
  const values = {};
  [['type', 'Project type'], ['phase', 'Project phase'], ['location', 'Location'], ['priorities', 'Priorities'], ['notes', 'Notes']].forEach(([key, label]) => {
    const row = el('div', 'st-brief-row');
    const value = el('dd');
    row.append(el('dt', '', label), value);
    list.append(row);
    values[key] = value;
  });
  const link = el('a', 'st-brief-send', 'OPEN EMAIL DRAFT ↗');
  const disclaimer = el('p', 'st-brief-disclaimer', 'This tool has no backend and does not send or store your information. Opening the email creates a draft in your email app; you choose whether to send it. This brief is not a quote.');
  summary.append(summaryTitle, summaryIntro, list, link, disclaimer);
  layout.append(form, summary);
  root.classList.add('st-brief');
  root.append(heading, layout);

  function update() {
    const data = {
      type: fields.type.value,
      phase: fields.phase.value,
      location: fields.location.value.trim(),
      priorities: Array.from(checks.querySelectorAll('input:checked'), input => input.value).join(', '),
      notes: fields.notes.value.trim()
    };
    const labels = { type: 'Project type', phase: 'Project phase', location: 'Location', priorities: 'Priorities', notes: 'Notes' };
    const lines = Object.keys(labels).map(key => {
      const value = data[key] || 'Not provided';
      values[key].textContent = value;
      return `${labels[key]}: ${value}`;
    });
    const body = `Hello Secure Triangle,\n\nI’d like to discuss a project.\n\n${lines.join('\n')}\n\nThank you.`;
    link.href = `mailto:info@secure-triangle.com?subject=${encodeURIComponent('Project brief enquiry')}&body=${encodeURIComponent(body)}`;
  }
  form.addEventListener('input', update);
  form.addEventListener('change', update);
  update();
})();
