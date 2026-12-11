# Repositório Documental — `Dados/`

Estrutura centralizada de documentos, certificados, currículos e mídias do portfólio de **Minoru Yamanaka**, organizada segundo a lógica de banco de dados documental.

## Padrão de Nomenclatura

- Tudo em `snake_case` minúsculo, ASCII puro (sem espaços, acentos ou caracteres especiais).
- Documentos datados seguem o formato `AAAA_instituicao_descricao.ext` (ex.: `2026_faap_gestao_crise.pdf`).
- Índice programático completo disponível em [`catalogo.json`](catalogo.json).

## Estrutura de Categorias

| Categoria | Quantidade | Descrição |
| --- | ---: | --- |
| `01_curriculos/` | 7 | Currículos atuais (PDF/DOCX) e versões históricas/tags |
| `02_formacao_academica/` | 11 | Diplomas, declarações de matrícula e históricos escolares (Pós-Graduação, Graduação, Técnico e Educação Básica) |
| `03_certificacoes_fiap/` | 35 | Certificados da trilha FIAP Nano Courses separados por trilha temática |
| `04_certificacoes_extensoes/` | 45 | Certificados de extensão e capacitação organizados por instituição emissora |
| `05_cursos_corporativos_mackenzie/` | 13 | Treinamentos obrigatórios e corporativos realizados no Mackenzie |
| `06_voluntariado/` | 2 | Certificados de atuação voluntária (ESF e TDC SP) |
| `07_midia/` | 6 | Fotos de perfil, preview do site e ícones vetoriais |
| **Total** | **119** | **Documentos catalogados** |

## Rastreabilidade (Origem → Destino)

| ID | Categoria | Subcategoria | Caminho Atual | Origem Anterior |
| --- | --- | --- | --- | --- |
| DOC-001 | `01_curriculos` | `atual` | `Dados/01_curriculos/atual/cv_minoru_yamanaka.pdf` | `CV_Minoru_Yamanaka.pdf` |
| DOC-002 | `01_curriculos` | `atual` | `Dados/01_curriculos/atual/cv_minoru_yamanaka.docx` | `CV_Minoru_Yamanaka.docx` |
| DOC-003 | `01_curriculos` | `historico` | `Dados/01_curriculos/historico/2024_cv_minoru_yamanaka_canvas.pdf` | `cv/cv_minoru_08_2024_canvas.pdf` |
| DOC-004 | `01_curriculos` | `historico` | `Dados/01_curriculos/historico/cv_minoru_yamanaka_ia.docx` | `cv/cv_ia_minoru.docx` |
| DOC-005 | `01_curriculos` | `historico` | `Dados/01_curriculos/historico/cv_minoru_yamanaka_legado.docx` | `cv/cv_minoru.docx` |
| DOC-006 | `01_curriculos` | `historico` | `Dados/01_curriculos/historico/cv_minoru_yamanaka_legado.pdf` | `cv/cv_minoru.pdf` |
| DOC-007 | `01_curriculos` | `historico` | `Dados/01_curriculos/historico/competencias_tags_minoru.txt` | `cv/Competencias_tags_minoru.txt` |
| DOC-008 | `02_formacao_academica` | `pos_graduacao` | `Dados/02_formacao_academica/pos_graduacao/2026_faap_declaracao_matricula_pos_gestao_projetos.pdf` | `certificados_faap/FAAP declaracao de matricula.pdf` |
| DOC-009 | `02_formacao_academica` | `pos_graduacao` | `Dados/02_formacao_academica/pos_graduacao/2026_mackenzie_declaracao_matricula_pos_ia_data_science.pdf` | `certificados_mackenzie/Mackenzie declaracao de matricula.pdf` |
| DOC-010 | `02_formacao_academica` | `pos_graduacao` | `Dados/02_formacao_academica/pos_graduacao/2026_mackenzie_contrato_pos_ia_data_science.pdf` | `certificados_mackenzie/contrato_pos_mackenzie.pdf` |
| DOC-011 | `02_formacao_academica` | `graduacao` | `Dados/02_formacao_academica/graduacao/2024_unicid_diploma_ads.pdf` | `certificados/ADS_UNICID_2024.pdf` |
| DOC-012 | `02_formacao_academica` | `graduacao` | `Dados/02_formacao_academica/graduacao/2024_unicid_diploma_ads.xml` | `certificados/ADS_UNICID_2024.xml` |
| DOC-013 | `02_formacao_academica` | `graduacao` | `Dados/02_formacao_academica/graduacao/2024_unicid_historico_grade_ads.pdf` | `certificados/historico_grade_ads_minoru.pdf` |
| DOC-014 | `02_formacao_academica` | `tecnico` | `Dados/02_formacao_academica/tecnico/2026_senac_diploma_tecnico_informatica_internet.pdf` | `certificados/Senac Tecnico de Informatica para Internet.pdf` |
| DOC-015 | `02_formacao_academica` | `tecnico` | `Dados/02_formacao_academica/tecnico/2025_senac_declaracao_cursando_tecnico_informatica.pdf` | `certificados/declaracao_CURSANDO_SENAC_2025.pdf` |
| DOC-016 | `03_certificacoes_fiap` | `business` | `Dados/03_certificacoes_fiap/business/2026_fiap_business_intelligence_bi.pdf` | `certificados_fiap/Business_Intelligence_(BI).pdf` |
| DOC-017 | `03_certificacoes_fiap` | `business` | `Dados/03_certificacoes_fiap/business/2026_fiap_customer_experience_management.pdf` | `certificados_fiap/Customer_Experience_Management.pdf` |
| DOC-018 | `03_certificacoes_fiap` | `business` | `Dados/03_certificacoes_fiap/business/2026_fiap_gestao_financeira_empresas.pdf` | `certificados_fiap/Gestao_Financeira_de_Empresas.pdf` |
| DOC-019 | `03_certificacoes_fiap` | `business` | `Dados/03_certificacoes_fiap/business/2026_fiap_jovens_lideres.pdf` | `certificados_fiap/Jovens_Lideres.pdf` |
| DOC-020 | `03_certificacoes_fiap` | `business` | `Dados/03_certificacoes_fiap/business/2026_fiap_leadership_communication.pdf` | `certificados_fiap/Leadership_Communication.pdf` |
| DOC-021 | `03_certificacoes_fiap` | `cloud` | `Dados/03_certificacoes_fiap/cloud/2026_fiap_cloud_fundamentals_administration_solution_architect.pdf` | `certificados_fiap/Cloud_Fundamentals_Administration_and_Solution_Architect.pdf` |
| DOC-022 | `03_certificacoes_fiap` | `cloud` | `Dados/03_certificacoes_fiap/cloud/2026_fiap_devops_agile_culture.pdf` | `certificados_fiap/DevOps_&_Agile_Culture.pdf` |
| DOC-023 | `03_certificacoes_fiap` | `cloud` | `Dados/03_certificacoes_fiap/cloud/2026_fiap_gestao_infraestrutura_ti.pdf` | `certificados_fiap/Gestao_de_Infraestrutura_de_TI.pdf` |
| DOC-024 | `03_certificacoes_fiap` | `cloud` | `Dados/03_certificacoes_fiap/cloud/2026_fiap_linux_fundamentos.pdf` | `certificados_fiap/Linux_Fundamentos.pdf` |
| DOC-025 | `03_certificacoes_fiap` | `data_science` | `Dados/03_certificacoes_fiap/data_science/2026_fiap_agentes_autonomos_agentic_ai.pdf` | `certificados_fiap/Agentes_Autonomos_(Agentic_AI).pdf` |
| DOC-026 | `03_certificacoes_fiap` | `data_science` | `Dados/03_certificacoes_fiap/data_science/2026_fiap_big_data_analytics.pdf` | `certificados_fiap/Big_Data_&_Analytics.pdf` |
| DOC-027 | `03_certificacoes_fiap` | `data_science` | `Dados/03_certificacoes_fiap/data_science/2026_fiap_inteligencia_artificial_computacional.pdf` | `certificados_fiap/Inteligencia_artificial_e_Computacional.pdf` |
| DOC-028 | `03_certificacoes_fiap` | `data_science` | `Dados/03_certificacoes_fiap/data_science/2026_fiap_inteligencia_artificial_responsavel.pdf` | `certificados_fiap/Inteligencia_Artificial_Responsavel.pdf` |
| DOC-029 | `03_certificacoes_fiap` | `data_science` | `Dados/03_certificacoes_fiap/data_science/2026_fiap_prompt_engineering.pdf` | `certificados_fiap/Prompt_Engineering.pdf` |
| DOC-030 | `03_certificacoes_fiap` | `design` | `Dados/03_certificacoes_fiap/design/2026_fiap_design_grafico.pdf` | `certificados_fiap/Design_Grafico.pdf` |
| DOC-031 | `03_certificacoes_fiap` | `design` | `Dados/03_certificacoes_fiap/design/2026_fiap_design_thinking.pdf` | `certificados_fiap/Design_Thinking.pdf` |
| DOC-032 | `03_certificacoes_fiap` | `design` | `Dados/03_certificacoes_fiap/design/2026_fiap_design_thinking_process.pdf` | `certificados_fiap/Design_Thinking_Process.pdf` |
| DOC-033 | `03_certificacoes_fiap` | `design` | `Dados/03_certificacoes_fiap/design/2026_fiap_game_design.pdf` | `certificados_fiap/Game_Design.pdf` |
| DOC-034 | `03_certificacoes_fiap` | `design` | `Dados/03_certificacoes_fiap/design/2026_fiap_generative_ai_for_design.pdf` | `certificados_fiap/Generative_AI_for_Design.pdf` |
| DOC-035 | `03_certificacoes_fiap` | `design` | `Dados/03_certificacoes_fiap/design/2026_fiap_user_experience.pdf` | `certificados_fiap/User_Experience.pdf` |
| DOC-036 | `03_certificacoes_fiap` | `development` | `Dados/03_certificacoes_fiap/development/2026_fiap_android.pdf` | `certificados_fiap/Android.pdf` |
| DOC-037 | `03_certificacoes_fiap` | `development` | `Dados/03_certificacoes_fiap/development/2026_fiap_engenharia_software.pdf` | `certificados_fiap/Engenharia_de_Software.pdf` |
| DOC-038 | `03_certificacoes_fiap` | `development` | `Dados/03_certificacoes_fiap/development/2026_fiap_generative_ai_for_coding.pdf` | `certificados_fiap/Generative_AI_for_Coding.pdf` |
| DOC-039 | `03_certificacoes_fiap` | `development` | `Dados/03_certificacoes_fiap/development/2026_fiap_java_development.pdf` | `certificados_fiap/Java_Development.pdf` |
| DOC-040 | `03_certificacoes_fiap` | `development` | `Dados/03_certificacoes_fiap/development/2026_fiap_java_fundamentos.pdf` | `certificados_fiap/Java_Fundamentos.pdf` |
| DOC-041 | `03_certificacoes_fiap` | `development` | `Dados/03_certificacoes_fiap/development/2026_fiap_learn_to_program.pdf` | `certificados_fiap/Learn_to_Program.pdf` |
| DOC-042 | `03_certificacoes_fiap` | `development` | `Dados/03_certificacoes_fiap/development/2026_fiap_python.pdf` | `certificados_fiap/Python.pdf` |
| DOC-043 | `03_certificacoes_fiap` | `development` | `Dados/03_certificacoes_fiap/development/2026_fiap_python_development.pdf` | `certificados_fiap/Python_Development.pdf` |
| DOC-044 | `03_certificacoes_fiap` | `innovation` | `Dados/03_certificacoes_fiap/innovation/2026_fiap_blockchain.pdf` | `certificados_fiap/Blockchain.pdf` |
| DOC-045 | `03_certificacoes_fiap` | `innovation` | `Dados/03_certificacoes_fiap/innovation/2026_fiap_blockchain_advanced.pdf` | `certificados_fiap/Blockchain_Advanced.pdf` |
| DOC-046 | `03_certificacoes_fiap` | `innovation` | `Dados/03_certificacoes_fiap/innovation/2026_fiap_chatbots.pdf` | `certificados_fiap/Chatbots.pdf` |
| DOC-047 | `03_certificacoes_fiap` | `innovation` | `Dados/03_certificacoes_fiap/innovation/2026_fiap_solucoes_tecnologicas_emergentes.pdf` | `certificados_fiap/Solucoes_Tecnologicas_Emergentes.pdf` |
| DOC-048 | `03_certificacoes_fiap` | `marketing` | `Dados/03_certificacoes_fiap/marketing/2026_fiap_marketing_plataformas_social_media.pdf` | `certificados_fiap/Marketing_em_Plataformas_de_Social_Media.pdf` |
| DOC-049 | `03_certificacoes_fiap` | `marketing` | `Dados/03_certificacoes_fiap/marketing/2026_fiap_mobile_marketing.pdf` | `certificados_fiap/Mobile_Marketing.pdf` |
| DOC-050 | `03_certificacoes_fiap` | `security` | `Dados/03_certificacoes_fiap/security/2026_fiap_cybersecurity.pdf` | `certificados_fiap/Cybersecurity.pdf` |
| DOC-051 | `04_certificacoes_extensoes` | `faap` | `Dados/04_certificacoes_extensoes/faap/2026_faap_gestao_crise.pdf` | `certificados_faap/Gestao_de_Crise.pdf` |
| DOC-052 | `04_certificacoes_extensoes` | `faap` | `Dados/04_certificacoes_extensoes/faap/2026_faap_inteligencia_artificial.pdf` | `certificados_faap/Inteligencia_Artificial.pdf` |
| DOC-053 | `04_certificacoes_extensoes` | `einstein` | `Dados/04_certificacoes_extensoes/einstein/2026_einstein_acessibilidade_equidade_educacao_ia.pdf` | `certificados_einstein/Declaracao_Acessibilidade_e_Equidade_na_Educacao_com_IA.pdf` |
| DOC-054 | `04_certificacoes_extensoes` | `enap` | `Dados/04_certificacoes_extensoes/enap/2026_enap_avaliadores_artigos_cientificos.pdf` | `certificados_enap/avaliadores_de_artigos_cientificos_turma_out2026_certificado.pdf` |
| DOC-055 | `04_certificacoes_extensoes` | `enap` | `Dados/04_certificacoes_extensoes/enap/2026_enap_criando_agentes_copilot_studio_microsoft_365.pdf` | `certificados_enap/criando_agentes_com_copilot_studio_para_microsoft_365_turma_out2026_certificado.pdf` |
| DOC-056 | `04_certificacoes_extensoes` | `enap` | `Dados/04_certificacoes_extensoes/enap/2026_enap_gestao_pessoas.pdf` | `certificados_enap/gestao_de_pessoas_turma_out2026_certificado.pdf` |
| DOC-057 | `04_certificacoes_extensoes` | `enap` | `Dados/04_certificacoes_extensoes/enap/2026_enap_gestao_projetos.pdf` | `certificados_enap/gestao_de_projetos_turma_out2026_certificado.pdf` |
| DOC-058 | `04_certificacoes_extensoes` | `enap` | `Dados/04_certificacoes_extensoes/enap/2026_enap_gestao_projetos_educacionais.pdf` | `certificados_enap/gestao_de_projetos_educacionais_turma_out2026_certificado.pdf` |
| DOC-059 | `04_certificacoes_extensoes` | `enap` | `Dados/04_certificacoes_extensoes/enap/2026_enap_governanca_dados.pdf` | `certificados_enap/governanca_de_dados_turma_out2026_certificado.pdf` |
| DOC-060 | `04_certificacoes_extensoes` | `enap` | `Dados/04_certificacoes_extensoes/enap/url_portal_enap.txt` | `certificados_enap/url_portal_enap.txt` |
| DOC-061 | `04_certificacoes_extensoes` | `mackenzie` | `Dados/04_certificacoes_extensoes/mackenzie/2026_mackenzie_assistentes_pesquisa_gpts_notebooklm.pdf` | `certificados/ASSISTENTES_DE_PESQUISA_COM_GPTS_PERSONALIZADOS_NO_CHATGPT_E_NOTEBOOKLM.pdf` |
| DOC-062 | `04_certificacoes_extensoes` | `mackenzie` | `Dados/04_certificacoes_extensoes/mackenzie/2026_mackenzie_arte_criacao_prompt.pdf` | `certificados_mackenzie/a arte de criação de prompt.pdf` |
| DOC-063 | `04_certificacoes_extensoes` | `mackenzie` | `Dados/04_certificacoes_extensoes/mackenzie/2026_mackenzie_blueprint_educacional.pdf` | `certificados_mackenzie/Blueprint educacional.pdf` |
| DOC-064 | `04_certificacoes_extensoes` | `mackenzie` | `Dados/04_certificacoes_extensoes/mackenzie/2026_mackenzie_empowerment.pdf` | `certificados_mackenzie/Curso de Empowerment.pdf` |
| DOC-065 | `04_certificacoes_extensoes` | `mackenzie` | `Dados/04_certificacoes_extensoes/mackenzie/2026_mackenzie_feedback.pdf` | `certificados_mackenzie/Curso de Feedback.pdf` |
| DOC-066 | `04_certificacoes_extensoes` | `mackenzie` | `Dados/04_certificacoes_extensoes/mackenzie/2026_mackenzie_okrs_objetivos_metas.pdf` | `certificados_mackenzie/Curso de OKRs objetivos e metas.pdf` |
| DOC-067 | `04_certificacoes_extensoes` | `mackenzie` | `Dados/04_certificacoes_extensoes/mackenzie/2026_mackenzie_data_analytics.pdf` | `certificados_mackenzie/Data analytics.pdf` |
| DOC-068 | `04_certificacoes_extensoes` | `mackenzie` | `Dados/04_certificacoes_extensoes/mackenzie/2026_mackenzie_dcns.pdf` | `certificados_mackenzie/Dcns.pdf` |
| DOC-069 | `04_certificacoes_extensoes` | `mackenzie` | `Dados/04_certificacoes_extensoes/mackenzie/2026_mackenzie_gerenciamento_processos.pdf` | `certificados_mackenzie/gerenciamento de processos.pdf` |
| DOC-070 | `04_certificacoes_extensoes` | `mackenzie` | `Dados/04_certificacoes_extensoes/mackenzie/2026_mackenzie_metodologias_ageis.pdf` | `certificados_mackenzie/Metodologias ágeis.pdf` |
| DOC-071 | `04_certificacoes_extensoes` | `mackenzie` | `Dados/04_certificacoes_extensoes/mackenzie/2026_mackenzie_power_bi_basico_avancado.pdf` | `certificados_mackenzie/Power BI do básico ao avançado.pdf` |
| DOC-072 | `04_certificacoes_extensoes` | `senac` | `Dados/04_certificacoes_extensoes/senac/2025_senac_desenvolvedor_backend.pdf` | `certificados/Senac_Backend_2025.pdf` |
| DOC-073 | `04_certificacoes_extensoes` | `senac` | `Dados/04_certificacoes_extensoes/senac/2025_senac_desenvolvedor_frontend.pdf` | `certificados/Senac_Frontend_2025.pdf` |
| DOC-074 | `04_certificacoes_extensoes` | `senai` | `Dados/04_certificacoes_extensoes/senai/2024_senai_banco_dados_data_science.pdf` | `certificados/Banco_de_Dados_para_Data_Science_Senai_2024.pdf` |
| DOC-075 | `04_certificacoes_extensoes` | `senai` | `Dados/04_certificacoes_extensoes/senai/2024_senai_microsoft_office_excel.pdf` | `certificados/Microsoft_Office_Excel_SENAI_2024.pdf` |
| DOC-076 | `04_certificacoes_extensoes` | `senai` | `Dados/04_certificacoes_extensoes/senai/2024_senai_implementacao_big_data.pdf` | `certificados/Implementacao_em_Big_Data_Senai_2024.pdf` |
| DOC-077 | `04_certificacoes_extensoes` | `senai` | `Dados/04_certificacoes_extensoes/senai/2024_senai_python_data_science.pdf` | `certificados/Programacao_em_Python_para_Data_Science_Senai_2024.pdf` |
| DOC-078 | `04_certificacoes_extensoes` | `senai` | `Dados/04_certificacoes_extensoes/senai/2024_senai_power_bi.pdf` | `certificados/Power_BI_Senai_2024.pdf` |
| DOC-079 | `04_certificacoes_extensoes` | `senai` | `Dados/04_certificacoes_extensoes/senai/2024_senai_programacao_python.pdf` | `certificados/Python_programacao_2024.pdf` |
| DOC-080 | `04_certificacoes_extensoes` | `senai` | `Dados/04_certificacoes_extensoes/senai/2024_senai_web_design_frontend.pdf` | `certificados/Web_design_2024.pdf` |
| DOC-081 | `04_certificacoes_extensoes` | `senai` | `Dados/04_certificacoes_extensoes/senai/2023_senai_oracle_java_foundations.pdf` | `certificados/Programacao_Oracle_Java_Foundations.pdf` |
| DOC-082 | `04_certificacoes_extensoes` | `senai` | `Dados/04_certificacoes_extensoes/senai/2023_senai_desenvolvedor_aplicacoes_android.pdf` | `certificados/Desenvolvedor_de_aplicacoes_para_Android.pdf` |
| DOC-083 | `04_certificacoes_extensoes` | `fgv` | `Dados/04_certificacoes_extensoes/fgv/2026_fgv_metodologias_ativas.pdf` | `certificados/METODOLOGIAS_ATIVAS_Fgv.pdf` |
| DOC-084 | `04_certificacoes_extensoes` | `fgv` | `Dados/04_certificacoes_extensoes/fgv/2024_fgv_introducao_ciencia_dados.pdf` | `certificados/Fgv_introducao_a_ciencia_de_dados.pdf` |
| DOC-085 | `04_certificacoes_extensoes` | `pucrs` | `Dados/04_certificacoes_extensoes/pucrs/2024_pucrs_design_centrado_usuario.pdf` | `certificados/PUCRS_Design_Centrado_no_Usuario.pdf` |
| DOC-086 | `04_certificacoes_extensoes` | `pucrs` | `Dados/04_certificacoes_extensoes/pucrs/2024_pucrs_compliance_protecao_dados.pdf` | `certificados/PUCRS_Compliance_e_Protecao_de_Dados_2024.pdf` |
| DOC-087 | `04_certificacoes_extensoes` | `sebrae` | `Dados/04_certificacoes_extensoes/sebrae/2024_sebrae_solucoes_ageis.pdf` | `certificados/Certificado _solucoes_ageis_0724.pdf` |
| DOC-088 | `04_certificacoes_extensoes` | `sebrae` | `Dados/04_certificacoes_extensoes/sebrae/2024_sebrae_gestao_recursos_humanos.pdf` | `certificados/Sebrae_RH.pdf` |
| DOC-089 | `04_certificacoes_extensoes` | `bradesco` | `Dados/04_certificacoes_extensoes/bradesco/2023_bradesco_microsoft_power_bi.pdf` | `certificados/ANALISE_POWER_BI_INICIANTE.pdf` |
| DOC-090 | `04_certificacoes_extensoes` | `bradesco` | `Dados/04_certificacoes_extensoes/bradesco/2023_bradesco_projetos_sistemas_ti.pdf` | `certificados/Projetos_de_sistemas_de_ti.pdf` |
| DOC-091 | `04_certificacoes_extensoes` | `oracle_google_outros` | `Dados/04_certificacoes_extensoes/oracle_google_outros/2023_oracle_java_foundations.jpg` | `certificados/Java_Foundations_certificado.jpg` |
| DOC-092 | `04_certificacoes_extensoes` | `oracle_google_outros` | `Dados/04_certificacoes_extensoes/oracle_google_outros/2023_google_fundamentos_marketing_digital.jpg` | `certificados/Google_Marketing_Digital_certificate.jpg` |
| DOC-093 | `04_certificacoes_extensoes` | `oracle_google_outros` | `Dados/04_certificacoes_extensoes/oracle_google_outros/2022_devmedia_primeiro_banco_dados_mysql.jpg` | `certificados/Primeiro_Banco_de_Dados_no_MySQL_DevMedia.jpg` |
| DOC-094 | `04_certificacoes_extensoes` | `oracle_google_outros` | `Dados/04_certificacoes_extensoes/oracle_google_outros/linkedin_learning_certificado.pdf` | `certificados/Certificado do LinkedIn Learning.pdf` |
| DOC-095 | `05_cursos_corporativos_mackenzie` | `obrigatorios` | `Dados/05_cursos_corporativos_mackenzie/2026_mackenzie_ambientacao_mackenzie.pdf` | `certificados_mackenzie/CURSOS_OBRIGATORIOS/Ambientação Mackenzie.pdf` |
| DOC-096 | `05_cursos_corporativos_mackenzie` | `obrigatorios` | `Dados/05_cursos_corporativos_mackenzie/2026_mackenzie_codigo_etica.pdf` | `certificados_mackenzie/CURSOS_OBRIGATORIOS/Código de ética.pdf` |
| DOC-097 | `05_cursos_corporativos_mackenzie` | `obrigatorios` | `Dados/05_cursos_corporativos_mackenzie/2026_mackenzie_gestao_senhas_seguras.pdf` | `certificados_mackenzie/CURSOS_OBRIGATORIOS/Gestão de senhas seguras.pdf` |
| DOC-098 | `05_cursos_corporativos_mackenzie` | `obrigatorios` | `Dados/05_cursos_corporativos_mackenzie/2026_mackenzie_lgpd_protecao_dados.pdf` | `certificados_mackenzie/CURSOS_OBRIGATORIOS/LGPD Lei Geral de Proteção de Dados.pdf` |
| DOC-099 | `05_cursos_corporativos_mackenzie` | `obrigatorios` | `Dados/05_cursos_corporativos_mackenzie/2026_mackenzie_nossa_identidade.pdf` | `certificados_mackenzie/CURSOS_OBRIGATORIOS/Nossa identidade.pdf` |
| DOC-100 | `05_cursos_corporativos_mackenzie` | `obrigatorios` | `Dados/05_cursos_corporativos_mackenzie/2026_mackenzie_o_mackenzista.pdf` | `certificados_mackenzie/CURSOS_OBRIGATORIOS/O mackenzista.pdf` |
| DOC-101 | `05_cursos_corporativos_mackenzie` | `obrigatorios` | `Dados/05_cursos_corporativos_mackenzie/2026_mackenzie_o_que_e_compliance.pdf` | `certificados_mackenzie/CURSOS_OBRIGATORIOS/O que é compliance.pdf` |
| DOC-102 | `05_cursos_corporativos_mackenzie` | `obrigatorios` | `Dados/05_cursos_corporativos_mackenzie/2026_mackenzie_prevencao_assedio_trabalho.pdf` | `certificados_mackenzie/CURSOS_OBRIGATORIOS/Prevenção contra o assédio no trabalho.pdf` |
| DOC-103 | `05_cursos_corporativos_mackenzie` | `obrigatorios` | `Dados/05_cursos_corporativos_mackenzie/2026_mackenzie_programa_inclusao.pdf` | `certificados_mackenzie/CURSOS_OBRIGATORIOS/Programa Mackenzie de inclusão.pdf` |
| DOC-104 | `05_cursos_corporativos_mackenzie` | `obrigatorios` | `Dados/05_cursos_corporativos_mackenzie/2026_mackenzie_protocolo_higienizacao_maos.pdf` | `certificados_mackenzie/CURSOS_OBRIGATORIOS/Protocolo de higienização das mãos.pdf` |
| DOC-105 | `05_cursos_corporativos_mackenzie` | `obrigatorios` | `Dados/05_cursos_corporativos_mackenzie/2026_mackenzie_seguranca_dados_conformidade.pdf` | `certificados_mackenzie/CURSOS_OBRIGATORIOS/Segurança de dados e conformidade.pdf` |
| DOC-106 | `05_cursos_corporativos_mackenzie` | `obrigatorios` | `Dados/05_cursos_corporativos_mackenzie/2026_mackenzie_seguranca_medicina_trabalho.pdf` | `certificados_mackenzie/CURSOS_OBRIGATORIOS/Segurança e medicina no trabalho.pdf` |
| DOC-107 | `05_cursos_corporativos_mackenzie` | `obrigatorios` | `Dados/05_cursos_corporativos_mackenzie/2026_mackenzie_seguranca_home_office.pdf` | `certificados_mackenzie/CURSOS_OBRIGATORIOS/Segurança no home office.pdf` |
| DOC-108 | `06_voluntariado` | `esf` | `Dados/06_voluntariado/2025_esf_voluntariado_docente_dev_web.pdf` | `certificados/certificado_voluntariado_esf_minoru_yamanaka.pdf` |
| DOC-109 | `06_voluntariado` | `tdcsp` | `Dados/06_voluntariado/2024_tdcsp_voluntariado_hub_carreiras.pdf` | `certificados/certificados_TDCSP_24.pdf` |
| DOC-110 | `07_midia` | `perfil` | `Dados/07_midia/perfil/perfil_principal.jpg` | `img/perfil2.jpg` |
| DOC-111 | `07_midia` | `perfil` | `Dados/07_midia/perfil/perfil_alternativo.jpg` | `img/perfil.jpg` |
| DOC-112 | `07_midia` | `perfil` | `Dados/07_midia/perfil/site_preview.png` | `img/site.png` |
| DOC-113 | `07_midia` | `icones` | `Dados/07_midia/icones/icone_github.svg` | `img/github.svg` |
| DOC-114 | `07_midia` | `icones` | `Dados/07_midia/icones/icone_linkedin.svg` | `img/linkedin.svg` |
| DOC-115 | `07_midia` | `icones` | `Dados/07_midia/icones/icone_youtube.svg` | `img/youtube.svg` |
| DOC-116 | `02_formacao_academica` | `educacao_basica` | `Dados/02_formacao_academica/educacao_basica/2011_ee_milton_cruzeiro_historico_ensino_fundamental.pdf` | `Dados/Ensino_Fundamental_Certificado.pdf` |
| DOC-117 | `02_formacao_academica` | `educacao_basica` | `Dados/02_formacao_academica/educacao_basica/2014_ee_milton_cruzeiro_historico_ensino_medio.pdf` | `Google Drive: ensino médio (1).pdf` |
| DOC-118 | `02_formacao_academica` | `tecnico` | `Dados/02_formacao_academica/tecnico/2024_senac_declaracao_matricula_tecnico_informatica.pdf` | `Dados/Declaracao_Matricula_Senac_Lapa_Tito_2024.pdf` |
| DOC-119 | `04_certificacoes_extensoes` | `senac` | `Dados/04_certificacoes_extensoes/senac/2026_senac_desenvolvedor_mobile.pdf` | `Dados/04_certificacoes_extensoes/senac/2026_senac_desenvolvedor_mobile.pdf` |
