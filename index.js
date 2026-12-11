document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('search-input');
    const searchCount = document.getElementById('search-count');
    const searchClear = document.getElementById('search-clear');
    const searchEmpty = document.getElementById('search-empty');
    const mainElement = document.querySelector('main');

    if (!searchInput || !mainElement) return;

    // Salva o HTML original do <main> para restaurar a cada nova pesquisa
    const originalMainHTML = mainElement.innerHTML;

    function resetSearch() {
        mainElement.innerHTML = originalMainHTML;

        if (searchCount) {
            searchCount.textContent = '';
            searchCount.classList.add('search-hidden');
        }
        if (searchClear) {
            searchClear.classList.add('search-hidden');
        }
        if (searchEmpty) {
            searchEmpty.textContent = '';
            searchEmpty.classList.add('search-hidden');
        }
    }

    function runSearch() {
        const rawQuery = searchInput.value;
        const trimmedQuery = rawQuery.trim();

        if (searchClear) {
            searchClear.classList.toggle('search-hidden', rawQuery.length === 0);
        }

        if (trimmedQuery === '') {
            resetSearch();
            return;
        }

        // Restaura o conteúdo original antes de destacar e filtrar
        mainElement.innerHTML = originalMainHTML;

        const normalizedQuery = normalizeText(trimmedQuery);
        const totalMatches = highlightText(mainElement, normalizedQuery);
        filterElements(mainElement);

        if (searchCount) {
            if (totalMatches === 0) {
                searchCount.textContent = '0 resultados';
            } else if (totalMatches === 1) {
                searchCount.textContent = '1 ocorrência';
            } else {
                searchCount.textContent = `${totalMatches} ocorrências`;
            }
            searchCount.classList.remove('search-hidden');
        }

        if (searchEmpty) {
            if (totalMatches === 0) {
                searchEmpty.textContent = `Nenhum resultado encontrado para "${trimmedQuery}".`;
                searchEmpty.classList.remove('search-hidden');
            } else {
                searchEmpty.textContent = '';
                searchEmpty.classList.add('search-hidden');
            }
        }
    }

    searchInput.addEventListener('input', runSearch);

    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            searchInput.value = '';
            resetSearch();
        }
    });

    if (searchClear) {
        searchClear.addEventListener('click', () => {
            searchInput.value = '';
            resetSearch();
            searchInput.focus();
        });
    }
});

/**
 * Remove acentos e converte para minúsculas para busca insensível a acentuação.
 */
function normalizeText(str) {
    return str
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase();
}

/**
 * Constrói a string normalizada preservando o mapeamento de índices da string original.
 */
function buildNormalizedMap(text) {
    let normalized = '';
    const map = [];

    for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        const normChar = ch
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase();

        for (let j = 0; j < normChar.length; j++) {
            normalized += normChar[j];
            map.push(i);
        }
    }

    return { normalized, map };
}

/**
 * Percorre recursivamente os nós de texto de rootElement e envolve
 * todas as ocorrências do termo normalizado em <mark class="search-highlight">.
 * Retorna o total de ocorrências destacadas.
 */
function highlightText(rootElement, normalizedTerm) {
    if (!normalizedTerm) return 0;

    let matchCount = 0;

    function traverse(node) {
        if (node.nodeType === Node.TEXT_NODE) {
            const text = node.nodeValue;
            if (!text || !text.trim()) return;

            const parent = node.parentNode;
            if (
                parent &&
                (parent.tagName === 'SCRIPT' ||
                    parent.tagName === 'STYLE' ||
                    parent.tagName === 'MARK' ||
                    parent.tagName === 'INPUT')
            ) {
                return;
            }

            const { normalized, map } = buildNormalizedMap(text);
            const ranges = [];
            let searchFrom = 0;

            while (searchFrom <= normalized.length - normalizedTerm.length) {
                const idx = normalized.indexOf(normalizedTerm, searchFrom);
                if (idx === -1) break;

                const origStart = map[idx];
                const origEnd = map[idx + normalizedTerm.length - 1] + 1;
                ranges.push([origStart, origEnd]);
                searchFrom = idx + normalizedTerm.length;
            }

            if (ranges.length === 0) return;

            const fragment = document.createDocumentFragment();
            let cursor = 0;

            ranges.forEach(([start, end]) => {
                if (start > cursor) {
                    fragment.appendChild(document.createTextNode(text.slice(cursor, start)));
                }
                const mark = document.createElement('mark');
                mark.className = 'search-highlight';
                mark.textContent = text.slice(start, end);
                fragment.appendChild(mark);
                cursor = end;
                matchCount++;
            });

            if (cursor < text.length) {
                fragment.appendChild(document.createTextNode(text.slice(cursor)));
            }

            parent.replaceChild(fragment, node);
        } else if (node.nodeType === Node.ELEMENT_NODE) {
            const tagName = node.tagName.toUpperCase();
            if (tagName !== 'SCRIPT' && tagName !== 'STYLE' && tagName !== 'INPUT') {
                const children = Array.from(node.childNodes);
                children.forEach(traverse);
            }
        }
    }

    traverse(rootElement);
    return matchCount;
}

/**
 * Filtra dinamicamente as seções e os elementos internos do currículo,
 * ocultando tudo que não corresponde ao termo pesquisado.
 */
function filterElements(mainElement) {
    const sections = mainElement.querySelectorAll('section');

    sections.forEach((section) => {
        const marks = section.querySelectorAll('mark.search-highlight');

        if (marks.length === 0) {
            section.classList.add('search-hidden');
            return;
        }

        section.classList.remove('search-hidden');

        // Se o título da seção (h3) corresponder, exibe todo o conteúdo da seção
        const h3 = section.querySelector('h3');
        const sectionTitleHasMatch = h3 && h3.querySelectorAll('mark.search-highlight').length > 0;

        // 1. Filtrar blocos de experiência profissional e voluntariado
        const expBlocks = section.querySelectorAll('.experience-block');
        expBlocks.forEach((block) => {
            const blockMarks = block.querySelectorAll('mark.search-highlight');
            if (blockMarks.length === 0) {
                if (sectionTitleHasMatch) {
                    block.classList.remove('search-hidden');
                    block.querySelectorAll('.timeline li').forEach((li) => li.classList.remove('search-hidden'));
                } else {
                    block.classList.add('search-hidden');
                }
            } else {
                block.classList.remove('search-hidden');

                const timeline = block.querySelector('.timeline');
                const timelineMarks = timeline ? timeline.querySelectorAll('mark.search-highlight') : [];
                const headerHasMatch = blockMarks.length - timelineMarks.length > 0;

                block.querySelectorAll('.timeline li').forEach((li) => {
                    if (headerHasMatch || sectionTitleHasMatch) {
                        li.classList.remove('search-hidden');
                    } else {
                        const hasMatch = li.querySelectorAll('mark.search-highlight').length > 0;
                        li.classList.toggle('search-hidden', !hasMatch);
                    }
                });
            }
        });

        // 2. Filtrar grupos de cursos/competências (.skills-group)
        const skillsGroups = section.querySelectorAll('.skills-group');
        skillsGroups.forEach((group) => {
            const groupMarks = group.querySelectorAll('mark.search-highlight');
            if (groupMarks.length === 0) {
                if (sectionTitleHasMatch) {
                    group.classList.remove('search-hidden');
                    group.querySelectorAll('.skills-grid li').forEach((li) => li.classList.remove('search-hidden'));
                } else {
                    group.classList.add('search-hidden');
                }
            } else {
                group.classList.remove('search-hidden');

                const h4 = group.querySelector('h4');
                const h4HasMatch = h4 && h4.querySelectorAll('mark.search-highlight').length > 0;

                group.querySelectorAll('.skills-grid li').forEach((li) => {
                    if (h4HasMatch || sectionTitleHasMatch) {
                        li.classList.remove('search-hidden');
                    } else {
                        const hasMatch = li.querySelectorAll('mark.search-highlight').length > 0;
                        li.classList.toggle('search-hidden', !hasMatch);
                    }
                });
            }
        });

        // 3. Filtrar parágrafos (<p>) soltos na seção
        section.querySelectorAll('p').forEach((p) => {
            if (p.closest('.experience-block')) return;

            if (sectionTitleHasMatch) {
                p.classList.remove('search-hidden');
            } else {
                const hasMatch = p.querySelectorAll('mark.search-highlight').length > 0;
                p.classList.toggle('search-hidden', !hasMatch);
            }
        });

        // 4. Filtrar itens de lista (<li>) soltos na seção
        section.querySelectorAll('li').forEach((li) => {
            if (li.closest('.experience-block') || li.closest('.skills-group')) return;

            if (sectionTitleHasMatch) {
                li.classList.remove('search-hidden');
            } else {
                const hasMatch = li.querySelectorAll('mark.search-highlight').length > 0;
                li.classList.toggle('search-hidden', !hasMatch);
            }
        });

        // 5. Ocultar listas <ul> cujos <li> estejam todos ocultos
        section.querySelectorAll('ul').forEach((ul) => {
            const items = Array.from(ul.children).filter((el) => el.tagName === 'LI');
            if (items.length === 0) return;
            const anyVisible = items.some((li) => !li.classList.contains('search-hidden'));
            ul.classList.toggle('search-hidden', !anyVisible);
        });
    });
}
