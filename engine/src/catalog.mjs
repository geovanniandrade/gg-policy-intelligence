// Critérios originais de triagem; não reproduzem textos normativos.
export const catalog=Object.freeze([
{id:'AC-01',title:'Aprovação de concessão',groups:[['concessão','conceder','solicitação de acesso'],['aprovação','aprovar','autorização'],['acesso','acessos','permissão','permissões','credenciais']],reference:'ISO/IEC 27001 A.5.18',recommendation:'Definir fluxo de solicitação e aprovação de acesso.'},
{id:'AC-02',title:'Revogação de acesso',groups:[['revogação','revogar','desativação'],['desligamento','término','encerramento'],['acesso','acessos','permissão','permissões','credenciais']],reference:'CIS Controls 6.2',recommendation:'Definir revogação após desligamento ou mudança de função.'},
{id:'AC-03',title:'Revisão de acessos',groups:[['revisão','revisar','recertificação'],['periódica','trimestral','semestral','anual'],['acesso','acessos','permissão','permissões','credenciais']],reference:'ISO/IEC 27001 A.5.18',recommendation:'Definir periodicidade e responsáveis pela revisão.'},
{id:'AC-04',title:'Segregação de funções',groups:[['segregação de funções','separação de funções'],['conflito','incompatibilidade','aprovação']],reference:'ISO/IEC 27001 A.5.3',recommendation:'Definir funções incompatíveis e tratamento de exceções.'},
{id:'AC-05',title:'Privilégio mínimo',groups:[['privilégio mínimo','menor privilégio'],['acesso','permissão','permissões']],reference:'ISO/IEC 27001 A.8.2',recommendation:'Definir restrições a acessos privilegiados.'}
].map(c=>Object.freeze({...c,groups:Object.freeze(c.groups.map(g=>Object.freeze(g)))})));
