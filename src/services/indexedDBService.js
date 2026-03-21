import { openDB } from 'idb'

const DB_NAME = 'arthmedhaDB'
const DB_VERSION = 1

export const initDB = async () => {
  return openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      // Expenses store
      if (!db.objectStoreNames.contains('expenses')) {
        db.createObjectStore('expenses', { keyPath: 'id', autoIncrement: true })
      }
      
      // Insights store
      if (!db.objectStoreNames.contains('insights')) {
        db.createObjectStore('insights', { keyPath: 'id', autoIncrement: true })
      }
      
      // Reports store  
      if (!db.objectStoreNames.contains('reports')) {
        db.createObjectStore('reports', { keyPath: 'id', autoIncrement: true })
      }
    },
  })
}

export const addItem = async (storeName, data) => {
  const db = await initDB()
  return db.add(storeName, data)
}

export const getAllItems = async (storeName) => {
  const db = await initDB()
  return db.getAll(storeName)
}

export const clearStore = async (storeName) => {
  const db = await initDB()
  return db.clear(storeName)
}

export const deleteItem = async (storeName, id) => {
  const db = await initDB()
  return db.delete(storeName, id)
}
