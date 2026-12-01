<div align="center">

# 🛡️ GG Policy Intelligence

**Governança, Riscos e Compliance | Segurança da Informação**

Avalie políticas de segurança, identifique lacunas e acompanhe a maturidade documental em uma única plataforma.

[![DEMO](https://img.shields.io/badge/DEMO-2563EB?style=for-the-badge&logo=googlechrome&logoColor=white)](https://geovanniandrade.github.io/gg-policy-intelligence/) [![REPO](https://img.shields.io/badge/REPO-18181B?style=for-the-badge&logo=github&logoColor=white)](https://github.com/geovanniandrade/gg-policy-intelligence)

![Versão](https://img.shields.io/badge/Versão-1.0-2563EB?style=flat-square) ![Licença](https://img.shields.io/badge/Licença-MIT-2563EB?style=flat-square) ![Idioma](https://img.shields.io/badge/Idioma-PT--BR-2563EB?style=flat-square)

</div>

---

## 🎯 Sobre o projeto

O **GG Policy Intelligence** é uma plataforma open source voltada à avaliação de maturidade documental de segurança da informação. Seu objetivo é apoiar profissionais de GRC, infraestrutura e cibersegurança na identificação de lacunas, priorização de revisões e organização de políticas.

A plataforma inicia com o ambiente real vazio. Ative **Apresentar dados fictícios** no cabeçalho para explorar a demonstração. Os dois modos mantêm avaliações e regras em armazenamentos independentes. Avaliações são manuais e as regras são transparentes. Dados da versão anterior permanecem na chave localStorage original, sem importação automática, pois podem misturar exemplos e avaliações reais.

## 📊 Funcionalidades

| Módulo | Recursos |
|---|---|
| Dashboard executivo | Indicadores, nota geral e projeções de 3, 6 e 12 meses |
| Políticas | Cadastro de políticas, 15 categorias de referência e avaliação individual |
| Análise documental | Triagem automática local de PDF, DOCX e TXT pelo GG AI Engine, evidências e revisão humana |
| Lacunas | Identificação de documentos inexistentes |
| Plano de ação | Sugestões de adequação e revisão |
| Frameworks | Referências de segurança e proteção de dados |
| Regras | Pesos, prazos e penalidades configuráveis |
| Dados locais | Persistência no navegador, exportação JSON e exclusão de dados |

## 📚 Frameworks de referência

| Referência | Aplicação |
|---|---|
| ISO/IEC 27001:2022 | Gestão de segurança da informação e controles |
| NIST CSF 2.0 | Gestão de riscos cibernéticos |
| CIS Controls v8 | Práticas priorizadas de segurança |
| LGPD | Privacidade e proteção de dados pessoais |

O mapeamento granular de requisitos ainda está em desenvolvimento. O catálogo é uma referência adaptável, não uma exigência universal dos frameworks.

## 🧮 Metodologia de avaliação

| Critério | Peso padrão |
|---|---:|
| Cobertura dos requisitos | 50% |
| Qualidade documental | 20% |
| Governança | 30% |

**Nota final = nota base × multiplicador temporal**, limitada ao teto quando houver revisão obrigatória.

- Governança: publicada (100), aprovada (80), versão final (50) e rascunho (20).
- Revisão padrão: 12 meses para políticas, normas e procedimentos; 24 meses para diretrizes.
- Decaimento linear de 3 pontos percentuais por mês completo de atraso, com multiplicador mínimo de 50%.
- Documentos sem data recebem o multiplicador mínimo.
- Gatilhos de revisão limitam a nota a 60 pontos.
- Documentos inexistentes valem zero na média geral.

Os parâmetros são ajustáveis. O índice não representa certificação ou comprovação de implementação de controles.

## 🚀 Como utilizar

### Versão web

[Acessar a plataforma](https://geovanniandrade.github.io/gg-policy-intelligence/) diretamente pelo navegador, sem cadastro.

### Versão local

Pré-requisitos: Node.js 24 e Python 3.

```bash
git clone https://github.com/geovanniandrade/gg-policy-intelligence.git
cd gg-policy-intelligence
npm install --ignore-scripts
npm run build
python -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Abra [http://localhost:8000](http://localhost:8000). Também é possível baixar o [ZIP do projeto](https://github.com/geovanniandrade/gg-policy-intelligence/archive/refs/heads/main.zip) e executar o servidor na pasta extraída.

As bibliotecas de leitura são empacotadas localmente durante a compilação; não há CDN durante a análise. O instalador desktop ainda não está disponível.

## Motor de análise

GG AI Engine 0.2.0, incorporado localmente a partir do commit `7adae16e030f1c94f007f15d3f98809a3e3078ba`. Licença Apache 2.0 preservada em engine/LICENSE. Sem inferência generativa. O motor sugere uma categoria entre 15 categorias e aplica os critérios correspondentes após confirmação humana. O catálogo possui 33 critérios experimentais. A cobertura sugerida depende da revisão humana e indícios não comprovam conformidade.

## 🔒 Segurança e privacidade

- Processamento de documentos PDF, DOCX e TXT no navegador, sem envio a serviços de análise.
- Sem telemetria no código da aplicação.
- Avaliações armazenadas em localStorage, **sem criptografia**.
- Não utilize informações sensíveis na demonstração pública ou em computadores compartilhados.
- A ferramenta ainda não passou por auditoria independente.

Consulte a [política de segurança](SECURITY.md).

## 🛠️ Tecnologias

![HTML5](https://img.shields.io/badge/HTML5-2563EB?style=flat-square&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-2563EB?style=flat-square&logo=css&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-2563EB?style=flat-square&logo=javascript&logoColor=white) ![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-2563EB?style=flat-square&logo=github&logoColor=white)

```text
gg-policy-intelligence/
├── index.html       # Estrutura da interface
├── style.css        # Identidade visual
├── app.mjs          # Aplicação e dashboard
├── score.mjs        # Motor de pontuação
├── score.test.mjs   # Testes automatizados
├── SECURITY.md      # Segurança e privacidade
└── README.md        # Documentação
```

### Testes

Com Node.js instalado:

```bash
node --test score.test.mjs
```

### Publicação

GitHub Settings → Pages → Source → GitHub Actions. Execute o workflow Publicar plataforma.

## 🗺️ Roadmap

- [x] Dashboard e motor de pontuação
- [x] Inventário, lacunas e plano de ação
- [x] Avaliação manual e leitura TXT
- [x] Integração experimental do GG AI Engine 0.2.0 (33 critérios em 15 categorias, classificação preliminar e confirmação humana)
- [x] Extração experimental de PDF e DOCX (sem OCR)
- [ ] Mapeamento granular de requisitos
- [ ] Aplicativo desktop com Tauri e SQLite
- [ ] Inteligência artificial local opcional
- [ ] Histórico e trilha de auditoria

## 🤝 Contribuições e licença

Sugestões e melhorias são bem-vindas através das [Issues](https://github.com/geovanniandrade/gg-policy-intelligence/issues). Não publique documentos reais ou dados sensíveis.

Distribuído sob a [licença MIT](LICENSE).

---

<div align="center">

Desenvolvido por [Geovanni Andrade](https://github.com/geovanniandrade)

**GG Policy Intelligence · Governança com transparência**

</div>
