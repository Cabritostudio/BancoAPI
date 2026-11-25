
import { useMemo, useState } from "react"
import type { Database, Cliente } from "../types/models"
import "./Clientes.css"

interface Props {
    db: Database
    setDepthPage: (page: number) => void
    setClienteSelecionado: (cliente: Cliente) => void
}

const CLIENTES_POR_PAGINA = 10

export default function Clientes({ db, setDepthPage, setClienteSelecionado }: Props) {
    //variavel da aba de pesquisa do cliente
    const [pesquisa, setPesquisa] = useState("")
    //em qual "pagina" estamos, 0->amostragem de clientes, 1->detalhamento do cliente, 2->cadastro de um novo cliente
    const [page, setPage] = useState(0)

    //aplicando os filtros no nome,nomesocial e cpf/cnpj
    const clientes = useMemo(() => {
        return Object.values(db.clientes).filter(cliente => {
            const nome = cliente.nome ?? ""
            const nomeSocial = cliente.nomeSocial ?? ""
            const documento = cliente.cpfCnpj ?? ""

            return nome.includes(pesquisa) ||nomeSocial.includes(pesquisa) ||documento.includes(pesquisa)
        })
    }, [db.clientes, pesquisa])

    const totalPages = Math.ceil(clientes.length / CLIENTES_POR_PAGINA)
    const inicio = page * CLIENTES_POR_PAGINA
    const clientesPagina = clientes.slice(inicio, inicio + CLIENTES_POR_PAGINA)

    //-------"metodos"
    const selecionarCliente = (cliente: Cliente) => {
        setClienteSelecionado(cliente)
        setDepthPage(1)
    }

    const alterarPesquisa = (valor: string) => {
        setPesquisa(valor)
        setPage(0)
    }

    const limparPesquisa = () => alterarPesquisa("")
    //-------
    
    return (
        <main className="clientes-container">
            <header className="clientes-header">
                <div>
                    <h1>Clientes</h1>
                    <p>Consulte e gerencie os clientes cadastrados no sistema.</p>
                </div>

                <div className="clientes-total">
                    <span>Total de clientes</span>
                    <strong>{clientes.length.toLocaleString("pt-BR")}</strong>
                </div>
            </header>

            <section className="clientes-card">
                <div className="clientes-toolbar">
                    <div className="clientes-search">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <circle cx="11" cy="11" r="7" />
                            <path d="m16 16 4 4" />
                        </svg>

                        <input
                            type="text"
                            placeholder="Pesquisar por nome ou CPF/CNPJ..."
                            value={pesquisa}
                            onChange={e => alterarPesquisa(e.target.value)}
                        />

                        {pesquisa && (
                            <button
                                className="search-clear"
                                onClick={limparPesquisa}
                                aria-label="Limpar pesquisa"
                            >
                                ×
                            </button>
                        )}
                    </div>

                    <span className="clientes-count">
                        {clientes.length} resultado(s)
                    </span>
                </div>

                <div className="clientes-table-wrapper">
                    <table className="clientes-table">
                        <thead>
                            <tr>
                                <th>CPF/CNPJ</th>
                                <th>Nome do cliente</th>
                                <th>Contas associadas</th>
                                <th></th>
                            </tr>
                        </thead>

                        <tbody>
                            {clientesPagina.map(cliente => {
                                const contas = db.clientes_contas[cliente.cpfCnpj]?.length ?? 0

                                return (
                                    <tr
                                        key={cliente.cpfCnpj}
                                        className="cliente-row"
                                        tabIndex={0}
                                        onClick={() => selecionarCliente(cliente)}
                                        onKeyDown={e => {
                                            if (e.key === "Enter" || e.key === " ") {
                                                e.preventDefault()
                                                selecionarCliente(cliente)
                                            }
                                        }}
                                    >
                                        <td className="cliente-documento">
                                            {cliente.cpfCnpj}
                                        </td>

                                        <td>
                                            <span className="cliente-nome">
                                                {cliente.nomeSocial || cliente.nome}
                                            </span>

                                            {cliente.nomeSocial && (
                                                <span className="cliente-nome-legal">
                                                    {cliente.nome}
                                                </span>
                                            )}
                                        </td>

                                        <td>
                                            <span className="cliente-contas">
                                                {contas}
                                            </span>
                                        </td>

                                        <td className="cliente-action">
                                            <span>›</span>
                                        </td>
                                    </tr>
                                )
                            })}

                            {clientes.length === 0 && (
                                <tr>
                                    <td colSpan={4}>
                                        <div className="clientes-empty">
                                            <span className="empty-icon">⌕</span>
                                            <strong>Nenhum cliente encontrado</strong>
                                            <p>Verifique a pesquisa ou tente outro termo.</p>

                                            {pesquisa && (
                                                <button onClick={limparPesquisa}>
                                                    Limpar pesquisa
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <footer className="clientes-pagination">
                    <span>
                        Exibindo{" "}
                        <strong>{clientes.length ? inicio + 1 : 0}-{Math.min(inicio + CLIENTES_POR_PAGINA, clientes.length)}</strong>
                        {" "}de <strong>{clientes.length}</strong> clientes
                    </span>

                    <div className="pagination-controls">
                        <button
                            onClick={() => setPage(page - 1)}
                            disabled={page === 0}
                        >
                            Anterior
                        </button>

                        <span className="pagination-page">
                            {totalPages ? page + 1 : 0}
                            <span> / {totalPages}</span>
                        </span>

                        <button
                            onClick={() => setPage(page + 1)}
                            disabled={page >= totalPages - 1}
                        >
                            Próxima
                        </button>
                    </div>
                </footer>
            </section>
        </main>
    )
}
