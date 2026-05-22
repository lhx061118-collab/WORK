import { useState, useEffect } from 'react'

const STORAGE_KEY = 'freelance_tasks_v1'

export const CATEGORIES = [
    { id: 'illustration', name: '插畫', color: '#B8C0FF' },
    { id: 'design', name: '設計', color: '#FFD6FF' },
    { id: 'writing', name: '寫作', color: '#E7C6FF' },
    { id: 'coding', name: '程式', color: '#D6DBFF' },
    { id: 'other', name: '其他', color: '#F1F4FF' },
]

const INITIAL_TASKS = [
    { id: '1', title: '角色設計委託 - 莉莉', category: 'illustration', deadline: '2026-06-01', description: '全身立繪，含背景。', price: '5000', completed: false, createdAt: new Date().toISOString() },
    { id: '2', title: '網站 UI 設計', category: 'design', deadline: '2026-05-30', description: '首頁與產品頁。', price: '8000', completed: true, createdAt: new Date().toISOString() },
    { id: '3', title: '部落格文章撰寫', category: 'writing', deadline: '2026-06-05', description: '關於 AI 繪圖的技術文章。', price: '2000', completed: false, createdAt: new Date().toISOString() },
]

export const useTasks = () => {
    const [tasks, setTasks] = useState(() => {
        const saved = localStorage.getItem(STORAGE_KEY)
        return saved ? JSON.parse(saved) : INITIAL_TASKS
    })

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
    }, [tasks])

    const addTask = (task) => {
        const newTask = {
            ...task,
            id: Date.now().toString(),
            createdAt: new Date().toISOString(),
            completed: false,
        }
        setTasks(prev => [...prev, newTask])
    }

    const updateTask = (id, updatedTask) => {
        setTasks(prev => prev.map(t => t.id === id ? { ...t, ...updatedTask } : t))
    }

    const deleteTask = (id) => {
        setTasks(prev => prev.filter(t => t.id !== id))
    }

    const toggleTaskCompletion = (id) => {
        setTasks(prev => prev.map(t =>
            t.id === id ? { ...t, completed: !t.completed } : t
        ))
    }

    return {
        tasks,
        addTask,
        updateTask,
        deleteTask,
        toggleTaskCompletion,
    }
}
