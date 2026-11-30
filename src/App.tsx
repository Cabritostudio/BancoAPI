import { useState } from "react"
import type { Database, Cliente } from "./types/models.ts"

import Clientes from "./pages/Clientes"
import ClientesDetail from "./pages/ClientesDetalhe"
import CriarCliente from "./pages/CriarCliente"

interface Props {
    database: Database
}

function App({ database }: Props) {
    const [db, setDb] = useState<Database | null>(database)
    const [depthPage, setDepthPage] = useState(0)
    const [clienteSelecionado, setClienteSelecionado] = useState<Cliente | null>(null)

    switch (depthPage){
        case 0:
            return <Clientes
                db={db!}
                setDepthPage={setDepthPage}
                setClienteSelecionado={setClienteSelecionado}
            />

        case 1:
            return <ClientesDetail
                db={db!}
                cliente={clienteSelecionado}
                setDepthPage={setDepthPage}
            />

        case 2:
            return <CriarCliente
                db={db!}
                setDb={setDb}
                setDepthPage={setDepthPage}
            />

        default:
            return <p>Página não encontrada</p>
    }
}

export default App