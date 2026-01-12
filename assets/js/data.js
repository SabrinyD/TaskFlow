/*
 * Este arquivo simula o conteúdo de um arquivo JSON.
 * Contém a fonte de dados e as funções para manipulação dos dados.
*/

export const projetos = [
    {
        "id": 1,
        "nome": "Projeto de Análise de Dados",
        "membros": ["Carlos", "Ana"],
        "tarefas": [
            { "id": 101, "descricao": "Coletar dados", "status": "concluída", "atribuidoA": "Ana" },
            { "id": 102, "descricao": "Limpar dados", "status": "em andamento", "atribuidoA": "Carlos" },
            { "id": 103, "descricao": "Gerar relatórios", "status": "pendente", "atribuidoA": "Ana" }
        ]
    },
    {
        "id": 2,
        "nome": "Campanha de Marketing Digital",
        "membros": ["Maria", "João", "Pedro"],
        "tarefas": [
            { "id": 201, "descricao": "Criar copy para anúncios", "status": "em andamento", "atribuidoA": "Maria" },
            { "id": 202, "descricao": "Desenvolver landing page", "status": "pendente", "atribuidoA": "João" },
            { "id": 203, "descricao": "Configurar monitoramento", "status": "pendente", "atribuidoA": "Pedro" }
        ]
    },
    {
        "id": 3,
        "nome": "Lançamento da Versão 2.0",
        "membros": ["Lucas", "Laura"],
        "tarefas": [
            { "id": 301, "descricao": "Refatorar código do checkout", "status": "concluída", "atribuidoA": "Lucas" },
            { "id": 302, "descricao": "Testes de usabilidade", "status": "em andamento", "atribuidoA": "Laura" }
        ]
    }
];

/**
 * Adiciona um novo projeto à lista de projetos.
 * @param {string} nome O nome do novo projeto.
 * @param {string[]} membros Um array com os nomes dos membros.
 * @returns {Object} O novo objeto de projeto criado.
 */
export function adicionarProjeto(nome, membros) {
    const novoProjeto = {
        id: projetos.length > 0 ? Math.max(...projetos.map(p => p.id)) + 1 : 1,
        nome: nome,
        membros: membros,
        tarefas: []
    };
    projetos.push(novoProjeto);
    console.log("Novo projeto adicionado:", novoProjeto);
    return novoProjeto;
}

/**
 * Adiciona uma nova tarefa a um projeto existente.
 * @param {number} idProjeto O ID do projeto onde a tarefa será adicionada.
 * @param {string} descricao A descrição da tarefa.
 * @param {string} status O status da tarefa.
 * @param {string} atribuidoA O nome do membro a quem a tarefa está atribuída.
 * @returns {Object|null} O novo objeto de tarefa ou null se o projeto não for encontrado.
 */
export function adicionarTarefa(idProjeto, descricao, status, atribuidoA) {
    const projeto = projetos.find(p => p.id === idProjeto);
    if (!projeto) {
        console.error("Projeto não encontrado.");
        return null;
    }
    const novaTarefa = {
        id: projeto.tarefas.length > 0 ? Math.max(...projeto.tarefas.map(t => t.id)) + 1 : 1,
        descricao: descricao,
        status: status,
        atribuidoA: atribuidoA
    };
    projeto.tarefas.push(novaTarefa);
    console.log("Nova tarefa adicionada:", novaTarefa);
    return novaTarefa;
}
