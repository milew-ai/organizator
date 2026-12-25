(function () {
  'use strict';

  var KEY = 'szafa.items.v1';
  var CATS = [
    'Bluzki i koszulki', 'Spodnie i spódnice', 'Sukienki', 'Swetry i bluzy',
    'Kurtki i płaszcze', 'Obuwie', 'Akcesoria', 'Bielizna i skarpety', 'Inne'
  ];

  var items = load();
  var filterCat = 'Wszystkie';

  var $ = function (id) { return document.getElementById(id); };
  var form = $('addForm');
  var grid = $('grid');
  var empty = $('empty');
  var chips = $('chips');
  var search = $('search');
  var onlyFav = $('onlyFav');
  var fColorPick = $('fColorPick');
  var fColor = $('fColor');

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) {}
  }

  function uid() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function normColor(c) {
    c = String(c || '').trim();
    if (/^[0-9a-fA-F]{6}$/.test(c)) c = '#' + c;
    return /^#[0-9a-fA-F]{6}$/.test(c) ? c.toLowerCase() : '#8a8a8a';
  }

  function textColorFor(hex) {
    var r = parseInt(hex.slice(1, 3), 16);
    var g = parseInt(hex.slice(3, 5), 16);
    var b = parseInt(hex.slice(5, 7), 16);
    return (0.299 * r + 0.587 * g + 0.114 * b) > 150 ? '#2f2a24' : '#ffffff';
  }

  function visibleItems() {
    var q = search.value.trim().toLowerCase();
    return items.filter(function (it) {
      if (filterCat !== 'Wszystkie' && it.cat !== filterCat) return false;
      if (onlyFav.checked && !it.fav) return false;
      if (!q) return true;
      return [it.name, it.cat, it.color, it.size, it.season, it.note]
        .join(' ').toLowerCase().indexOf(q) !== -1;
    });
  }

  function renderChips() {
    var counts = {};
    items.forEach(function (it) { counts[it.cat] = (counts[it.cat] || 0) + 1; });
    var cats = ['Wszystkie'].concat(CATS.filter(function (c) { return counts[c]; }));
    chips.innerHTML = cats.map(function (c) {
      var n = c === 'Wszystkie' ? items.length : counts[c];
      return '<button type="button" class="chipbtn' + (c === filterCat ? ' on' : '') +
        '" data-cat="' + esc(c) + '" role="tab" aria-selected="' + (c === filterCat) + '">' +
        esc(c) + ' <span>(' + n + ')</span></button>';
    }).join('');
  }

  function renderStats() {
    var cats = {};
    var fav = 0;
    items.forEach(function (it) {
      cats[it.cat] = true;
      if (it.fav) fav++;
    });
    $('statTotal').textContent = items.length;
    $('statCats').textContent = Object.keys(cats).length;
    $('statFav').textContent = fav;
  }

  function cardHtml(it) {
    var color = normColor(it.color);
    return '<article class="card" data-id="' + esc(it.id) + '">' +
      '<div class="swatch" style="background:' + color + ';color:' + textColorFor(color) + '">' +
        '<span class="cat">' + esc(it.cat) + '</span>' +
      '</div>' +
      '<div class="body">' +
        '<div class="title"><span class="name">' + esc(it.name) + '</span></div>' +
        '<div class="meta">' +
          (it.size ? '<span>rozm. ' + esc(it.size) + '</span>' : '') +
          (it.season ? '<span>' + esc(it.season) + '</span>' : '') +
          '<span>' + esc(it.color) + '</span>' +
        '</div>' +
        (it.note ? '<p class="note">' + esc(it.note) + '</p>' : '') +
        '<div class="actions">' +
          '<button type="button" class="star' + (it.fav ? ' on' : '') + '" data-act="fav" title="' +
            (it.fav ? 'Usuń z ulubionych' : 'Dodaj do ulubionych') + '" aria-label="Ulubione">⭐</button>' +
          '<button type="button" class="del" data-act="del" title="Usuń">Usuń</button>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function render() {
    renderStats();
    renderChips();
    var list = visibleItems();
    grid.innerHTML = list.map(cardHtml).join('');
    empty.hidden = list.length !== 0;
    if (!items.length) {
      empty.textContent = 'Nic tu jeszcze nie ma. Dodaj pierwszą rzecz powyżej albo zaimportuj plik z garderobą.';
    } else if (!list.length) {
      empty.textContent = 'Brak rzeczy pasujących do filtra. Zmień kategorię albo wyczyść wyszukiwanie.';
    }
  }

  // --- formularz ---
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = $('fName').value.trim();
    if (!name) return;
    items.unshift({
      id: uid(),
      name: name,
      cat: $('fCat').value,
      color: normColor($('fColor').value || fColorPick.value),
      size: $('fSize').value.trim(),
      season: $('fSeason').value,
      note: $('fNote').value.trim(),
      fav: $('fFav').checked
    });
    save();
    form.reset();
    $('fColorPick').value = '#3b4a6b';
    $('fColor').value = '#3b4a6b';
    $('fCat').value = CATS[0];
    search.value = '';
    onlyFav.checked = false;
    filterCat = 'Wszystkie';
    render();
    $('fName').focus();
  });

  fColorPick.addEventListener('input', function () { fColor.value = fColorPick.value; });
  fColor.addEventListener('input', function () {
    if (/^#[0-9a-fA-F]{6}$/.test(fColor.value)) fColorPick.value = fColor.value.toLowerCase();
  });

  // --- interakcje listy ---
  grid.addEventListener('click', function (e) {
    var btn = e.target.closest('button[data-act]');
    if (!btn) return;
    var card = btn.closest('.card');
    var id = card && card.getAttribute('data-id');
    var idx = -1;
    for (var i = 0; i < items.length; i++) { if (items[i].id === id) { idx = i; break; } }
    if (idx === -1) return;
    if (btn.getAttribute('data-act') === 'fav') {
      items[idx].fav = !items[idx].fav;
    } else if (btn.getAttribute('data-act') === 'del') {
      if (!confirm('Usunąć „' + items[idx].name + '” z szafy?')) return;
      items.splice(idx, 1);
    }
    save();
    render();
  });

  chips.addEventListener('click', function (e) {
    var b = e.target.closest('.chipbtn');
    if (!b) return;
    filterCat = b.getAttribute('data-cat');
    render();
  });

  search.addEventListener('input', render);
  onlyFav.addEventListener('change', render);

  // --- eksport / import / czyszczenie ---
  $('exportBtn').addEventListener('click', function () {
    var blob = new Blob([JSON.stringify(items, null, 2)], { type: 'application/json' });
    var a = document.createElement('a');
    var d = new Date();
    var stamp = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    a.href = URL.createObjectURL(blob);
    a.download = 'szafa-' + stamp + '.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  });

  $('importFile').addEventListener('change', function (e) {
    var file = e.target.files && e.target.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var arr = JSON.parse(reader.result);
        if (!Array.isArray(arr)) throw new Error('Zły format');
        var clean = arr.filter(function (x) { return x && typeof x.name === 'string'; }).map(function (x) {
          return {
            id: x.id ? String(x.id) : uid(),
            name: String(x.name).slice(0, 80),
            cat: CATS.indexOf(x.cat) !== -1 ? x.cat : 'Inne',
            color: normColor(x.color),
            size: String(x.size || '').slice(0, 16),
            season: ['Cały rok', 'Wiosna–lato', 'Jesień–zima'].indexOf(x.season) !== -1 ? x.season : 'Cały rok',
            note: String(x.note || '').slice(0, 140),
            fav: !!x.fav
          };
        });
        var existing = {};
        items.forEach(function (it) { existing[it.id] = true; });
        clean.forEach(function (it) { if (!existing[it.id]) items.push(it); });
        save();
        render();
        alert('Zaimportowano ' + clean.length + ' rzeczy.');
      } catch (err) {
        alert('Nie udało się wczytać pliku: ' + err.message);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  });

  $('clearBtn').addEventListener('click', function (e) {
    e.preventDefault();
    if (!items.length) return;
    if (!confirm('Wyczyścić całą szafę? Tego nie da się cofnąć.')) return;
    items = [];
    filterCat = 'Wszystkie';
    save();
    render();
  });

  render();
})();
