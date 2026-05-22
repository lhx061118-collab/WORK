import React, { useState } from 'react'
import { Plus, Search, Calendar as CalendarIcon, Layout, Settings, Filter } from 'lucide-react'
import { useTasks } from './hooks/useTasks'
import TaskModal from './components/TaskModal'
import TaskCard from './components/TaskCard'
import CalendarView from './components/CalendarView'

function App() {
  const { tasks, addTask, updateTask, deleteTask, toggleTaskCompletion } = useTasks()
  const [activeTab, setActiveTab] = useState('board')
  const [searchQuery, setSearchQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [taskToEdit, setTaskToEdit] = useState(null)

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = filter === 'all' ? true :
      filter === 'active' ? !task.completed :
        task.completed
    return matchesSearch && matchesFilter
  })

  const handleOpenAddModal = () => {
    setTaskToEdit(null)
    setIsModalOpen(true)
  }

  const handleOpenEditModal = (task) => {
    setTaskToEdit(task)
    setIsModalOpen(true)
  }

  const handleSaveTask = (data) => {
    if (taskToEdit) {
      updateTask(taskToEdit.id, data)
    } else {
      addTask(data)
    }
  }

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar glass">
        <div className="logo">
          <h2>接稿助手</h2>
        </div>
        <nav>
          <button
            className={`nav-item clickable ${activeTab === 'board' ? 'active' : ''}`}
            onClick={() => setActiveTab('board')}
          >
            <Layout size={20} />
            <span>所有案件</span>
          </button>
          <button
            className={`nav-item clickable ${activeTab === 'calendar' ? 'active' : ''}`}
            onClick={() => setActiveTab('calendar')}
          >
            <CalendarIcon size={20} />
            <span>行事曆</span>
          </button>
        </nav>
        <div className="sidebar-footer">
          <button className="nav-item clickable">
            <Settings size={20} />
            <span>設定</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="top-bar">
          <div className="search-container glass">
            <Search size={18} className="search-icon" />
            <input
              type="text"
              placeholder="搜尋案件標題或內容..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button className="add-btn clickable" onClick={handleOpenAddModal}>
            <Plus size={20} />
            <span>新增案件</span>
          </button>
        </header>

        <section className="dashboard-content">
          {activeTab === 'board' ? (
            <div className="board-view">
              <div className="view-header">
                <h1>我的稿件</h1>
                <div className="filters">
                  <button
                    className={`filter-chip clickable ${filter === 'all' ? 'active' : ''}`}
                    onClick={() => setFilter('all')}
                  >
                    全部
                  </button>
                  <button
                    className={`filter-chip clickable ${filter === 'active' ? 'active' : ''}`}
                    onClick={() => setFilter('active')}
                  >
                    進行中
                  </button>
                  <button
                    className={`filter-chip clickable ${filter === 'completed' ? 'active' : ''}`}
                    onClick={() => setFilter('completed')}
                  >
                    已完成
                  </button>
                </div>
              </div>

              {filteredTasks.length > 0 ? (
                <div className="task-grid">
                  {filteredTasks.map(task => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      onToggle={toggleTaskCompletion}
                      onDelete={deleteTask}
                      onEdit={handleOpenEditModal}
                    />
                  ))}
                </div>
              ) : (
                <div className="empty-state glass">
                  <p>目前沒有符合條件的案件，點擊「新增案件」開始管理吧！</p>
                </div>
              )}
            </div>
          ) : (
            <div className="calendar-view">
              <div className="view-header">
                <h1>行事曆視圖</h1>
              </div>
              <CalendarView tasks={tasks} />
            </div>
          )}
        </section>
      </main>

      <TaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveTask}
        taskToEdit={taskToEdit}
      />

      <style jsx>{`
        .app-container {
          display: flex;
          height: 100vh;
          width: 100vw;
        }

        .sidebar {
          width: 260px;
          height: 100vh;
          padding: 2rem 1.5rem;
          display: flex;
          flex-direction: column;
          border-right: 1px solid var(--glass-border);
          box-shadow: none;
          z-index: 10;
        }

        .logo h2 {
          color: var(--primary);
          font-weight: 800;
          margin-bottom: 3rem;
          letter-spacing: -0.5px;
        }

        nav {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem 1.25rem;
          border-radius: var(--border-radius-md);
          color: var(--text-muted);
          font-weight: 500;
          transition: var(--transition);
        }

        .nav-item:hover {
          background: rgba(184, 192, 255, 0.1);
          color: var(--primary);
        }

        .nav-item.active {
          background: var(--primary);
          color: white;
          box-shadow: 0 4px 12px rgba(184, 192, 255, 0.3);
        }

        .main-content {
          flex: 1;
          padding: 2rem 3rem;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .top-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 2rem;
        }

        .search-container {
          flex: 1;
          max-width: 500px;
          display: flex;
          align-items: center;
          padding: 0.75rem 1.25rem;
          border-radius: var(--border-radius-lg);
          gap: 0.75rem;
        }

        .search-container input {
          background: transparent;
          width: 100%;
          font-size: 0.95rem;
          color: var(--text-main);
        }

        .add-btn {
          background: var(--primary);
          color: white;
          padding: 0.75rem 1.5rem;
          border-radius: var(--border-radius-lg);
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 600;
          box-shadow: 0 4px 12px rgba(184, 192, 255, 0.3);
        }

        .view-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
        }

        .view-header h1 {
          font-size: 1.75rem;
          color: var(--text-main);
        }

        .filters {
          display: flex;
          gap: 0.75rem;
        }

        .filter-chip {
          padding: 0.5rem 1.25rem;
          border-radius: 100px;
          background: var(--glass);
          color: var(--text-muted);
          font-size: 0.9rem;
          font-weight: 500;
          border: 1px solid var(--glass-border);
        }

        .filter-chip.active {
          background: var(--primary-light);
          color: var(--primary);
          border-color: var(--primary);
        }

        .calendar-placeholder {
          height: 500px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: var(--border-radius-lg);
          color: var(--text-muted);
        }

        .task-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 1.5rem;
        }

        .empty-state {
          text-align: center;
          padding: 5rem 0;
          color: var(--text-muted);
          border-radius: var(--border-radius-lg);
          border: 2px dashed var(--glass-border);
        }
      `}</style>
    </div>
  )
}

export default App
