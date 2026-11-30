
import type { Database, Cliente } from "../types/models"
import "./ClientesDetalhe.css"

interface Props {
    db: Database
    cliente: Cliente | null
    setDepthPage: (page: number) => void
}

function formatarMoeda(valor: number) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    })
}

function formatarData(data: Date) {
    return new Date(data).toLocaleDateString("pt-BR")
}

export default function ClientesDetail({ db, cliente, setDepthPage }: Props) {
    if (!cliente) {
        return <p>Nenhum cliente selecionado.</p>
    }

    const contas = db.clientes_contas[cliente.cpfCnpj] ?? []
    const agencia = db.agencias[cliente.codigoAgencia]

    return (
        <div className="cliente-detail-container">
            <header className="cliente-detail-header">
                <button
                    className="cliente-detail-voltar"
                    onClick={() => setDepthPage(0)}
                >
                    ← Voltar
                </button>

                <div className="cliente-detail-titulo">
                    <div className="cliente-detail-avatar">
                        {(cliente.nomeSocial || cliente.nome).charAt(0).toUpperCase()}
                    </div>

                    <div>
                        <h1>{cliente.nomeSocial || cliente.nome}</h1>
                        <p>{cliente.id}</p>
                    </div>
                </div>
            </header>

            <section className="cliente-detail-card">
                <div className="cliente-detail-card-header">
                    <h2>Informações pessoais</h2>
                    <span>Dados cadastrais</span>
                </div>

                <div className="cliente-detail-grid">
                    <div className="cliente-detail-item">
                        <label>ID do cliente</label>
                        <p>{cliente.id}</p>
                    </div>

                    <div className="cliente-detail-item">
                        <label>Nome completo</label>
                        <p>{cliente.nome}</p>
                    </div>

                    <div className="cliente-detail-item">
                        <label>Nome social</label>
                        <p>{cliente.nomeSocial || "Não informado"}</p>
                    </div>

                    <div className="cliente-detail-item">
                        <label>CPF/CNPJ</label>
                        <p>{cliente.cpfCnpj}</p>
                    </div>

                    <div className="cliente-detail-item">
                        <label>RG</label>
                        <p>{cliente.rg || "Não informado"}</p>
                    </div>

                    <div className="cliente-detail-item">
                        <label>Data de nascimento</label>
                        <p>{formatarData(cliente.dataNascimento)}</p>
                    </div>

                    <div className="cliente-detail-item">
                        <label>Estado civil</label>
                        <p>{cliente.estadoCivil}</p>
                    </div>

                    <div className="cliente-detail-item">
                        <label>E-mail</label>
                        <p>{cliente.email}</p>
                    </div>

                    <div className="cliente-detail-item">
                        <label>Endereço</label>
                        <p>{cliente.endereco}</p>
                    </div>
                </div>
            </section>

            <section className="cliente-detail-card">
                <div className="cliente-detail-card-header">
                    <h2>Informações financeiras</h2>
                    <span>Dados financeiros</span>
                </div>

                <div className="cliente-detail-grid">
                    <div className="cliente-detail-item">
                        <label>Renda anual</label>
                        <p className="cliente-detail-valor">
                            {formatarMoeda(cliente.rendaAnual)}
                        </p>
                    </div>

                    <div className="cliente-detail-item">
                        <label>Patrimônio</label>
                        <p className="cliente-detail-valor">
                            {formatarMoeda(cliente.patrimonio)}
                        </p>
                    </div>
                </div>
            </section>

            <section className="cliente-detail-card">
                <div className="cliente-detail-card-header">
                    <h2>Agência</h2>
                    <span>Agência vinculada</span>
                </div>

                {agencia ? (
                    <div className="cliente-detail-grid">
                        <div className="cliente-detail-item">
                            <label>Código da agência</label>
                            <p>{agencia.codigo}</p>
                        </div>

                        <div className="cliente-detail-item">
                            <label>Nome da agência</label>
                            <p>{agencia.nome}</p>
                        </div>

                        <div className="cliente-detail-item">
                            <label>Endereço</label>
                            <p>{agencia.endereco}</p>
                        </div>
                    </div>
                ) : (
                    <p className="cliente-detail-vazio">
                        Agência não encontrada.
                    </p>
                )}
            </section>

            <section className="cliente-detail-card">
                <div className="cliente-detail-card-header">
                    <h2>Contas associadas</h2>
                    <span>{contas.length} conta(s)</span>
                </div>

                {contas.length > 0 ? (
                    <div className="cliente-detail-contas">
                        {contas.map(id => {
                            const conta = db.contas[id]

                            if (!conta) return null

                            return (
                                <div className="cliente-detail-conta" key={id}>
                                    <div className="cliente-detail-conta-header">
                                        <h3>Conta {id}</h3>
                                        <span>{conta.tipo}</span>
                                    </div>

                                    <div className="cliente-detail-grid">
                                        <div className="cliente-detail-item">
                                            <label>ID da conta</label>
                                            <p>{id}</p>
                                        </div>

                                        <div className="cliente-detail-item">
                                            <label>Tipo de conta</label>
                                            <p>{conta.tipo}</p>
                                        </div>

                                        <div className="cliente-detail-item">
                                            <label>Saldo</label>
                                            <p className="cliente-detail-valor">
                                                {formatarMoeda(conta.saldo)}
                                            </p>
                                        </div>

                                        <div className="cliente-detail-item">
                                            <label>Limite de crédito</label>
                                            <p>{formatarMoeda(conta.limiteCredito)}</p>
                                        </div>

                                        <div className="cliente-detail-item">
                                            <label>Crédito disponível</label>
                                            <p>{formatarMoeda(conta.creditoDisponivel)}</p>
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                ) : (
                    <p className="cliente-detail-vazio">
                        Este cliente não possui contas associadas.
                    </p>
                )}
            </section>
        </div>
    )
}
