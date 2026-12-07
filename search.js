document.addEventListener('DOMContentLoaded', function() {
  const searchForm = document.querySelector('form');
  const searchInput = document.querySelector('.search');
  const searchButton = document.querySelector('.search_but');
  const resultsDiv = document.createElement('div');
  resultsDiv.id = 'search-results';
  document.body.appendChild(resultsDiv);

  const search = function(searchTerm) {
    event.preventDefault();
    highlightTerm(searchTerm);
  };

  searchButton.addEventListener('click', function(event) {
    const searchTerm = searchInput.value.toLowerCase();
    search(searchTerm);
  });

  searchInput.addEventListener('keyup', function(event) {
    if (event.key === 'Enter') {
      const searchTerm = searchInput.value.toLowerCase();
      search(searchTerm);
    }
  });

  function highlightTerm(searchTerm) {
    removeHighlights();
    resultsDiv.innerHTML = '';

    const allTextNodes = getAllTextNodes(document.body);
    let found = false;

    allTextNodes.forEach(node => {
      const text = node.textContent.toLowerCase();
      if (text.includes(searchTerm)) {
        found = true;
        highlight(node, searchTerm);
      }
    });

    if (!found) {
      const noResults = document.createElement('p');
      noResults.textContent = 'Слово не найдено.';
      resultsDiv.appendChild(noResults);
    }
  }

  function highlight(node, searchTerm) {
    const regex = new RegExp('(' + searchTerm + ')', 'gi');
    const newText = node.textContent.replace(regex, '<span style="background-color:#49b6f5e0;">$1</span>');
    const newTextNode = document.createElement('span');
    newTextNode.innerHTML = newText;
    node.parentNode.replaceChild(newTextNode, node);
  }

  function removeHighlights() {
    const highlightedSpans = document.querySelectorAll('span[style*="background-color:#49b6f5e0"]');
    highlightedSpans.forEach(span => {
      const parent = span.parentNode;
      const text = span.textContent;
      parent.replaceChild(document.createTextNode(text), span);
    });
  }

  function getAllTextNodes(node) {
    let textNodes = [];
    function recurse(node) {
      if (node.nodeType === Node.TEXT_NODE && node.textContent.trim() !== '') {
        textNodes.push(node);
      } else {
        for (let i = 0; i < node.childNodes.length; i++) {
          recurse(node.childNodes[i]);
        }
      }
    }
    recurse(node);
    return textNodes;
  }
});