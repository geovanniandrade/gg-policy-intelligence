# 🛡 GG Policy Intelligence

Plataforma de governança e avaliação de maturidade documental de segurança da informação.

[DEMO (após ativação do Pages)](https://geovanniandrade.github.io/gg-policy-intelligence/) · [REPO](https://github.com/geovanniandrade/gg-policy-intelligence)

## V1.0 — MVP
Painel, inventário de 15 categorias demonstrativas, edição manual, projeção temporal, lacunas, plano de ação, regras ajustáveis, leitura local de TXT e exportação JSON. Dados iniciais fictícios. O catálogo é uma referência, não uma obrigação universal.

## Executar localmente
Clone ou baixe o ZIP do repositório. Com Python 3 instalado, execute na pasta do projeto:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Abra http://localhost:8000. Não há dependências externas de execução.

## Publicar
Settings → Pages → Deploy from a branch → main → / (root) → Save.

## Metodologia
Base = cobertura × 50% + qualidade × 20% + governança × 30%.
Multiplicador linear: queda de 3 pontos percentuais por mês completo após vencimento, piso de 50%; sem data, piso imediato. Gatilho ativo limita a nota a 60. Inexistentes valem zero. A média inclui todo o catálogo. Os pesos e prazos são ajustáveis.

## Privacidade e limitações
Sem envio de documentos pelo código da aplicação. Avaliações e evidências ficam no localStorage sem criptografia; não use dados sensíveis na demonstração pública. TXT é lido em memória. Não há IA, extração PDF/DOCX, certificação, mapeamento granular validado ou instalador desktop. A avaliação é manual e não prova implementação de controles.

## Roadmap
PDF/DOCX, catálogo granular, React/TypeScript e Tauri/SQLite, instaladores, IA local opcional, histórico e auditoria. A V1.0 usa JavaScript nativo para facilitar execução sem dependências.

## Testes
Com Node.js instalado: `node --test score.test.mjs`.

Licença MIT.
