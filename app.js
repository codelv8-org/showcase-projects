const query = document.querySelector('#query');
const owner = document.querySelector('#owner');
const category = document.querySelector('#category');
const grid = document.querySelector('#projects');
const count = document.querySelector('#results-count');
const empty = document.querySelector('#empty');
const brandNames = { 'codelv8-org': 'CodeLV8', dekwatdesign: 'Dekwatdesign' };
const categories = [...new Set(projects.map(project => project.category))];
for (const name of categories.sort((a, b) => a.localeCompare(b, 'th'))) {
  category.add(new Option(name, name));
}

function makeElement(tag, content, className) {
  const element = document.createElement(tag);
  element.textContent = content;
  if (className) element.className = className;
  return element;
}

function projectCard(project) {
  const card = makeElement('li', '', 'project');
  const heading = document.createElement('h3');
  const link = makeElement('a', project.name);
  link.href = project.url;
  heading.append(link);
  card.append(heading, makeElement('p', brandNames[project.owner] + ' · ' + project.category, 'meta'));
  if (project.description) card.append(makeElement('p', project.description));
  if (project.language) card.append(makeElement('p', project.language, 'language'));
  return card;
}

function render() {
  const terms = query.value.trim().toLocaleLowerCase().split(/\s+/u).filter(Boolean);
  const matches = projects.filter(project => {
    if (owner.value && owner.value !== project.owner) return false;
    if (category.value && category.value !== project.category) return false;
    const searchable = [project.name, project.description, project.language, project.category, brandNames[project.owner]]
      .join(' ').toLocaleLowerCase().replace(/[-_]/g, ' ');
    return terms.every(term => searchable.includes(term) || project.name.toLocaleLowerCase().includes(term));
  });
  grid.replaceChildren(...matches.map(projectCard));
  count.textContent = matches.length === projects.length
    ? projects.length + ' โปรเจกต์'
    : 'แสดง ' + matches.length + ' จาก ' + projects.length + ' โปรเจกต์';
  empty.hidden = matches.length > 0;
}

query.addEventListener('input', render);
owner.addEventListener('change', render);
category.addEventListener('change', render);
document.querySelector('#reset').addEventListener('click', () => {
  query.value = '';
  owner.value = '';
  category.value = '';
  render();
  query.focus();
});
render();
document.querySelector('#controls').hidden = false;
