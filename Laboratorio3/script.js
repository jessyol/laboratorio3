document.addEventListener('DOMContentLoaded', () => {
    const characterList = document.getElementById('character-list');
    const searchInput = document.getElementById('search-input');
    const loadingMessage = document.getElementById('loading');
    
    const BASE_API_URL = 'https://rickandmortyapi.com/api/character/';

    /**
     * Consume la API de Rick and Morty para obtener personajes.
     * @param {string} name - El nombre para filtrar los personajes.
     */
    async function fetchCharacters(name = '') {
        loadingMessage.style.display = 'block';
        characterList.innerHTML = '';
        
        let url = BASE_API_URL;
        if (name) {
            url += `?name=${encodeURIComponent(name)}`;
        }
        
        try {
            const response = await fetch(url);
            
            // Manejo de errores basado en el código de estado HTTP
            if (!response.ok) {
                // Si no es un código 2xx, lanza un error
                if (response.status === 404) {
                    characterList.innerHTML = '<p>No se encontraron personajes con ese nombre.</p>';
                    return;
                }
                throw new Error(`Error HTTP: ${response.status}`);
            }

            const data = await response.json();
            
            if (data.results && data.results.length > 0) {
                displayCharacters(data.results);
            } else {
                characterList.innerHTML = '<p>No se encontraron personajes.</p>';
            }
        } catch (error) {
            console.error('Error al obtener los personajes:', error);
            characterList.innerHTML = `<p>Ocurrió un error al cargar los datos: ${error.message}</p>`;
        } finally {
            loadingMessage.style.display = 'none';
        }
    }

    /**
     * Muestra la lista de personajes en la interfaz.
     * @param {Array} characters - Un array de objetos de personaje.
     */
    function displayCharacters(characters) {
        characters.forEach(character => {
            const card = document.createElement('div');
            card.className = 'character-card';
            card.innerHTML = `
                <img src="${character.image}" alt="${character.name}">
                <h3>${character.name}</h3>
                <p>Especie: ${character.species}</p>
                <p>Estado: ${character.status}</p>
            `;
            characterList.appendChild(card);
        });
    }

    // Listener para el campo de búsqueda que activa la función de filtrado
    searchInput.addEventListener('input', () => {
        const name = searchInput.value;
        fetchCharacters(name);
    });

    // Carga inicial de todos los personajes al iniciar la página
    fetchCharacters();
});