// Kanban Desktop Uygulaması - Electron + Vanilla JavaScript
class KanbanDesktopApp {
    constructor() {
        this.tasks = this.loadTasks();
        this.draggedElement = null;
        this.init();
    }

    // LocalStorage'dan görevleri yükle
    loadTasks() {
        const savedTasks = localStorage.getItem('kanban-desktop-tasks');
        return savedTasks ? JSON.parse(savedTasks) : this.getDefaultTasks();
    }

    // Varsayılan görevler
    getDefaultTasks() {
        return [
            { id: 'task-1', title: 'Proje planını hazırla', status: 'todo', createdAt: Date.now() },
            { id: 'task-2', title: 'Tasarım mockuplarını oluştur', status: 'in-progress', createdAt: Date.now() },
            { id: 'task-3', title: 'Veritabanı şemasını tasarla', status: 'done', createdAt: Date.now() },
            { id: 'task-4', title: 'API endpoint\'lerini geliştir', status: 'todo', createdAt: Date.now() }
        ];
    }

    // Görevleri localStorage'a kaydet
    saveTasks() {
        localStorage.setItem('kanban-desktop-tasks', JSON.stringify(this.tasks));
    }

    // Uygulamayı başlat
    init() {
        this.renderTasks();
        this.setupEventListeners();
        this.updateTaskCounts();
        this.updateStats();
        this.setupKeyboardShortcuts();
    }

    // Event listener'ları kur
    setupEventListeners() {
        // Görev ekleme butonları
        document.querySelectorAll('.add-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.addTask(e));
        });

        // Enter tuşu ile görev ekleme
        document.querySelectorAll('.task-input').forEach(input => {
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.addTask(e);
                }
            });
        });

        // Header action butonları
        document.getElementById('export-btn').addEventListener('click', () => this.exportData());
        document.getElementById('import-btn').addEventListener('click', () => this.importData());
        document.getElementById('clear-btn').addEventListener('click', () => this.showClearConfirm());

        // Modal butonları
        document.getElementById('confirm-yes').addEventListener('click', () => this.clearAllData());
        document.getElementById('confirm-no').addEventListener('click', () => this.hideModal());

        // Modal dışına tıklama
        document.getElementById('confirm-modal').addEventListener('click', (e) => {
            if (e.target.id === 'confirm-modal') {
                this.hideModal();
            }
        });

        // Drag and drop event'leri
        this.setupDragAndDrop();
    }

    // Klavye kısayolları
    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Ctrl+N ile yeni görev
            if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
                e.preventDefault();
                this.focusFirstInput();
            }
            
            // Escape ile modal kapat
            if (e.key === 'Escape') {
                this.hideModal();
            }
        });
    }

    // İlk input'a odaklan
    focusFirstInput() {
        const firstInput = document.querySelector('.task-input');
        if (firstInput) {
            firstInput.focus();
        }
    }

    // Drag and drop işlevselliği
    setupDragAndDrop() {
        // Görev kartlarını sürüklenebilir yap
        document.addEventListener('dragstart', (e) => {
            if (e.target.classList.contains('task-card')) {
                this.draggedElement = e.target;
                e.target.classList.add('dragging');
                e.dataTransfer.effectAllowed = 'move';
                e.dataTransfer.setData('text/html', e.target.outerHTML);
            }
        });

        document.addEventListener('dragend', (e) => {
            if (e.target.classList.contains('task-card')) {
                e.target.classList.remove('dragging');
                this.draggedElement = null;
            }
        });

        // Drop zone'ları
        document.querySelectorAll('.task-list').forEach(dropZone => {
            dropZone.addEventListener('dragover', (e) => {
                e.preventDefault();
                e.dataTransfer.dropEffect = 'move';
                dropZone.classList.add('drag-over');
            });

            dropZone.addEventListener('dragleave', (e) => {
                dropZone.classList.remove('drag-over');
            });

            dropZone.addEventListener('drop', (e) => {
                e.preventDefault();
                dropZone.classList.remove('drag-over');
                
                if (this.draggedElement) {
                    const taskId = this.draggedElement.dataset.taskId;
                    const newStatus = dropZone.dataset.status;
                    
                    this.moveTask(taskId, newStatus);
                }
            });
        });
    }

    // Görev ekleme
    addTask(event) {
        const button = event.target;
        const column = button.dataset.column;
        const columnElement = button.closest('.column');
        const input = columnElement.querySelector('.task-input');
        const title = input.value.trim();

        // Boş görev kontrolü
        if (!title) {
            this.showError('Lütfen görev başlığı girin!', columnElement);
            return;
        }

        // Yeni görev oluştur
        const newTask = {
            id: `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            title: title,
            status: column,
            createdAt: Date.now()
        };

        this.tasks.push(newTask);
        this.saveTasks();
        this.renderTasks();
        this.updateTaskCounts();
        this.updateStats();

        // Input'u temizle
        input.value = '';
        input.focus();

        // Hata mesajını gizle
        this.hideError(columnElement);
    }

    // Görev taşıma
    moveTask(taskId, newStatus) {
        const taskIndex = this.tasks.findIndex(task => task.id === taskId);
        if (taskIndex !== -1) {
            this.tasks[taskIndex].status = newStatus;
            this.saveTasks();
            this.renderTasks();
            this.updateTaskCounts();
            this.updateStats();
        }
    }

    // Görev silme
    deleteTask(taskId) {
        this.tasks = this.tasks.filter(task => task.id !== taskId);
        this.saveTasks();
        this.renderTasks();
        this.updateTaskCounts();
        this.updateStats();
    }

    // Görevleri render et
    renderTasks() {
        document.querySelectorAll('.task-list').forEach(taskList => {
            const status = taskList.dataset.status;
            const tasksInColumn = this.tasks.filter(task => task.status === status);
            
            taskList.innerHTML = '';
            
            tasksInColumn.forEach(task => {
                const taskElement = this.createTaskElement(task);
                taskList.appendChild(taskElement);
            });
        });
    }

    // Görev elementi oluştur
    createTaskElement(task) {
        const taskElement = document.createElement('div');
        taskElement.className = 'task-card';
        taskElement.draggable = true;
        taskElement.dataset.taskId = task.id;
        
        const createdDate = new Date(task.createdAt).toLocaleDateString('tr-TR');
        
        taskElement.innerHTML = `
            <div class="task-title">${this.escapeHtml(task.title)}</div>
            <div class="task-id">#${task.id.split('-')[1]} • ${createdDate}</div>
            <button class="delete-btn" onclick="kanbanApp.deleteTask('${task.id}')" title="Görevi sil">
                🗑️
            </button>
        `;

        return taskElement;
    }

    // HTML escape
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // Görev sayılarını güncelle
    updateTaskCounts() {
        document.querySelectorAll('.column').forEach(column => {
            const status = column.dataset.status;
            const count = this.tasks.filter(task => task.status === status).length;
            const countElement = column.querySelector('.task-count');
            countElement.textContent = count;
        });
    }

    // İstatistikleri güncelle
    updateStats() {
        const totalTasks = this.tasks.length;
        const completedTasks = this.tasks.filter(task => task.status === 'done').length;
        const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

        document.getElementById('total-tasks').textContent = totalTasks;
        document.getElementById('completed-tasks').textContent = completedTasks;
        document.getElementById('completion-rate').textContent = `${completionRate}%`;
    }

    // Veri dışa aktarma
    exportData() {
        const data = {
            tasks: this.tasks,
            exportDate: new Date().toISOString(),
            version: '1.0.0'
        };

        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `kanban-backup-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        this.showNotification('Veriler başarıyla dışa aktarıldı!');
    }

    // Veri içe aktarma
    importData() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        
        input.onchange = (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    try {
                        const data = JSON.parse(e.target.result);
                        if (data.tasks && Array.isArray(data.tasks)) {
                            this.tasks = data.tasks;
                            this.saveTasks();
                            this.renderTasks();
                            this.updateTaskCounts();
                            this.updateStats();
                            this.showNotification('Veriler başarıyla içe aktarıldı!');
                        } else {
                            this.showNotification('Geçersiz dosya formatı!', 'error');
                        }
                    } catch (error) {
                        this.showNotification('Dosya okuma hatası!', 'error');
                    }
                };
                reader.readAsText(file);
            }
        };
        
        input.click();
    }

    // Tüm verileri temizle
    clearAllData() {
        this.tasks = [];
        this.saveTasks();
        this.renderTasks();
        this.updateTaskCounts();
        this.updateStats();
        this.hideModal();
        this.showNotification('Tüm veriler temizlendi!');
    }

    // Modal göster
    showModal(message) {
        document.getElementById('confirm-message').textContent = message;
        document.getElementById('confirm-modal').classList.add('show');
    }

    // Modal gizle
    hideModal() {
        document.getElementById('confirm-modal').classList.remove('show');
    }

    // Temizleme onayı göster
    showClearConfirm() {
        this.showModal('Tüm görevleri silmek istediğinizden emin misiniz? Bu işlem geri alınamaz.');
    }

    // Bildirim göster
    showNotification(message, type = 'success') {
        // Basit bildirim sistemi
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'error' ? '#e53e3e' : '#38a169'};
            color: white;
            padding: 12px 20px;
            border-radius: 8px;
            z-index: 10000;
            animation: slideIn 0.3s ease-out;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }

    // Hata mesajı göster
    showError(message, columnElement) {
        let errorElement = columnElement.querySelector('.error-message');
        
        if (!errorElement) {
            errorElement = document.createElement('div');
            errorElement.className = 'error-message';
            columnElement.insertBefore(errorElement, columnElement.querySelector('.add-task'));
        }
        
        errorElement.textContent = message;
        errorElement.classList.add('show');
        
        // 3 saniye sonra otomatik gizle
        setTimeout(() => {
            this.hideError(columnElement);
        }, 3000);
    }

    // Hata mesajını gizle
    hideError(columnElement) {
        const errorElement = columnElement.querySelector('.error-message');
        if (errorElement) {
            errorElement.classList.remove('show');
        }
    }
}

// Uygulamayı başlat
const kanbanApp = new KanbanDesktopApp();

// Global erişim için
window.kanbanApp = kanbanApp;

// Electron IPC dinleyicileri (eğer Electron ortamındaysa)
if (typeof require !== 'undefined') {
    const { ipcRenderer } = require('electron');
    
    ipcRenderer.on('new-task', () => {
        kanbanApp.focusFirstInput();
    });
} 