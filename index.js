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

    initCertificateModal();
});

/**
 * Inicializa a mini janela estilo terminal para visualizar certificados e currículos (PDF, DOCX e imagens).
 */
function initCertificateModal() {
    const modalOverlay = document.getElementById('cert-modal');
    const modalWindow = modalOverlay ? modalOverlay.querySelector('.cert-modal-window') : null;
    const modalTitle = document.getElementById('cert-modal-title');
    const modalPath = document.getElementById('cert-modal-path');
    const viewerFrame = document.getElementById('cert-viewer-frame');
    const viewerImageWrap = document.getElementById('cert-viewer-image-wrap');
    const viewerImage = document.getElementById('cert-viewer-image');
    const viewerDocx = document.getElementById('cert-viewer-docx');
    const viewerPanel = document.getElementById('cert-viewer-panel');
    const actionNewTab = document.getElementById('cert-action-newtab');
    const actionDownload = document.getElementById('cert-action-download');
    const actionDownloadDocx = document.getElementById('cert-action-download-docx');
    const actionClose = document.getElementById('cert-action-close');
    const btnClose = document.getElementById('cert-btn-close');
    const btnMinimize = document.getElementById('cert-btn-minimize');
    const btnExpand = document.getElementById('cert-btn-expand');

    if (!modalOverlay || !modalWindow || !viewerFrame || !viewerImageWrap || !viewerImage || !viewerDocx || !viewerPanel) {
        return;
    }

    let lastFocusedElement = null;
    let loadToken = 0;

    function isModalOpen() {
        return !modalOverlay.classList.contains('search-hidden');
    }

    function hideAllViewers() {
        viewerFrame.classList.add('search-hidden');
        viewerFrame.src = 'about:blank';
        viewerImageWrap.classList.add('search-hidden');
        viewerImage.src = '';
        viewerDocx.classList.add('search-hidden');
        viewerDocx.innerHTML = '';
        viewerPanel.classList.add('search-hidden');
        viewerPanel.innerHTML = '';
    }

    function showModalWindow() {
        modalWindow.classList.remove('is-expanded');
        modalOverlay.classList.remove('search-hidden');
        modalOverlay.setAttribute('aria-hidden', 'false');
        document.body.classList.add('modal-open');

        if (btnClose) {
            btnClose.focus();
        }
    }

    function bindCopyButtons(container) {
        container.querySelectorAll('[data-copy]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const text = btn.getAttribute('data-copy') || '';
                copyTextWithFeedback(text, btn);
            });
        });
    }

    async function renderGithubPanel(profileUrl, currentToken) {
        viewerPanel.innerHTML = '<div class="docx-loading">[+] Consultando perfil e repositórios no GitHub...</div>';
        viewerPanel.classList.remove('search-hidden');

        const fallbackRepos = [
            {
                name: 'cv',
                html_url: 'https://github.com/minoru-yamanaka/cv',
                description: 'Meu currículo interativo estilo terminal hospedado no GitHub Pages.',
                language: 'HTML / CSS / JS',
                stargazers_count: null
            },
            {
                name: 'projeto_site_cv_faculdade.github.io',
                html_url: 'https://github.com/minoru-yamanaka/projeto_site_cv_faculdade.github.io',
                description: 'Projeto acadêmico, portfólio colaborativo de currículos.',
                language: 'Web',
                stargazers_count: null
            },
            {
                name: 'CalculadoraDeInvestimentoProfCidi',
                html_url: 'https://github.com/minoru-yamanaka/CalculadoraDeInvestimentoProfCidi',
                description: 'Calculadora de investimento de valor futuro.',
                language: 'Java / Mobile',
                stargazers_count: null
            },
            {
                name: 'Mensagem-do-baralho-cigano',
                html_url: 'https://github.com/minoru-yamanaka/Mensagem-do-baralho-cigano',
                description: 'Aplicação Android oráculo que exibe previsões do Baralho Cigano.',
                language: 'Android / Java',
                stargazers_count: null
            }
        ];

        let userData = null;
        let reposData = null;

        try {
            const [userRes, reposRes] = await Promise.all([
                fetch('https://api.github.com/users/minoru-yamanaka'),
                fetch('https://api.github.com/users/minoru-yamanaka/repos?sort=updated&per_page=6')
            ]);
            if (userRes.ok) {
                userData = await userRes.json();
            }
            if (reposRes.ok) {
                reposData = await reposRes.json();
            }
        } catch (err) {
            // Usa fallback local quando offline ou bloqueado
        }

        if (currentToken !== loadToken) return;

        const avatarUrl = userData && userData.avatar_url ? userData.avatar_url : 'Dados/07_midia/perfil/perfil_principal.jpg';
        const displayName = userData && userData.name ? userData.name : 'Minoru Yamanaka';
        const login = userData && userData.login ? userData.login : 'minoru-yamanaka';
        const bio =
            userData && userData.bio
                ? userData.bio
                : 'Analista de Dados · Cientista de Dados · Desenvolvedor · Gestão de Projetos';
        const publicRepos = userData && typeof userData.public_repos === 'number' ? userData.public_repos : '4+';
        const followers = userData && typeof userData.followers === 'number' ? userData.followers : '—';
        const following = userData && typeof userData.following === 'number' ? userData.following : '—';
        const repos = Array.isArray(reposData) && reposData.length > 0 ? reposData : fallbackRepos;

        const reposHtml = repos
            .map((repo) => {
                const lang = repo.language ? escapeHtml(repo.language) : 'Projeto';
                const stars = typeof repo.stargazers_count === 'number' ? ` · ★ ${repo.stargazers_count}` : '';
                const desc = repo.description ? escapeHtml(repo.description) : 'Repositório público no GitHub.';
                return `
                    <li class="mini-repo-item">
                        <div class="mini-repo-top">
                            <a class="mini-repo-name" href="${escapeHtml(repo.html_url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(repo.name)}</a>
                            <span class="mini-repo-meta">${lang}${stars}</span>
                        </div>
                        <p class="mini-repo-desc">${desc}</p>
                    </li>
                `;
            })
            .join('');

        viewerPanel.innerHTML = `
            <div class="mini-page">
                <div class="mini-page-header">
                    <img class="mini-page-avatar" src="${escapeHtml(avatarUrl)}" alt="${escapeHtml(displayName)}" />
                    <div class="mini-page-heading">
                        <h4>${escapeHtml(displayName)} (@${escapeHtml(login)})</h4>
                        <p class="mini-page-sub">${escapeHtml(bio)}</p>
                    </div>
                </div>

                <div class="mini-page-stats">
                    <div class="mini-stat-box">
                        <span class="mini-stat-label">Repositórios</span>
                        <span class="mini-stat-value">${escapeHtml(String(publicRepos))}</span>
                    </div>
                    <div class="mini-stat-box">
                        <span class="mini-stat-label">Seguidores</span>
                        <span class="mini-stat-value">${escapeHtml(String(followers))}</span>
                    </div>
                    <div class="mini-stat-box">
                        <span class="mini-stat-label">Seguindo</span>
                        <span class="mini-stat-value">${escapeHtml(String(following))}</span>
                    </div>
                </div>

                <div class="mini-page-section">
                    <h5 class="mini-page-section-title">&gt; Repositórios em destaque</h5>
                    <ul class="mini-page-list">${reposHtml}</ul>
                </div>

                <div class="mini-page-actions">
                    <a class="mini-btn mini-btn-primary" href="${escapeHtml(profileUrl)}" target="_blank" rel="noopener noreferrer">[ Abrir Perfil no GitHub ]</a>
                    <button type="button" class="mini-btn" data-copy="${escapeHtml(profileUrl)}">[ Copiar Link ]</button>
                </div>
            </div>
        `;

        bindCopyButtons(viewerPanel);
    }

    function renderLinkedinPanel(profileUrl) {
        viewerPanel.innerHTML = `
            <div class="mini-page">
                <div class="mini-page-header">
                    <img class="mini-page-avatar" src="Dados/07_midia/perfil/perfil_principal.jpg" alt="Minoru Yamanaka" />
                    <div class="mini-page-heading">
                        <h4>Minoru Yamanaka</h4>
                        <p class="mini-page-sub">Analista de Dados, Projetos e Desenvolvedor | BI, KPIs, PMO, Scrum e Low-Code | Pós em Dados e IA (Mackenzie) e Gestão de Projetos (FAAP)</p>
                    </div>
                </div>

                <div class="mini-page-stats">
                    <div class="mini-stat-box">
                        <span class="mini-stat-label">Atuação Atual</span>
                        <span class="mini-stat-value">Mackenzie</span>
                    </div>
                    <div class="mini-stat-box">
                        <span class="mini-stat-label">Cargo</span>
                        <span class="mini-stat-value">Assistente de Gestão II</span>
                    </div>
                    <div class="mini-stat-box">
                        <span class="mini-stat-label">Localização</span>
                        <span class="mini-stat-value">São Paulo – SP</span>
                    </div>
                </div>

                <div class="mini-page-section">
                    <h5 class="mini-page-section-title">&gt; Destaques do Perfil</h5>
                    <ul class="mini-page-list">
                        <li>• <strong>Experiência:</strong> Universidade Presbiteriana Mackenzie (Gestão Administrativa e Projetos, Cientista de Dados e Analista de Dados) e SENAC Lapa Tito (Docente de TI).</li>
                        <li>• <strong>Formação:</strong> Pós em Gestão de Projetos (FAAP), Pós em IA e Data Science para Líderes (Mackenzie), Técnico em Informática para Internet (SENAC) e ADS (UNICID).</li>
                        <li>• <strong>Stack:</strong> Power BI, Python, SQL, MySQL, Java, HTML, CSS, JavaScript, Metodologias Ágeis (Scrum/Kanban) e IA Generativa.</li>
                    </ul>
                </div>

                <div class="mini-page-actions">
                    <a class="mini-btn mini-btn-primary" href="${escapeHtml(profileUrl)}" target="_blank" rel="noopener noreferrer">[ Abrir Perfil no LinkedIn ]</a>
                    <button type="button" class="mini-btn" data-copy="${escapeHtml(profileUrl)}">[ Copiar Link do LinkedIn ]</button>
                </div>

                <p class="mini-note">Nota: o LinkedIn restringe exibição em iframe externo; use o botão acima para acessar o perfil completo.</p>
            </div>
        `;
        viewerPanel.classList.remove('search-hidden');
        bindCopyButtons(viewerPanel);
    }

    function renderLattesPanel(profileUrl) {
        viewerPanel.innerHTML = `
            <div class="mini-page">
                <div class="mini-page-header">
                    <img class="mini-page-avatar" src="Dados/07_midia/perfil/perfil_principal.jpg" alt="Minoru Yamanaka" />
                    <div class="mini-page-heading">
                        <h4>Currículo Lattes · CNPq</h4>
                        <p class="mini-page-sub">ID Lattes: 9814823967978513 · Minoru Yamanaka</p>
                    </div>
                </div>

                <div class="mini-page-section">
                    <h5 class="mini-page-section-title">&gt; Trajetória Acadêmica</h5>
                    <ul class="mini-page-list">
                        <li>• <strong>Pós-Graduação Lato Sensu em Gestão de Projetos: Qualidade e Produtividade</strong> · FAAP – 360h (previsão: 10/2027)</li>
                        <li>• <strong>Pós-Graduação Lato Sensu em Inteligência Artificial e Data Science para Líderes</strong> · Universidade Presbiteriana Mackenzie – 360h (previsão: 04/2027)</li>
                        <li>• <strong>Técnico em Informática para Internet</strong> · SENAC São Paulo – 1000h (02/2026)</li>
                        <li>• <strong>Graduação em Análise e Desenvolvimento de Sistemas</strong> · UNICID – 2182h (06/2024)</li>
                    </ul>
                </div>

                <div class="mini-page-section">
                    <h5 class="mini-page-section-title">&gt; Docência e Extensão</h5>
                    <ul class="mini-page-list">
                        <li>• <strong>Docente em Tecnologia da Informação</strong> · SENAC Lapa Tito (Java / POO)</li>
                        <li>• <strong>Docente Voluntário em Desenvolvimento Web</strong> · Educação Sem Fronteiras (ESF)</li>
                        <li>• <strong>FIAP Nano Courses</strong> · 2.240h em Business, Cloud, Data Science, Design, Development, Innovation, Marketing e Security</li>
                    </ul>
                </div>

                <div class="mini-page-actions">
                    <a class="mini-btn mini-btn-primary" href="${escapeHtml(profileUrl)}" target="_blank" rel="noopener noreferrer">[ Abrir Currículo Lattes ]</a>
                    <button type="button" class="mini-btn" data-copy="${escapeHtml(profileUrl)}">[ Copiar URL do Lattes ]</button>
                    <button type="button" class="mini-btn" data-copy="9814823967978513">[ Copiar ID Lattes ]</button>
                </div>
            </div>
        `;
        viewerPanel.classList.remove('search-hidden');
        bindCopyButtons(viewerPanel);
    }

    function renderEmailPanel() {
        const emailAddress = 'minoruyamanaka@icloud.com';
        const phoneDisplay = '+55 (11) 95947-3402';
        const whatsappUrl = 'https://wa.me/5511959473402';

        viewerPanel.innerHTML = `
            <div class="mini-page">
                <div class="mini-page-header">
                    <img class="mini-page-avatar" src="Dados/07_midia/perfil/perfil_principal.jpg" alt="Minoru Yamanaka" />
                    <div class="mini-page-heading">
                        <h4>Contato Direto</h4>
                        <p class="mini-page-sub">Vila Romana, São Paulo – SP · Disponível para oportunidades e projetos</p>
                    </div>
                </div>

                <div class="mini-page-section">
                    <h5 class="mini-page-section-title">&gt; Canais de Contato</h5>
                    <div class="mini-page-list">
                        <div class="mini-contact-row">
                            <div class="mini-contact-info">
                                <span class="mini-contact-label">E-mail</span>
                                <span class="mini-contact-value">${emailAddress}</span>
                            </div>
                            <button type="button" class="mini-btn mini-btn-sm" data-copy="${emailAddress}">[ Copiar ]</button>
                        </div>
                        <div class="mini-contact-row">
                            <div class="mini-contact-info">
                                <span class="mini-contact-label">Telefone / WhatsApp</span>
                                <span class="mini-contact-value">${phoneDisplay}</span>
                            </div>
                            <button type="button" class="mini-btn mini-btn-sm" data-copy="${phoneDisplay}">[ Copiar ]</button>
                        </div>
                        <div class="mini-page-actions mini-channels-actions">
                            <button type="button" id="mini-send-gmail" class="mini-btn mini-btn-primary">[ Gmail ]</button>
                            <button type="button" id="mini-send-outlook" class="mini-btn mini-btn-primary">[ Outlook ]</button>
                            <button type="button" id="mini-send-whatsapp" class="mini-btn mini-btn-primary">[ WhatsApp ]</button>
                        </div>
                    </div>
                </div>

                <div class="mini-page-section">
                    <h5 class="mini-page-section-title">&gt; Enviar Mensagem Rápida</h5>
                    <form class="mini-form" id="mini-email-form" action="https://api.web3forms.com/submit" method="POST">
                        <input type="hidden" name="access_key" value="b44f209f-ad5f-468c-ad83-0254209d08b8">
                        <label>
                            Nome
                            <input type="text" id="mini-form-name" name="name" placeholder="Seu nome" required />
                        </label>
                        <label>
                            E-mail
                            <input type="email" id="mini-form-email" name="email" placeholder="seuemail@exemplo.com" required />
                        </label>
                        <label>
                            Mensagem
                            <textarea id="mini-form-message" name="message" placeholder="Escreva sua mensagem aqui..." required></textarea>
                        </label>
                        <div class="mini-page-actions">
                            <button type="submit" id="mini-form-submit" class="mini-btn mini-btn-primary">[ Enviar Mensagem ]</button>
                        </div>
                        <div id="mini-form-status" class="mini-form-status search-hidden" role="status" aria-live="polite"></div>
                    </form>
                </div>
            </div>
        `;
        viewerPanel.classList.remove('search-hidden');
        bindCopyButtons(viewerPanel);

        function getContactDraft() {
            const name = (viewerPanel.querySelector('#mini-form-name')?.value || '').trim();
            const message = (viewerPanel.querySelector('#mini-form-message')?.value || '').trim();
            return {
                subject: name ? `Contato via CV - ${name}` : 'Contato via CV - Minoru Yamanaka',
                body: message
            };
        }

        const gmailBtn = viewerPanel.querySelector('#mini-send-gmail');
        if (gmailBtn) {
            gmailBtn.addEventListener('click', () => {
                const { subject, body } = getContactDraft();
                const params = new URLSearchParams({
                    view: 'cm',
                    fs: '1',
                    to: emailAddress
                });
                if (subject) params.set('su', subject);
                if (body) params.set('body', body);
                window.open(`https://mail.google.com/mail/?${params.toString()}`, '_blank', 'noopener,noreferrer');
            });
        }

        const outlookBtn = viewerPanel.querySelector('#mini-send-outlook');
        if (outlookBtn) {
            outlookBtn.addEventListener('click', () => {
                const { subject, body } = getContactDraft();
                const params = new URLSearchParams({
                    to: emailAddress
                });
                if (subject) params.set('subject', subject);
                if (body) params.set('body', body);
                window.open(`https://outlook.live.com/mail/0/deeplink/compose?${params.toString()}`, '_blank', 'noopener,noreferrer');
            });
        }

        const whatsappBtn = viewerPanel.querySelector('#mini-send-whatsapp');
        if (whatsappBtn) {
            whatsappBtn.addEventListener('click', () => {
                const { body } = getContactDraft();
                const targetUrl = body ? `${whatsappUrl}?text=${encodeURIComponent(body)}` : whatsappUrl;
                window.open(targetUrl, '_blank', 'noopener,noreferrer');
            });
        }

        const emailForm = viewerPanel.querySelector('#mini-email-form');
        const formStatus = viewerPanel.querySelector('#mini-form-status');
        const submitBtn = viewerPanel.querySelector('#mini-form-submit');

        if (emailForm) {
            emailForm.addEventListener('submit', async (ev) => {
                ev.preventDefault();
                if (!formStatus || !submitBtn) return;

                const originalBtnText = submitBtn.textContent;
                submitBtn.disabled = true;
                submitBtn.textContent = '[ Enviando... ]';
                formStatus.textContent = '[+] Enviando mensagem...';
                formStatus.className = 'mini-form-status';

                try {
                    const formData = new FormData(emailForm);
                    const response = await fetch(emailForm.action, {
                        method: 'POST',
                        body: formData,
                        headers: { Accept: 'application/json' }
                    });
                    const data = await response.json();

                    if (response.ok && data.success) {
                        formStatus.textContent = '[✓] Mensagem enviada com sucesso!';
                        formStatus.classList.add('is-success');
                        emailForm.reset();
                    } else {
                        formStatus.textContent = `[!] Erro ao enviar: ${data.message || 'tente novamente.'}`;
                        formStatus.classList.add('is-error');
                    }
                } catch (err) {
                    formStatus.textContent = '[!] Não foi possível enviar agora. Verifique sua conexão ou use Gmail, Outlook ou WhatsApp acima.';
                    formStatus.classList.add('is-error');
                } finally {
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalBtnText;
                }
            });
        }
    }

    function openMenuModal(menuType, href) {
        if (!isModalOpen()) {
            lastFocusedElement = document.activeElement;
        }

        const currentToken = ++loadToken;
        hideAllViewers();

        const config = {
            github: {
                title: 'guest@minoruyamanaka.dev: ~/github/minoru-yamanaka',
                path: '$ open "GitHub · minoru-yamanaka"',
                newTabLabel: '[ Nova Aba ]'
            },
            linkedin: {
                title: 'guest@minoruyamanaka.dev: ~/linkedin/minoru-yamanaka',
                path: '$ open "LinkedIn · Minoru Yamanaka"',
                newTabLabel: '[ Nova Aba ]'
            },
            lattes: {
                title: 'guest@minoruyamanaka.dev: ~/lattes/9814823967978513',
                path: '$ open "Currículo Lattes · CNPq"',
                newTabLabel: '[ Nova Aba ]'
            },
            email: {
                title: 'guest@minoruyamanaka.dev: ~/contato/email',
                path: '$ mail minoruyamanaka@icloud.com',
                newTabLabel: '[ App de E-mail ]'
            },
            maps: {
                title: 'guest@minoruyamanaka.dev: ~/mapa/vila-romana-sp',
                path: '$ open "Google Maps · Vila Romana, São Paulo – SP"',
                newTabLabel: '[ Abrir no Google Maps ]'
            }
        }[menuType];

        if (!config) return;

        if (modalTitle) modalTitle.textContent = config.title;
        if (modalPath) {
            modalPath.textContent = config.path;
            modalPath.title = config.path;
        }
        if (actionNewTab) {
            actionNewTab.href = href;
            actionNewTab.textContent = config.newTabLabel;
            actionNewTab.classList.remove('search-hidden');
        }
        if (actionDownload) {
            actionDownload.classList.add('search-hidden');
        }
        if (actionDownloadDocx) {
            actionDownloadDocx.classList.add('search-hidden');
        }

        if (menuType === 'github') {
            renderGithubPanel(href, currentToken);
        } else if (menuType === 'linkedin') {
            renderLinkedinPanel(href);
        } else if (menuType === 'lattes') {
            renderLattesPanel(href);
        } else if (menuType === 'email') {
            renderEmailPanel();
        } else if (menuType === 'maps') {
            viewerFrame.src = 'https://maps.google.com/maps?q=Vila+Romana,+S%C3%A3o+Paulo+-+SP&t=&z=15&ie=UTF8&iwloc=&output=embed';
            viewerFrame.title = 'Google Maps - Vila Romana, São Paulo – SP';
            viewerFrame.setAttribute('referrerpolicy', 'no-referrer-when-downgrade');
            viewerFrame.classList.remove('search-hidden');
        }

        showModalWindow();
    }

    async function renderDocxInModal(resolvedUrl, fileName, currentToken) {
        viewerDocx.innerHTML = '<div class="docx-loading">[+] Carregando documento DOCX...</div>';
        viewerDocx.classList.remove('search-hidden');

        try {
            const response = await fetch(resolvedUrl);
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }

            const arrayBuffer = await response.arrayBuffer();
            if (currentToken !== loadToken) return;

            let renderedHtml = '';
            if (window.mammoth && typeof window.mammoth.convertToHtml === 'function') {
                const result = await window.mammoth.convertToHtml({ arrayBuffer });
                renderedHtml = result.value;
            } else {
                renderedHtml = await extractDocxHtmlNative(arrayBuffer);
            }

            if (currentToken !== loadToken) return;

            const sheet = document.createElement('div');
            sheet.className = 'docx-sheet';
            sheet.innerHTML = renderedHtml || '<p>Documento sem conteúdo textual exibível.</p>';

            sheet.querySelectorAll('a[href]').forEach((anchor) => {
                anchor.setAttribute('target', '_blank');
                anchor.setAttribute('rel', 'noopener noreferrer');
            });

            viewerDocx.innerHTML = '';
            viewerDocx.appendChild(sheet);
        } catch (err) {
            if (currentToken !== loadToken) return;

            const fallback = document.createElement('div');
            fallback.className = 'docx-fallback';

            const msg = document.createElement('p');
            msg.textContent =
                'Não foi possível renderizar a prévia do arquivo DOCX diretamente neste modo de abertura (ex.: arquivo aberto via file:// sem servidor local).';

            const actions = document.createElement('div');
            actions.className = 'docx-fallback-actions';

            const dlBtn = document.createElement('a');
            dlBtn.href = resolvedUrl;
            dlBtn.setAttribute('download', fileName);
            dlBtn.textContent = `[ Baixar ${fileName} ]`;
            actions.appendChild(dlBtn);

            if (/(^|\/)cv_minoru_yamanaka\.docx$/i.test(resolvedUrl)) {
                const pdfBtn = document.createElement('button');
                pdfBtn.type = 'button';
                pdfBtn.textContent = '[ Visualizar versão PDF ]';
                pdfBtn.addEventListener('click', () => {
                    openModal('Dados/01_curriculos/atual/cv_minoru_yamanaka.pdf', 'CV - PDF');
                });
                actions.appendChild(pdfBtn);
            }

            fallback.appendChild(msg);
            fallback.appendChild(actions);

            viewerDocx.innerHTML = '';
            viewerDocx.appendChild(fallback);
        }
    }

    function openModal(fileUrl, label) {
        if (!isModalOpen()) {
            lastFocusedElement = document.activeElement;
        }

        const currentToken = ++loadToken;
        const resolvedUrl = resolveLocalCertificateUrl(fileUrl);
        const cleanPath = decodeURIComponent(resolvedUrl.split(/[?#]/)[0]);
        const fileName = cleanPath.split('/').pop() || 'documento';
        const isImage = /\.(jpe?g|png|webp|gif)$/i.test(cleanPath);
        const isDocx = /\.docx$/i.test(cleanPath);
        const isMainCvPdf = /(^|\/)cv_minoru_yamanaka\.pdf$/i.test(cleanPath);

        if (modalTitle) {
            modalTitle.textContent = `guest@minoruyamanaka.dev: ~/${cleanPath}`;
        }
        if (modalPath) {
            modalPath.textContent = label ? `$ open "${label}"` : `$ open ${fileName}`;
            modalPath.title = label || cleanPath;
        }
        if (actionNewTab) {
            actionNewTab.href = resolvedUrl;
            actionNewTab.textContent = '[ Nova Aba ]';
            actionNewTab.classList.toggle('search-hidden', isDocx);
        }
        if (actionDownload) {
            actionDownload.href = resolvedUrl;
            actionDownload.setAttribute('download', fileName);
            actionDownload.textContent = isMainCvPdf ? '[ Baixar PDF ]' : '[ Baixar ]';
            actionDownload.classList.remove('search-hidden');
        }
        if (actionDownloadDocx) {
            actionDownloadDocx.classList.toggle('search-hidden', !isMainCvPdf);
        }

        hideAllViewers();

        if (isImage) {
            viewerImage.src = resolvedUrl;
            viewerImage.alt = label || fileName;
            viewerImageWrap.classList.remove('search-hidden');
        } else if (isDocx) {
            renderDocxInModal(resolvedUrl, fileName, currentToken);
        } else {
            viewerFrame.src = `${resolvedUrl}#view=FitH&navpanes=0&scrollbar=0`;
            viewerFrame.title = label || fileName;
            viewerFrame.classList.remove('search-hidden');
        }

        showModalWindow();
    }

    function closeModal() {
        if (!isModalOpen()) return;

        loadToken++;
        modalOverlay.classList.add('search-hidden');
        modalOverlay.setAttribute('aria-hidden', 'true');
        modalWindow.classList.remove('is-expanded');
        document.body.classList.remove('modal-open');

        hideAllViewers();

        if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
            lastFocusedElement.focus();
        }
        lastFocusedElement = null;
    }

    function toggleExpand() {
        modalWindow.classList.toggle('is-expanded');
    }

    // Delegação de clique: funciona mesmo após a busca reescrever o HTML de <main>
    document.addEventListener('click', (e) => {
        if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) {
            return;
        }

        const link = e.target.closest('a[href]');
        if (!link) return;

        // Ignora links dentro da própria mini janela ou links explícitos de download
        if (link.closest('#cert-modal') || link.hasAttribute('download')) {
            return;
        }

        const href = link.getAttribute('href');
        if (!href) return;

        const menuType = link.getAttribute('data-menu-modal');
        if (menuType) {
            e.preventDefault();
            openMenuModal(menuType, href);
            return;
        }

        if (!isPreviewableCertificateHref(href)) {
            return;
        }

        e.preventDefault();
        const label = (link.textContent || '').replace(/\s+/g, ' ').trim();
        openModal(href, label);
    });

    if (btnClose) btnClose.addEventListener('click', closeModal);
    if (btnMinimize) btnMinimize.addEventListener('click', closeModal);
    if (actionClose) actionClose.addEventListener('click', closeModal);
    if (btnExpand) btnExpand.addEventListener('click', toggleExpand);

    // Fecha ao clicar fora da mini janela
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });

    // Fecha ao pressionar Esc
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && isModalOpen()) {
            e.preventDefault();
            closeModal();
        }
    });
}

/**
 * Fallback nativo em JavaScript puro para extrair parágrafos de um arquivo DOCX
 * (ZIP + word/document.xml) caso a biblioteca Mammoth não esteja disponível.
 */
async function extractDocxHtmlNative(arrayBuffer) {
    const view = new DataView(arrayBuffer);
    const bytes = new Uint8Array(arrayBuffer);
    const decoder = new TextDecoder('utf-8');

    // Localiza o fim do diretório central (EOCD) do ZIP
    let eocdOffset = -1;
    for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 65557); i--) {
        if (view.getUint32(i, true) === 0x06054b50) {
            eocdOffset = i;
            break;
        }
    }
    if (eocdOffset === -1) {
        throw new Error('ZIP inválido');
    }

    const cdOffset = view.getUint32(eocdOffset + 16, true);
    const cdEntries = view.getUint16(eocdOffset + 10, true);

    let offset = cdOffset;
    let xmlText = '';

    for (let e = 0; e < cdEntries; e++) {
        if (view.getUint32(offset, true) !== 0x02014b50) break;

        const compression = view.getUint16(offset + 10, true);
        const compSize = view.getUint32(offset + 20, true);
        const nameLen = view.getUint16(offset + 28, true);
        const extraLen = view.getUint16(offset + 30, true);
        const commentLen = view.getUint16(offset + 32, true);
        const localHeaderOffset = view.getUint32(offset + 42, true);

        const name = decoder.decode(bytes.subarray(offset + 46, offset + 46 + nameLen));

        if (name === 'word/document.xml') {
            const lhNameLen = view.getUint16(localHeaderOffset + 26, true);
            const lhExtraLen = view.getUint16(localHeaderOffset + 28, true);
            const dataStart = localHeaderOffset + 30 + lhNameLen + lhExtraLen;
            const rawSlice = bytes.subarray(dataStart, dataStart + compSize);

            if (compression === 0) {
                xmlText = decoder.decode(rawSlice);
            } else if (compression === 8 && typeof DecompressionStream === 'function') {
                const stream = new Blob([rawSlice]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
                xmlText = await new Response(stream).text();
            } else {
                throw new Error('Compressão DOCX não suportada neste navegador');
            }
            break;
        }

        offset += 46 + nameLen + extraLen + commentLen;
    }

    if (!xmlText) {
        throw new Error('word/document.xml não encontrado');
    }

    const xmlDoc = new DOMParser().parseFromString(xmlText, 'application/xml');
    const paragraphs = Array.from(xmlDoc.getElementsByTagNameNS('*', 'p'));

    const htmlParts = [];
    paragraphs.forEach((p) => {
        const runs = Array.from(p.getElementsByTagNameNS('*', 'r'));
        let line = '';
        runs.forEach((r) => {
            const texts = Array.from(r.getElementsByTagNameNS('*', 't')).map((t) => t.textContent || '').join('');
            if (!texts) return;
            const escaped = texts
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;');
            const isBold = r.getElementsByTagNameNS('*', 'b').length > 0;
            line += isBold ? `<strong>${escaped}</strong>` : escaped;
        });
        if (line.trim()) {
            htmlParts.push(`<p>${line}</p>`);
        }
    });

    return htmlParts.join('');
}

/**
 * Escapa caracteres HTML especiais para inserção segura em templates.
 */
function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

/**
 * Copia um texto para a área de transferência e mostra confirmação temporária no botão.
 */
function copyTextWithFeedback(text, buttonEl) {
    const originalLabel = buttonEl.getAttribute('data-original-label') || buttonEl.textContent;
    buttonEl.setAttribute('data-original-label', originalLabel);

    function showCopied() {
        buttonEl.textContent = '[ Copiado! ]';
        clearTimeout(buttonEl._copyTimer);
        buttonEl._copyTimer = setTimeout(() => {
            buttonEl.textContent = originalLabel;
        }, 1600);
    }

    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(text).then(showCopied).catch(() => {
            fallbackCopy(text);
            showCopied();
        });
    } else {
        fallbackCopy(text);
        showCopied();
    }
}

function fallbackCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
        document.execCommand('copy');
    } catch (e) {
        // Ignora se bloqueado pelo ambiente
    }
    document.body.removeChild(textarea);
}

/**
 * Converte URLs do tipo github.com/.../blob/main/<arquivo> para caminho local relativo.
 */
function resolveLocalCertificateUrl(href) {
    const githubBlobPrefix = 'https://github.com/minoru-yamanaka/cv/blob/main/';
    if (href.startsWith(githubBlobPrefix)) {
        return href.slice(githubBlobPrefix.length);
    }
    return href;
}

/**
 * Verifica se o href aponta para um documento/certificado visualizável (PDF, DOCX ou imagem local).
 */
function isPreviewableCertificateHref(href) {
    const resolved = resolveLocalCertificateUrl(href);
    if (/^(https?:|mailto:|tel:|#)/i.test(resolved)) {
        return false;
    }
    const pathWithoutQuery = resolved.split(/[?#]/)[0];
    return /\.(pdf|docx|jpe?g|png|webp)$/i.test(pathWithoutQuery);
}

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
