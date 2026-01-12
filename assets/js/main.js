/*
 * O arquivo principal da aplicação TaskFlow.
 * Contém a lógica de renderização, controle de estado e manipulação de eventos.
*/

// Importa os arrays e funções de manipulação de dados do arquivo data.js
import { projetos, adicionarProjeto, adicionarTarefa } from './data.js';

document.addEventListener('DOMContentLoaded', () => {
    console.log("Script main.js carregado e DOM pronto.");

    const appContainer = document.getElementById('app-container');
    const addProjectBtn = document.getElementById('add-project-btn');
    const addTaskBtn = document.getElementById('add-task-btn');
    
    // Elementos do formulário de adicionar projeto
    const addProjectForm = document.getElementById('add-project-form');
    const addProjectModal = new bootstrap.Modal(document.getElementById('addProjectModal'));

    // Elementos do formulário de adicionar tarefa
    const addTaskForm = document.getElementById('add-task-form');
    const addTaskModal = new bootstrap.Modal(document.getElementById('addTaskModal'));

    // Objeto que armazena o estado atual da aplicação
    let estadoApp = {
        view: 'projetos',
        idProjetoAtual: null
    };

    /**
     * @function renderizarListaProjetos
     * Renderiza a tela que exibe a lista de projetos.
     */
    function renderizarListaProjetos() {
        const htmlListaProjetos = projetos.map(projeto => `
            <div class="col-12 col-md-6 col-lg-4 mb-4">
                <div class="card bg-dark text-white h-100 project-card cursor-pointer" data-id="${projeto.id}">
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title fw-semibold">${projeto.nome}</h5>
                        <p class="card-text text-muted mb-2">Membros: ${projeto.membros.join(', ')}</p>
                        <p class="card-text mt-auto"><small class="text-muted">${projeto.tarefas.length} tarefas</small></p>
                    </div>
                </div>
            </div>
        `).join('');

        appContainer.innerHTML = `
            <div class="row justify-content-center">
                ${htmlListaProjetos || '<p class="text-center text-muted">Nenhum projeto encontrado. Adicione um para começar!</p>'}
            </div>
        `;
        // Mostra o botão de adicionar projeto e esconde o de adicionar tarefa
        addProjectBtn.classList.remove('d-none');
        addTaskBtn.classList.add('d-none');
    }

    /**
     * @function renderizarListaTarefas
     * Renderiza a tela que exibe a lista de tarefas para um projeto específico.
     * @param {Object} projeto - O objeto do projeto selecionado.
     */
    function renderizarListaTarefas(projeto) {
        const htmlListaTarefas = projeto.tarefas.map(tarefa => {
            let classeStatus;
            // Define a classe CSS baseada no status da tarefa para colorir a borda
            switch (tarefa.status) {
                case 'concluída':
                    classeStatus = 'task-status-completed';
                    break;
                case 'em andamento':
                    classeStatus = 'task-status-in-progress';
                    break;
                case 'pendente':
                    classeStatus = 'task-status-pending';
                    break;
                default:
                    classeStatus = '';
            }
            return `
                <li class="list-group-item bg-secondary text-white rounded-3 mb-2 ${classeStatus}">
                    <p class="mb-1 fw-bold">${tarefa.descricao}</p>
                    <span class="badge bg-secondary text-muted">Status: ${tarefa.status}</span>
                    <span class="badge bg-secondary text-muted">Atribuído a: ${tarefa.atribuidoA}</span>
                </li>
            `;
        }).join('');

        appContainer.innerHTML = `
            <div class="mb-4 text-center">
                <button id="botao-voltar" class="btn btn-outline-info rounded-pill fw-bold">&larr; Voltar aos Projetos</button>
            </div>
            <div class="card bg-dark text-white rounded-3 shadow-sm mx-auto" style="max-width: 600px;">
                <div class="card-body text-center">
                    <h2 class="card-title fw-bold mb-4">${projeto.nome}</h2>
                    <ul class="list-group list-group-flush text-start">
                        ${htmlListaTarefas || '<p class="text-center text-muted">Nenhuma tarefa encontrada para este projeto.</p>'}
                    </ul>
                </div>
            </div>
        `;
        // Esconde o botão de adicionar projeto e mostra o de adicionar tarefa
        addProjectBtn.classList.add('d-none');
        addTaskBtn.classList.remove('d-none');
    }

    /**
     * @function renderizar
     * A função principal que controla qual tela será exibida.
     */
    function renderizar() {
        if (estadoApp.view === 'projetos') {
            renderizarListaProjetos();
        } else if (estadoApp.view === 'tarefas') {
            const projeto = projetos.find(p => p.id === estadoApp.idProjetoAtual);
            if (projeto) {
                renderizarListaTarefas(projeto);
            } else {
                appContainer.innerHTML = `<p class="text-center text-danger">Projeto não encontrado.</p>`;
                // Volta para a tela de projetos se um projeto não for encontrado
                estadoApp.view = 'projetos';
                renderizar();
            }
        }
    }

    // Adiciona um listener de eventos para gerenciar a navegação
    appContainer.addEventListener('click', (event) => {
        const cartaoProjeto = event.target.closest('.project-card');
        if (cartaoProjeto) {
            const idProjeto = parseInt(cartaoProjeto.dataset.id, 10);
            estadoApp.view = 'tarefas';
            estadoApp.idProjetoAtual = idProjeto;
            renderizar();
            return;
        }

        if (event.target.id === 'botao-voltar') {
            estadoApp.view = 'projetos';
            estadoApp.idProjetoAtual = null;
            renderizar();
            return;
        }
    });

    // Event listener para o formulário de adicionar projeto
    addProjectForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const projectName = document.getElementById('projectName').value.trim();
        const projectMembers = document.getElementById('projectMembers').value.trim();
        
        if (projectName && projectMembers) {
            const membrosArray = projectMembers.split(',').map(m => m.trim());
            adicionarProjeto(projectName, membrosArray);
            addProjectForm.reset();
            addProjectModal.hide();
            renderizar(); // Renderiza novamente a lista de projetos
        }
    });

    // Event listener para o formulário de adicionar tarefa
    addTaskForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const taskDescription = document.getElementById('taskDescription').value.trim();
        const taskStatus = document.getElementById('taskStatus').value.trim();
        const taskAssignedTo = document.getElementById('taskAssignedTo').value.trim();

        if (taskDescription && taskStatus && taskAssignedTo && estadoApp.idProjetoAtual) {
            adicionarTarefa(estadoApp.idProjetoAtual, taskDescription, taskStatus, taskAssignedTo);
            addTaskForm.reset();
            addTaskModal.hide();
            renderizar(); // Renderiza novamente a lista de tarefas do projeto
        }
    });

    // Chamada inicial para renderizar a primeira tela
    renderizar();
});