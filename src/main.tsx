import React from "react"
import ReactDOM from "react-dom/client"
import App from "./App"
import { load_database } from "./database/database.ts"
import "./index.css"

async function main() {
    try{
        const database = await load_database()

        ReactDOM.createRoot(document.getElementById("root")!).render(
            <React.StrictMode>
                <App database={database} />
            </React.StrictMode>
        )
    } 
    catch (error) {
        console.error("Erro ao carregar database:", error)
    }
}

main()
