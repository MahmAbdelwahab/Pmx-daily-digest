// PMx Weekly Digest Search — lunr.js integration
(function () {
  'use strict';

  var searchInput = document.getElementById('search-input');
  var resultsContainer = document.getElementById('search-results');
  var idx = null;
  var documents = Object.create(null);
  var baseUrlMeta = document.querySelector('meta[name="baseurl"]');
  var base = baseUrlMeta ? baseUrlMeta.content.replace(/\/$/, '') : '';
  var safeBase = /^(?:\/[A-Za-z0-9._~-]+)*$/;
  var digestUrl = /^\/digests\/[0-9]{4}\/[0-9]{2}\/[0-9]{2}\/[A-Za-z0-9][A-Za-z0-9_-]*\/$/;

  if (!safeBase.test(base) || /\s/.test(base) ||
      base.split('/').some(function (part) { return part === '.' || part === '..'; })) {
    return;
  }

  function loadIndex() {
    fetch(base + '/assets/search-index.json')
      .then(function (response) { return response.json(); })
      .then(function (data) {
        data.forEach(function (doc) { documents[doc.id] = doc; });
        idx = lunr(function () {
          this.ref('id');
          this.field('title', { boost: 10 });
          this.field('tags', { boost: 5 });
          this.field('authors', { boost: 3 });
          this.field('excerpt');
          this.field('body');
          data.forEach(function (doc) { this.add(doc); }, this);
        });
        renderQuery();
      });
  }

  function append(parent, tag, className, value) {
    var element = document.createElement(tag);
    if (className) element.className = className;
    if (value) element.textContent = value;
    return parent.appendChild(element);
  }

  function renderResults(results) {
    resultsContainer.replaceChildren();
    var rows = results.map(function (result) { return documents[result.ref]; })
      .filter(function (doc) {
        return doc && typeof doc.url === 'string' && doc.url.endsWith('/') && digestUrl.test(doc.url);
      });
    if (!rows.length) {
      append(resultsContainer, 'p', '', 'No digests found.');
      return;
    }
    rows.slice(0, 20).forEach(function (doc) {
      var article = append(resultsContainer, 'article', 'digest-summary');
      var heading = append(article, 'h2');
      var link = append(heading, 'a', '', doc.title);
      link.href = base + doc.url;
      var metadata = append(article, 'div', 'post-meta');
      append(metadata, 'time', '', doc.date);
      if (doc.journal) append(metadata, 'span', 'journal', doc.journal);
      var tags = append(article, 'div', 'post-tags');
      (doc.tags || '').split(',').map(function (tag) { return tag.trim(); })
        .filter(Boolean).forEach(function (tag) { append(tags, 'span', 'tag tag-topic', tag); });
      if (doc.excerpt) append(article, 'p', 'excerpt', doc.excerpt);
    });
  }

  function renderQuery() {
    var query = searchInput.value.trim();
    if (!query || !idx) {
      resultsContainer.replaceChildren();
      return;
    }
    renderResults(idx.search(query));
  }

  function debounce(fn, delay) {
    var timer;
    return function () {
      clearTimeout(timer);
      timer = setTimeout(fn, delay);
    };
  }

  searchInput.addEventListener('input', debounce(renderQuery, 200));
  loadIndex();
})();
