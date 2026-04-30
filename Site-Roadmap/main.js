/* =========================================
   ROADMAP — BACKEND JAVA
   main.js  —  lógica da aplicação
   ========================================= */

/* Quantos itens de estudo mostrar no card */
var PREVIEW_COUNT = 3;


/* -------------------------
   TEMA CLARO / ESCURO
   ------------------------- */

function setTheme(theme) {
  var root = document.documentElement;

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
  var saved = localStorage.getItem('roadmap-theme');
  if (saved === 'dark') {
    setTheme('dark');
  }
}


/* -------------------------
   RENDER DO ROADMAP
   ------------------------- */

function renderRoadmap() {
  var container = document.getElementById('roadmap');

  /* Contador global de passos, contínuo entre fases */
  var stepCounter = 0;

  ROADMAP_DATA.forEach(function(phase, phaseIndex) {

    /* Bloco da fase */
    var phaseDiv = document.createElement('div');
    phaseDiv.className = 'phase';

    /* Número romano ou etapa abreviada para o marcador */
    var markerLabel = String(phaseIndex + 1);

    /* Header da fase */
    var header = document.createElement('div');
    header.className = 'phase-header';
    header.innerHTML =
      '<div class="phase-marker">' + markerLabel + '</div>' +
      '<div class="phase-header-text">' +
        '<span class="phase-num">' + phase.phase + '</span>' +
        '<span class="phase-name">' + phase.name + '</span>' +
      '</div>' +
      '<span class="phase-project-note">' + phase.projectNote + '</span>';

    phaseDiv.appendChild(header);

    /* Container dos nós */
    var nodesDiv = document.createElement('div');
    nodesDiv.className = 'nodes';
    nodesDiv.id = 'phase-nodes-' + phaseIndex;

    /* Nós */
    phase.nodes.forEach(function(node, nodeIndex) {
      stepCounter++;
      var currentStep = stepCounter;

      /* Linha da timeline */
      var row = document.createElement('div');
      row.className = 'node-row';
      row.setAttribute('data-phase', phaseIndex);
      row.setAttribute('data-node', nodeIndex);

      /* Marcador de passo */
      var stepMarker = document.createElement('div');
      stepMarker.className = 'step-marker';
      stepMarker.textContent = currentStep;

      /* Card */
      var card = document.createElement('div');
      card.className = 'node';

      /* Preview: primeiros N itens de estudo */
      var previewHtml = '';
      if (node.study && node.study.length > 0) {
        var visibleItems = node.study.slice(0, PREVIEW_COUNT);
        var remaining = node.study.length - PREVIEW_COUNT;

        previewHtml = '<div class="node-study-preview">';
        visibleItems.forEach(function(item) {
          previewHtml += '<div class="preview-item">' + item + '</div>';
        });
        if (remaining > 0) {
          previewHtml += '<div class="preview-more">+ ' + remaining + ' tópicos</div>';
        }
        previewHtml += '</div>';
      }

      /* Tag do projeto */
      var projectHtml = '';
      if (node.projectContext) {
        projectHtml =
          '<div class="node-project-tag">⬡ ' + node.projectContext + '</div>';
      }

      card.innerHTML =
        '<div class="node-top">' +
          '<div class="node-title">' + node.title + '</div>' +
          '<span class="node-badge badge-' + node.badge + '">' + node.badgeLabel + '</span>' +
        '</div>' +
        '<div class="node-desc">' + node.desc + '</div>' +
        previewHtml +
        projectHtml +
        '<div class="node-hint">ver detalhes completos →</div>';

      /* Evento de clique */
      row.addEventListener('click', function() {
        openPanel(phaseIndex, nodeIndex);
      });

      row.appendChild(stepMarker);
      row.appendChild(card);
      nodesDiv.appendChild(row);
    });

    phaseDiv.appendChild(nodesDiv);
    container.appendChild(phaseDiv);
  });
}


/* -------------------------
   PAINEL LATERAL
   ------------------------- */

function openPanel(phaseIndex, nodeIndex) {
  var phase = ROADMAP_DATA[phaseIndex];
  var node = phase.nodes[nodeIndex];

  /* Header */
  document.getElementById('p-phase').textContent =
    phase.phase + ' — ' + phase.name;
  document.getElementById('p-title').textContent = node.title;

  /* Corpo */
  var html = '';

  /* Bloco do projeto */
  if (node.projectContext) {
    html +=
      '<div class="panel-project">' +
        '<div class="plabel">na ConstituiçãoAPI</div>' +
        '<p>' + node.projectContext + '</p>' +
      '</div>';
  }

  /* O que pesquisar — lista completa */
  html +=
    '<div class="panel-section">' +
      '<h3>O que pesquisar e estudar</h3>' +
      '<ul class="study-list">';

  node.study.forEach(function(item) {
    html += '<li>' + item + '</li>';
  });

  html += '</ul></div>';

  /* O que aprofundar */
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

  /* Tags */
  html +=
    '<div class="panel-section">' +
      '<h3>Tecnologias e conceitos</h3>' +
      '<div class="tags-row">';

  node.tags.forEach(function(tag) {
    html += '<span class="stag">' + tag + '</span>';
  });

  html += '</div></div>';

  document.getElementById('p-body').innerHTML = html;

  /* Destacar linha ativa */
  document.querySelectorAll('.node-row').forEach(function(el) {
    el.classList.remove('active-row');
  });

  var activeRow = document.querySelector(
    '.node-row[data-phase="' + phaseIndex + '"][data-node="' + nodeIndex + '"]'
  );
  if (activeRow) {
    activeRow.classList.add('active-row');
  }

  /* Abrir */
  document.getElementById('overlay').classList.add('open');
  document.getElementById('panel').classList.add('open');
}

function closePanel() {
  document.getElementById('overlay').classList.remove('open');
  document.getElementById('panel').classList.remove('open');

  document.querySelectorAll('.node-row').forEach(function(el) {
    el.classList.remove('active-row');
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