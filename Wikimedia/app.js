// Elementos del DOM
const searchInput = document.getElementById('search-input');
const searchButton = document.getElementById('search-button');
const keywordsList = document.getElementById('keywords-list');
const entryDisplay = document.getElementById('entry-display');
const suggestionsContainer = document.getElementById('suggestions-container');

// Función para mostrar todas las palabras clave en la lista
function displayKeywords() {
    keywordsList.innerHTML = '';
    Object.keys(wikiData).sort().forEach(keyword => {
        const li = document.createElement('li');
        li.textContent = wikiData[keyword].title;
        li.addEventListener('click', () => {
            // Remover clase activa de todos los elementos
            document.querySelectorAll('#keywords-list li').forEach(item => {
                item.classList.remove('active');
            });
            // Agregar clase activa al elemento clickeado
            li.classList.add('active');
            displayEntry(keyword);
        });
        keywordsList.appendChild(li);
    });
}

// Función para mostrar una entrada específica
function displayEntry(keyword) {
    if (wikiData[keyword]) {
        const entry = wikiData[keyword];
        entryDisplay.innerHTML = `
            <h1 class="entry-title">${entry.title}</h1>
            <div class="entry-content">${entry.content}</div>
        `;
        
        // Actualizar la lista para marcar el elemento activo
        document.querySelectorAll('#keywords-list li').forEach(item => {
            item.classList.remove('active');
            if (item.textContent === entry.title) {
                item.classList.add('active');
            }
        });
        
        // Ocultar sugerencias
        hideSuggestions();
    } else {
        entryDisplay.innerHTML = `
            <div class="empty-state">
                <h2>Concepto no encontrado</h2>
                <p>No se encontró información para "${keyword}".</p>
            </div>
        `;
    }
}

// Función para buscar coincidencias
function findMatches(searchTerm) {
    const normalizedSearch = searchTerm.toLowerCase().trim();
    if (!normalizedSearch) return [];
    
    return Object.keys(wikiData).filter(key => {
        const normalizedKey = key.toLowerCase();
        const normalizedTitle = wikiData[key].title.toLowerCase();
        return normalizedKey.includes(normalizedSearch) || 
               normalizedTitle.includes(normalizedSearch);
    });
}

// Función para mostrar sugerencias
function showSuggestions(matches) {
    suggestionsContainer.innerHTML = '';
    
    if (matches.length === 0) {
        const noResults = document.createElement('div');
        noResults.className = 'suggestion-item';
        noResults.textContent = 'No se encontraron resultados';
        suggestionsContainer.appendChild(noResults);
    } else {
        matches.forEach(key => {
            const suggestion = document.createElement('div');
            suggestion.className = 'suggestion-item';
            suggestion.innerHTML = highlightMatch(wikiData[key].title, searchInput.value);
            suggestion.addEventListener('click', () => {
                displayEntry(key);
            });
            suggestionsContainer.appendChild(suggestion);
        });
    }
    
    suggestionsContainer.style.display = 'block';
}

// Función para resaltar coincidencias en el texto
function highlightMatch(text, searchTerm) {
    if (!searchTerm) return text;
    
    const regex = new RegExp(`(${searchTerm})`, 'gi');
    return text.replace(regex, '<span class="suggestion-highlight">$1</span>');
}

// Función para ocultar sugerencias
function hideSuggestions() {
    suggestionsContainer.style.display = 'none';
}

// Función para buscar una entrada
function searchEntry() {
    const searchTerm = searchInput.value.trim();
    if (searchTerm) {
        const matches = findMatches(searchTerm);
        
        if (matches.length === 1) {
            // Si hay solo un resultado, mostrarlo directamente
            displayEntry(matches[0]);
            searchInput.value = '';
        } else if (matches.length > 1) {
            // Si hay múltiples resultados, mostrar sugerencias
            showSuggestions(matches);
        } else {
            // Si no hay resultados
            entryDisplay.innerHTML = `
                <div class="empty-state">
                    <h2>No se encontraron resultados</h2>
                    <p>No hay conceptos que coincidan con "${searchTerm}".</p>
                </div>
            `;
            hideSuggestions();
        }
    }
}

// Event listeners
searchButton.addEventListener('click', searchEntry);

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchEntry();
    }
});

searchInput.addEventListener('input', () => {
    const searchTerm = searchInput.value.trim();
    if (searchTerm.length > 1) {
        const matches = findMatches(searchTerm);
        showSuggestions(matches);
    } else {
        hideSuggestions();
    }
});

// Ocultar sugerencias al hacer clic fuera
document.addEventListener('click', (e) => {
    if (!searchInput.contains(e.target) && !suggestionsContainer.contains(e.target)) {
        hideSuggestions();
    }
});

// Inicializar la aplicación
displayKeywords();

// Mostrar el primer concepto por defecto al cargar la página
displayEntry('pruebas unitarias');