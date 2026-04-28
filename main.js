/* =========================================
   ROADMAP — BACKEND JAVA
   main.js  —  lógica da aplicação
   ========================================= */


/* -------------------------
   TEMA CLARO / ESCURO
   ------------------------- */

function setTheme(theme) {
  const root = document.documentElement;

  if (theme === 'dark') {
    root.setAttribute('data-theme', 'dark');
  } else {
    root.removeAttribute('data-theme');
  }

  document.getElementById('btn-light').classList.toggle('active', theme === 'light');
  document.getElementById('btn-dark').classList.toggle('active', theme === 'dark');

  localStorage.setItem('roadmap-theme', theme);
}

function loadSavedTheme() {
  const saved = localStorage.getItem('roadmap-theme');
  if (saved === 'dark') {
    setTheme('dark');
  }
}


/* -------------------------
   RENDER DO ROADMAP
   ------------------------- */

function renderRoadmap() {
  const container = document.getElementById('roadmap');

  ROADMAP_DATA.forEach(function(phase, phaseIndex) {

    // Connector entre fases
    if (phaseIndex > 0) {
      const connector = document.createElement('div');
      connector.className = 'phase-connector';
      connector.innerHTML = '<span class="arrow">↓</span>';
      container.appendChild(connector);
    }

    // Bloco da fase
    const phaseDiv = document.createElement('div');
    phaseDiv.className = 'phase';

    // Header da fase
    phaseDiv.innerHTML =
      '<div class="phase-header">' +
        '<span class="phase-num">' + phase.phase + '</span>' +
        '<span class="phase-name">' + phase.name + '</span>' +
        '<span class="phase-project-note">' + phase.projectNote + '</span>' +
      '</div>' +
      '<div class="nodes" id="phase-nodes-' + phaseIndex + '"></div>';

    container.appendChild(phaseDiv);

    // Nós da fase
    const nodesContainer = document.getElementById('phase-nodes-' + phaseIndex);

    phase.nodes.forEach(function(node, nodeIndex) {
      const nodeEl = document.createElement('div');
      nodeEl.className = 'node';
      nodeEl.setAttribute('data-phase', phaseIndex);
      nodeEl.setAttribute('data-node', nodeIndex);

      nodeEl.innerHTML =
        '<div class="node-top">' +
          '<div class="node-title">' + node.title + '</div>' +
          '<span class="node-badge badge-' + node.badge + '">' + node.badgeLabel + '</span>' +
        '</div>' +
        '<div class="node-desc">' + node.desc + '</div>' +
        (node.projectContext
          ? '<div class="node-project-tag">⬡ ' + node.projectContext + '</div>'
          : '');

      nodeEl.addEventListener('click', function() {
        openPanel(phaseIndex, nodeIndex);
      });

      nodesContainer.appendChild(nodeEl);
    });
  });
}


/* -------------------------
   PAINEL LATERAL
   ------------------------- */

function openPanel(phaseIndex, nodeIndex) {
  const phase = ROADMAP_DATA[phaseIndex];
  const node = phase.nodes[nodeIndex];

  // Atualizar header do painel
  document.getElementById('p-phase').textContent =
    phase.phase + ' — ' + phase.name;

  document.getElementById('p-title').textContent = node.title;

  // Montar corpo do painel
  let html = '';

  // Bloco do projeto
  if (node.projectContext) {
    html +=
      '<div class="panel-project">' +
        '<div class="plabel">na ConstituiçãoAPI</div>' +
        '<p>' + node.projectContext + '</p>' +
      '</div>';
  }

  // O que pesquisar
  html +=
    '<div class="panel-section">' +
      '<h3>O que pesquisar e estudar</h3>' +
      '<ul class="study-list">';

  node.study.forEach(function(item) {
    html += '<li>' + item + '</li>';
  });

  html += '</ul></div>';

  // O que aprofundar
  if (node.deep && node.deep.length > 0) {
    html +=
      '<div class="panel-section">' +
        '<h3>O que aprofundar — para anotar no caderno</h3>' +
        '<ul class="deep-list">';

    node.deep.forEach(function(item) {
      html +=
        '<li class="deep-item">' +
          '<div class="di-title">' + item.title + '</div>' +
          '<div class="di-desc">' + item.desc + '</div>' +
          (item.note ? '<div class="di-note">✎ ' + item.note + '</div>' : '') +
        '</li>';
    });

    html += '</ul></div>';
  }

  // Tags
  html +=
    '<div class="panel-section">' +
      '<h3>Tecnologias e conceitos</h3>' +
      '<div class="tags-row">';

  node.tags.forEach(function(tag) {
    html += '<span class="stag">' + tag + '</span>';
  });

  html += '</div></div>';

  document.getElementById('p-body').innerHTML = html;

  // Destacar nó ativo
  document.querySelectorAll('.node').forEach(function(el) {
    el.classList.remove('active-node');
  });

  const activeNode = document.querySelector(
    '[data-phase="' + phaseIndex + '"][data-node="' + nodeIndex + '"]'
  );
  if (activeNode) {
    activeNode.classList.add('active-node');
  }

  // Abrir painel
  document.getElementById('overlay').classList.add('open');
  document.getElementById('panel').classList.add('open');
}

function closePanel() {
  document.getElementById('overlay').classList.remove('open');
  document.getElementById('panel').classList.remove('open');

  document.querySelectorAll('.node').forEach(function(el) {
    el.classList.remove('active-node');
  });
}


/* -------------------------
   EVENTOS GLOBAIS
   ------------------------- */

document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    closePanel();
  }
});


/* -------------------------
   INICIALIZAÇÃO
   ------------------------- */

loadSavedTheme();
renderRoadmap();