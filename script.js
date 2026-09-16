/**
 * Desafio CSS: Pokémon Flex & Grid
 * Funções de interatividade dos cards de exercício
 */

/**
 * Alterna a exibição da pré-visualização (gabarito) de um exercício específico
 * @param {string} cardId - O identificador do card do exercício (ex: 'ex1')
 */
function toggleCardPreview(cardId) {
    const card = document.getElementById(cardId);
    if (!card) return;

    const expectedPane = card.querySelector('.expected-pane');
    const toggleBtn = card.querySelector('.card-toggle-btn');
    if (!expectedPane) return;

    if (expectedPane.style.display === 'none') {
        expectedPane.style.display = '';
        if (toggleBtn) {
            toggleBtn.innerHTML = '<span>🎯</span> <span>Alternar Meta</span>';
        }
    } else {
        expectedPane.style.display = 'none';
        if (toggleBtn) {
            toggleBtn.innerHTML = '<span>🎯</span> <span>Ver Meta</span>';
        }
    }
}
