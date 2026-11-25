import { useEffect, useState } from "react"
import { load_database } from "./database/database.ts"
import type { Database,Cliente } from "./types/models.ts"
import Clientes from "./pages/Clientes"
import ClientesDetail from "./pages/ClientesDetalhe.tsx"

function App() {
    const [db, setDb] = useState<Database | null>(null)
    const [depthPage, setDepthPage] = useState(0)
    const [clienteSelecionado, setClienteSelecionado] = useState<Cliente | null>(null)

    useEffect(() => {
        load_database().then(setDb)
    }, [])

    if (!db) return <p>Carregando dados...</p>

    switch (depthPage) {
        case 0:
            return <Clientes
                db={db}
                setDepthPage={setDepthPage}
                setClienteSelecionado={setClienteSelecionado}
            />

        case 1:
            return <ClientesDetail
                db={db}
                cliente={clienteSelecionado}
                setDepthPage={setDepthPage}
            />

        default:
            return <p>Página não encontrada</p>
    }
}

export default App