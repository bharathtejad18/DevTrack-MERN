import { useCallback, useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import {
  Activity,
  ArrowDownUp,
  ArrowUpRight,
  Check,
  CheckCheck,
  ChevronDown,
  Circle,
  ClipboardList,
  Clock3,
  Code2,
  LayoutDashboard,
  LoaderCircle,
  Plus,
  Search,
  SlidersHorizontal,
  Sparkles,
  Target,
  Trash2,
  X,
} from 'lucide-react'
import './App.css'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
})

const statuses = ['To Do', 'In Progress', 'Completed']
const priorities = ['Low', 'Medium', 'High']
const initialForm = { title: '', description: '', priority: 'Medium', status: 'To Do' }

function getTaskId(task) {
  return task._id || task.id
}

function getErrorMessage(error) {
  return error.response?.data?.message || error.message || 'Something went wrong. Please try again.'
}

function StatCard({ label, value, icon: Icon, tone, note }) {
  return (
    <article className="stat-card">
      <div className={`stat-icon ${tone}`}><Icon size={19} strokeWidth={2} /></div>
      <span className="stat-label">{label}</span>
      <div className="stat-value-row">
        <strong>{value}</strong>
        <span className="stat-note">{note}</span>
      </div>
    </article>
  )
}

function TaskEditor({ task, onClose, onSave, saving, error }) {
  const [form, setForm] = useState(task || initialForm)
  const [validation, setValidation] = useState('')

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
    setValidation('')
  }

  function submit(event) {
    event.preventDefault()
    if (!form.title.trim()) {
      setValidation('Add a title to continue.')
      return
    }
    onSave({
      title: form.title.trim(),
      description: (form.description || '').trim(),
      priority: form.priority || 'Medium',
      status: form.status || 'To Do',
    })
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget && !saving) onClose()
    }}>
      <section className="task-modal" role="dialog" aria-modal="true" aria-labelledby="editor-title">
        <div className="modal-heading">
          <div>
            <span className="eyebrow">{task ? 'KEEP IT MOVING' : 'MAKE IT HAPPEN'}</span>
            <h2 id="editor-title">{task ? 'Edit task' : 'Create a task'}</h2>
            <p>Capture the details and keep your work on track.</p>
          </div>
          <button className="icon-button" type="button" onClick={onClose} aria-label="Close dialog"><X size={19} /></button>
        </div>
        <form className="task-form" onSubmit={submit}>
          <label>
            Task title <span className="required">*</span>
            <input autoFocus name="title" value={form.title} onChange={updateField} maxLength={120} placeholder="e.g. Build authentication flow" />
          </label>
          <label>
            Description <span className="optional">Optional</span>
            <textarea name="description" value={form.description || ''} onChange={updateField} rows={4} maxLength={1000} placeholder="Add context, acceptance criteria, or next steps..." />
          </label>
          <div className={`form-row ${task ? '' : 'single'}`}>
            <label>
              Priority
              <span className="select-wrap"><select name="priority" value={form.priority || 'Medium'} onChange={updateField}>
                {priorities.map((priority) => <option key={priority}>{priority}</option>)}
              </select><ChevronDown size={16} /></span>
            </label>
            {task && (
              <label>
                Status
                <span className="select-wrap"><select name="status" value={form.status || 'To Do'} onChange={updateField}>
                  {statuses.map((status) => <option key={status}>{status}</option>)}
                </select><ChevronDown size={16} /></span>
              </label>
            )}
          </div>
          {(validation || error) && <p className="form-error" role="alert">{validation || error}</p>}
          <div className="form-actions">
            <button type="button" className="button button-quiet" onClick={onClose} disabled={saving}>Cancel</button>
            <button type="submit" className="button button-primary" disabled={saving}>
              {saving ? <LoaderCircle className="spin" size={17} /> : <Check size={17} />}
              {saving ? 'Saving...' : task ? 'Save changes' : 'Create task'}
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}

function TaskCard({ task, onEdit, onDelete, deleting }) {
  const priority = priorities.includes(task.priority) ? task.priority : 'Medium'
  const status = statuses.includes(task.status) ? task.status : 'To Do'

  return (
    <article className="task-card">
      <div className="task-card-top">
        <span className={`status-pill status-${status.toLowerCase().replaceAll(' ', '-')}`}>
          <span className="status-dot" />{status}
        </span>
        <div className="task-actions">
          <button className="icon-button" type="button" aria-label={`Edit ${task.title}`} onClick={() => onEdit(task)}><ArrowUpRight size={17} /></button>
          <button className="icon-button delete-button" type="button" aria-label={`Delete ${task.title}`} onClick={() => onDelete(task)} disabled={deleting}><Trash2 size={16} /></button>
        </div>
      </div>
      <h3>{task.title}</h3>
      <p className={`task-description ${task.description ? '' : 'description-empty'}`}>
        {task.description || 'No description added.'}
      </p>
      <div className="task-card-footer">
        <span className={`priority-label priority-${priority.toLowerCase()}`}><span />{priority} priority</span>
        <span className="task-date"><Clock3 size={14} />{task.createdAt ? new Date(task.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) : 'Just now'}</span>
      </div>
    </article>
  )
}

function App() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [actionError, setActionError] = useState('')
  const [editorError, setEditorError] = useState('')
  const [editorTask, setEditorTask] = useState(null)
  const [showEditor, setShowEditor] = useState(false)
  const [saving, setSaving] = useState(false)
  const [deletingId, setDeletingId] = useState(null)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All statuses')
  const [priorityFilter, setPriorityFilter] = useState('All priorities')

  const loadTasks = useCallback(async () => {
    setLoading(true)
    setLoadError('')
    try {
      const { data } = await api.get('/tasks')
      if (!Array.isArray(data)) throw new Error('The task service returned an unexpected response.')
      setTasks(data)
    } catch (error) {
      setLoadError(getErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadTasks()
  }, [loadTasks])

  const stats = useMemo(() => ({
    total: tasks.length,
    completed: tasks.filter((task) => task.status === 'Completed').length,
    inProgress: tasks.filter((task) => task.status === 'In Progress').length,
    pending: tasks.filter((task) => task.status === 'To Do').length,
  }), [tasks])

  const visibleTasks = useMemo(() => tasks.filter((task) => {
    const matchesSearch = task.title.toLowerCase().includes(search.trim().toLowerCase())
    const matchesStatus = statusFilter === 'All statuses' || task.status === statusFilter
    const matchesPriority = priorityFilter === 'All priorities' || task.priority === priorityFilter
    return matchesSearch && matchesStatus && matchesPriority
  }), [tasks, search, statusFilter, priorityFilter])

  function openCreate() {
    setEditorTask(null)
    setEditorError('')
    setActionError('')
    setShowEditor(true)
  }

  function openEdit(task) {
    setEditorTask(task)
    setEditorError('')
    setActionError('')
    setShowEditor(true)
  }

  async function saveTask(values) {
    setSaving(true)
    setEditorError('')
    try {
      if (editorTask) {
        const { data } = await api.put(`/tasks/${getTaskId(editorTask)}`, values)
        setTasks((current) => current.map((task) => getTaskId(task) === getTaskId(editorTask) ? data : task))
      } else {
        const { data } = await api.post('/tasks', values)
        setTasks((current) => [data, ...current])
      }
      setShowEditor(false)
      setEditorTask(null)
    } catch (error) {
      setEditorError(getErrorMessage(error))
    } finally {
      setSaving(false)
    }
  }

  async function deleteTask(task) {
    if (!window.confirm(`Delete "${task.title}"? This can't be undone.`)) return
    const id = getTaskId(task)
    setDeletingId(id)
    setActionError('')
    try {
      await api.delete(`/tasks/${id}`)
      setTasks((current) => current.filter((item) => getTaskId(item) !== id))
    } catch (error) {
      setActionError(getErrorMessage(error))
    } finally {
      setDeletingId(null)
    }
  }

  const hasFilters = search || statusFilter !== 'All statuses' || priorityFilter !== 'All priorities'

  function clearFilters() {
    setSearch('')
    setStatusFilter('All statuses')
    setPriorityFilter('All priorities')
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#" aria-label="DevTrack home">
          <span className="brand-mark"><Code2 size={20} strokeWidth={2.5} /></span>
          <span>dev<span className="brand-light">track</span><small>BUILD WITH CLARITY</small></span>
        </a>
        <div className="sidebar-label">WORKSPACE</div>
        <nav className="side-nav" aria-label="Main navigation">
          <a className="nav-item active" href="#overview" title="Overview"><LayoutDashboard size={18} />Overview</a>
          <a className="nav-item" href="#tasks" title="Tasks"><ClipboardList size={18} />Tasks<span className="nav-count">{tasks.length}</span></a>
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-tip">
            <span className="tip-icon"><Sparkles size={16} /></span>
            <strong>Make progress visible.</strong>
            <p>Small steps add up to great work.</p>
          </div>
          <div className="profile">
            <div className="avatar">D</div>
            <div className="profile-copy"><strong>Developer</strong><span>Personal workspace</span></div>
            <ArrowDownUp size={15} className="profile-switch" />
          </div>
        </div>
      </aside>

      <main className="main-panel">
        <header className="topbar">
          <div className="breadcrumb"><span>Workspace</span><span className="breadcrumb-slash">/</span><strong>Overview</strong></div>
          <div className="topbar-right"><span className="live-indicator"><span />All changes saved</span><div className="topbar-avatar">D</div></div>
        </header>

        <div className="dashboard-content">
          <section className="welcome-row" id="overview">
            <div>
              <span className="eyebrow"><span className="eyebrow-line" />YOUR DEVELOPER WORKSPACE</span>
              <h1>Good work starts<br className="mobile-break" /> with <span>focus.</span></h1>
              <p className="welcome-copy">A clear view of your tasks. One step at a time.</p>
            </div>
            <button className="button button-primary create-button" type="button" onClick={openCreate}><Plus size={18} strokeWidth={2.4} />New task</button>
          </section>

          <section className="stats-grid" aria-label="Task summary">
            <StatCard label="Total tasks" value={stats.total} icon={Target} tone="violet" note="in workspace" />
            <StatCard label="Completed" value={stats.completed} icon={CheckCheck} tone="green" note={stats.total ? `${Math.round(stats.completed / stats.total * 100)}% of total` : 'keep going'} />
            <StatCard label="In progress" value={stats.inProgress} icon={Activity} tone="blue" note="active now" />
            <StatCard label="To do" value={stats.pending} icon={Circle} tone="amber" note="up next" />
          </section>

          <section className="tasks-section" id="tasks">
            <div className="section-heading">
              <div><span className="eyebrow">THE DETAILS</span><h2>Your tasks <span className="task-total">{stats.total}</span></h2></div>
              <button className="button button-outline desktop-create" type="button" onClick={openCreate}><Plus size={17} />Add task</button>
            </div>
            <div className="toolbar">
              <label className="search-box">
                <Search size={17} />
                <input type="search" aria-label="Search tasks by title" placeholder="Search tasks..." value={search} onChange={(event) => setSearch(event.target.value)} />
                {search && <button type="button" className="search-clear" onClick={() => setSearch('')} aria-label="Clear search"><X size={15} /></button>}
              </label>
              <div className="filters">
                <span className="filter-symbol"><SlidersHorizontal size={15} />Filter</span>
                <label className="filter-select"><span className="sr-only">Filter by status</span><select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}><option>All statuses</option>{statuses.map((status) => <option key={status}>{status}</option>)}</select><ChevronDown size={14} /></label>
                <label className="filter-select"><span className="sr-only">Filter by priority</span><select value={priorityFilter} onChange={(event) => setPriorityFilter(event.target.value)}><option>All priorities</option>{priorities.map((priority) => <option key={priority}>{priority}</option>)}</select><ChevronDown size={14} /></label>
              </div>
            </div>

            {loadError && <div className="notice error-notice" role="alert"><span>{loadError}</span><button className="button button-quiet" type="button" onClick={loadTasks}>Try again</button></div>}
            {actionError && <div className="notice error-notice" role="alert"><span>{actionError}</span><button type="button" aria-label="Dismiss error" onClick={() => setActionError('')}><X size={16} /></button></div>}

            {loading ? (
              <div className="loading-state"><LoaderCircle className="spin" size={26} /><span>Loading your tasks...</span></div>
            ) : !loadError && visibleTasks.length ? (
              <>
                <p className="results-caption">{hasFilters ? `Showing ${visibleTasks.length} of ${tasks.length} tasks` : 'Recently updated'}</p>
                <div className="task-grid">
                  {visibleTasks.map((task) => <TaskCard key={getTaskId(task)} task={task} onEdit={openEdit} onDelete={deleteTask} deleting={deletingId === getTaskId(task)} />)}
                </div>
              </>
            ) : !loadError ? (
              <div className="empty-state">
                <div className="empty-icon">{tasks.length ? <Search size={22} /> : <ClipboardList size={23} />}</div>
                <h3>{tasks.length ? 'No tasks match those filters' : 'Your next big thing starts here'}</h3>
                <p>{tasks.length ? 'Try another search or clear the filters to see all your work.' : 'Create a task to turn your ideas into progress.'}</p>
                {tasks.length ? <button className="button button-outline" type="button" onClick={clearFilters}>Clear filters</button> : <button className="button button-primary" type="button" onClick={openCreate}><Plus size={17} />Create your first task</button>}
              </div>
            ) : null}
          </section>
          <footer className="page-footer"><span><span className="footer-dot" />Your work, in good company.</span><span>DEVTRACK <span className="footer-separator">·</span> TASK MANAGEMENT</span></footer>
        </div>
      </main>

      {showEditor && <TaskEditor task={editorTask} onClose={() => { setShowEditor(false); setEditorTask(null) }} onSave={saveTask} saving={saving} error={editorError} />}
    </div>
  )
}

export default App
