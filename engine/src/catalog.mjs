// Critérios originais de triagem; não reproduzem textos normativos.
export const catalog=Object.freeze([
{id:'AC-01',title:'Aprovação de concessão',groups:[['concessão','conceder','solicitação de acesso'],['aprovação','aprovar','autorização'],['acesso','acessos','permissão','permissões','credenciais']],reference:'ISO/IEC 27001 A.5.18',recommendation:'Definir fluxo de solicitação e aprovação de acesso.'},
{id:'AC-02',title:'Revogação de acesso',groups:[['revogação','revogar','desativação'],['desligamento','término','encerramento'],['acesso','acessos','permissão','permissões','credenciais']],reference:'CIS Controls 6.2',recommendation:'Definir revogação após desligamento ou mudança de função.'},
{id:'AC-03',title:'Revisão de acessos',groups:[['revisão','revisar','recertificação'],['periódica','trimestral','semestral','anual'],['acesso','acessos','permissão','permissões','credenciais']],reference:'ISO/IEC 27001 A.5.18',recommendation:'Definir periodicidade e responsáveis pela revisão.'},
{id:'AC-04',title:'Segregação de funções',groups:[['segregação de funções','separação de funções'],['conflito','incompatibilidade','aprovação']],reference:'ISO/IEC 27001 A.5.3',recommendation:'Definir funções incompatíveis e tratamento de exceções.'},
{id:'AC-05',title:'Privilégio mínimo',groups:[['privilégio mínimo','menor privilégio'],['acesso','permissão','permissões']],reference:'ISO/IEC 27001 A.8.2',recommendation:'Definir restrições a acessos privilegiados.'}
].map(c=>Object.freeze({...c,groups:Object.freeze(c.groups.map(g=>Object.freeze(g)))})));

export const extendedCatalog=Object.freeze([
  {
    "id": "SI-01",
    "title": "Critério: responsabilidades / responsáveis",
    "groups": [
      [
        "segurança da informação"
      ],
      [
        "responsabilidades",
        "responsáveis"
      ]
    ],
    "reference": "ISO/IEC 27001 A.5.1",
    "recommendation": "Documentar responsabilidades ou responsáveis no contexto de segurança da informação.",
    "category": "Segurança da informação"
  },
  {
    "id": "SI-02",
    "title": "Critério: revisão / vigência",
    "groups": [
      [
        "segurança da informação"
      ],
      [
        "revisão",
        "vigência"
      ]
    ],
    "reference": "ISO/IEC 27001 A.5.1",
    "recommendation": "Documentar revisão ou vigência no contexto de segurança da informação.",
    "category": "Segurança da informação"
  },
  {
    "id": "IR-01",
    "title": "Critério: notificação / comunicação",
    "groups": [
      [
        "incidentes de segurança"
      ],
      [
        "notificação",
        "comunicação"
      ]
    ],
    "reference": "ISO/IEC 27001 A.5.24",
    "recommendation": "Documentar notificação ou comunicação no contexto de gestão de incidentes.",
    "category": "Gestão de incidentes"
  },
  {
    "id": "IR-02",
    "title": "Critério: resposta / contenção",
    "groups": [
      [
        "incidentes de segurança"
      ],
      [
        "resposta",
        "contenção"
      ]
    ],
    "reference": "ISO/IEC 27001 A.5.24",
    "recommendation": "Documentar resposta ou contenção no contexto de gestão de incidentes.",
    "category": "Gestão de incidentes"
  },
  {
    "id": "VM-01",
    "title": "Critério: varredura / identificação",
    "groups": [
      [
        "vulnerabilidades"
      ],
      [
        "varredura",
        "identificação"
      ]
    ],
    "reference": "ISO/IEC 27001 A.8.8",
    "recommendation": "Documentar varredura ou identificação no contexto de gestão de vulnerabilidades.",
    "category": "Gestão de vulnerabilidades"
  },
  {
    "id": "VM-02",
    "title": "Critério: correção / remediação",
    "groups": [
      [
        "vulnerabilidades"
      ],
      [
        "correção",
        "remediação"
      ]
    ],
    "reference": "ISO/IEC 27001 A.8.8",
    "recommendation": "Documentar correção ou remediação no contexto de gestão de vulnerabilidades.",
    "category": "Gestão de vulnerabilidades"
  },
  {
    "id": "BK-01",
    "title": "Critério: periodicidade / frequência / diário",
    "groups": [
      [
        "backup"
      ],
      [
        "periodicidade",
        "frequência",
        "diário"
      ]
    ],
    "reference": "ISO/IEC 27001 A.8.13",
    "recommendation": "Documentar periodicidade ou frequência ou diário no contexto de backup e recuperação.",
    "category": "Backup e recuperação"
  },
  {
    "id": "BK-02",
    "title": "Critério: restauração / recuperação",
    "groups": [
      [
        "backup"
      ],
      [
        "restauração",
        "recuperação"
      ]
    ],
    "reference": "ISO/IEC 27001 A.8.13",
    "recommendation": "Documentar restauração ou recuperação no contexto de backup e recuperação.",
    "category": "Backup e recuperação"
  },
  {
    "id": "PR-01",
    "title": "Critério: proteção / segurança",
    "groups": [
      [
        "dados pessoais"
      ],
      [
        "proteção",
        "segurança"
      ]
    ],
    "reference": "LGPD art. 46",
    "recommendation": "Documentar proteção ou segurança no contexto de privacidade e proteção de dados.",
    "category": "Privacidade e proteção de dados"
  },
  {
    "id": "PR-02",
    "title": "Critério: acesso / restrição",
    "groups": [
      [
        "dados pessoais"
      ],
      [
        "acesso",
        "restrição"
      ]
    ],
    "reference": "LGPD art. 46",
    "recommendation": "Documentar acesso ou restrição no contexto de privacidade e proteção de dados.",
    "category": "Privacidade e proteção de dados"
  },
  {
    "id": "CL-01",
    "title": "Critério: confidencial / restrito / público",
    "groups": [
      [
        "classificação da informação"
      ],
      [
        "confidencial",
        "restrito",
        "público"
      ]
    ],
    "reference": "ISO/IEC 27001 A.5.12",
    "recommendation": "Documentar confidencial ou restrito ou público no contexto de classificação da informação.",
    "category": "Classificação da informação"
  },
  {
    "id": "CL-02",
    "title": "Critério: rotulagem / classificação",
    "groups": [
      [
        "classificação da informação"
      ],
      [
        "rotulagem",
        "classificação"
      ]
    ],
    "reference": "ISO/IEC 27001 A.5.12",
    "recommendation": "Documentar rotulagem ou classificação no contexto de classificação da informação.",
    "category": "Classificação da informação"
  },
  {
    "id": "SU-01",
    "title": "Critério: risco / avaliação",
    "groups": [
      [
        "fornecedores"
      ],
      [
        "risco",
        "avaliação"
      ]
    ],
    "reference": "ISO/IEC 27001 A.5.19",
    "recommendation": "Documentar risco ou avaliação no contexto de segurança de fornecedores.",
    "category": "Segurança de fornecedores"
  },
  {
    "id": "SU-02",
    "title": "Critério: contrato / requisitos",
    "groups": [
      [
        "fornecedores"
      ],
      [
        "contrato",
        "requisitos"
      ]
    ],
    "reference": "ISO/IEC 27001 A.5.19",
    "recommendation": "Documentar contrato ou requisitos no contexto de segurança de fornecedores.",
    "category": "Segurança de fornecedores"
  },
  {
    "id": "BC-01",
    "title": "Critério: recuperação / contingência",
    "groups": [
      [
        "continuidade de negócios"
      ],
      [
        "recuperação",
        "contingência"
      ]
    ],
    "reference": "ISO/IEC 27001 A.5.30",
    "recommendation": "Documentar recuperação ou contingência no contexto de continuidade de negócios.",
    "category": "Continuidade de negócios"
  },
  {
    "id": "BC-02",
    "title": "Critério: teste / exercício",
    "groups": [
      [
        "continuidade de negócios"
      ],
      [
        "teste",
        "exercício"
      ]
    ],
    "reference": "ISO/IEC 27001 A.5.30",
    "recommendation": "Documentar teste ou exercício no contexto de continuidade de negócios.",
    "category": "Continuidade de negócios"
  },
  {
    "id": "UA-01",
    "title": "Critério: recursos / ativos",
    "groups": [
      [
        "uso aceitável"
      ],
      [
        "recursos",
        "ativos"
      ]
    ],
    "reference": "ISO/IEC 27001 A.5.10",
    "recommendation": "Documentar recursos ou ativos no contexto de uso aceitável.",
    "category": "Uso aceitável"
  },
  {
    "id": "UA-02",
    "title": "Critério: proibido / restrições",
    "groups": [
      [
        "uso aceitável"
      ],
      [
        "proibido",
        "restrições"
      ]
    ],
    "reference": "ISO/IEC 27001 A.5.10",
    "recommendation": "Documentar proibido ou restrições no contexto de uso aceitável.",
    "category": "Uso aceitável"
  },
  {
    "id": "EP-01",
    "title": "Critério: proteção / antimalware",
    "groups": [
      [
        "endpoints"
      ],
      [
        "proteção",
        "antimalware"
      ]
    ],
    "reference": "ISO/IEC 27001 A.8.1",
    "recommendation": "Documentar proteção ou antimalware no contexto de segurança de endpoints.",
    "category": "Segurança de endpoints"
  },
  {
    "id": "EP-02",
    "title": "Critério: atualização / configuração",
    "groups": [
      [
        "endpoints"
      ],
      [
        "atualização",
        "configuração"
      ]
    ],
    "reference": "ISO/IEC 27001 A.8.1",
    "recommendation": "Documentar atualização ou configuração no contexto de segurança de endpoints.",
    "category": "Segurança de endpoints"
  },
  {
    "id": "NW-01",
    "title": "Critério: segmentação / firewall",
    "groups": [
      [
        "redes"
      ],
      [
        "segmentação",
        "firewall"
      ]
    ],
    "reference": "ISO/IEC 27001 A.8.20",
    "recommendation": "Documentar segmentação ou firewall no contexto de segurança de redes.",
    "category": "Segurança de redes"
  },
  {
    "id": "NW-02",
    "title": "Critério: monitoramento / controle",
    "groups": [
      [
        "redes"
      ],
      [
        "monitoramento",
        "controle"
      ]
    ],
    "reference": "ISO/IEC 27001 A.8.20",
    "recommendation": "Documentar monitoramento ou controle no contexto de segurança de redes.",
    "category": "Segurança de redes"
  },
  {
    "id": "CH-01",
    "title": "Critério: aprovação / autorização",
    "groups": [
      [
        "mudanças"
      ],
      [
        "aprovação",
        "autorização"
      ]
    ],
    "reference": "ISO/IEC 27001 A.8.32",
    "recommendation": "Documentar aprovação ou autorização no contexto de gestão de mudanças.",
    "category": "Gestão de mudanças"
  },
  {
    "id": "CH-02",
    "title": "Critério: teste / reversão",
    "groups": [
      [
        "mudanças"
      ],
      [
        "teste",
        "reversão"
      ]
    ],
    "reference": "ISO/IEC 27001 A.8.32",
    "recommendation": "Documentar teste ou reversão no contexto de gestão de mudanças.",
    "category": "Gestão de mudanças"
  },
  {
    "id": "SD-01",
    "title": "Critério: requisitos / segurança",
    "groups": [
      [
        "desenvolvimento seguro"
      ],
      [
        "requisitos",
        "segurança"
      ]
    ],
    "reference": "ISO/IEC 27001 A.8.25",
    "recommendation": "Documentar requisitos ou segurança no contexto de desenvolvimento seguro.",
    "category": "Desenvolvimento seguro"
  },
  {
    "id": "SD-02",
    "title": "Critério: teste / revisão",
    "groups": [
      [
        "desenvolvimento seguro"
      ],
      [
        "teste",
        "revisão"
      ]
    ],
    "reference": "ISO/IEC 27001 A.8.25",
    "recommendation": "Documentar teste ou revisão no contexto de desenvolvimento seguro.",
    "category": "Desenvolvimento seguro"
  },
  {
    "id": "AI-01",
    "title": "Critério: dados / informações",
    "groups": [
      [
        "inteligência artificial"
      ],
      [
        "dados",
        "informações"
      ]
    ],
    "reference": "ISO/IEC 27001 A.5.10 (referência indireta)",
    "recommendation": "Documentar dados ou informações no contexto de uso de inteligência artificial.",
    "category": "Uso de inteligência artificial"
  },
  {
    "id": "AI-02",
    "title": "Critério: autorização / restrições",
    "groups": [
      [
        "inteligência artificial"
      ],
      [
        "autorização",
        "restrições"
      ]
    ],
    "reference": "ISO/IEC 27001 A.5.10 (referência indireta)",
    "recommendation": "Documentar autorização ou restrições no contexto de uso de inteligência artificial.",
    "category": "Uso de inteligência artificial"
  }
].map(c=>Object.freeze({...c,groups:Object.freeze(c.groups.map(g=>Object.freeze(g)))})));
export const categories=Object.freeze(['Controle de acesso',...new Set(extendedCatalog.map(c=>c.category))]);
export function criteriaFor(category){if(category==='Controle de acesso')return catalog;if(!categories.includes(category))throw new TypeError('Categoria inválida');return extendedCatalog.filter(c=>c.category===category)}
