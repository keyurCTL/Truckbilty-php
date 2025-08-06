export const APP_API_BASE_URL = import.meta.env.VITE_API_BASE_URL
export const APP_MODE = import.meta.env.MODE !== 'production' // this checks if the app is running in development or production mode and returns true or false

export const APP_BROWSER_STORAGE_KEY = 'truckbilty-user' //this is common key name used to store app related data in browser storages ex. local, session, or cookies.
export const APP_ENC_DEC_KEY = import.meta.env.VITE_ENC_DEC_SECRET_KEY