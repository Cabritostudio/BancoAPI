import type { Database, Cliente } from "../types/models"

interface Props {
    db: Database
    cliente: Cliente | null
    setDepthPage: (page: number) => void
}

export default function ClientesDetail({ db, cliente, setDepthPage }: Props) {

    if (!cliente) return <p>Nenhum cliente selecionado.</p>

    const contas = db.clientes_contas[cliente.cpfCnpj] ?? []
    const agencia = db.agencias[cliente.codigoAgencia] 

    return (
        <div>
            <button onClick={() => setDepthPage(0)}>
                Voltar
            </button>

            <h1>{cliente.nomeSocial || cliente.nome}</h1>

            <h2>Informações do cliente</h2>

            <p>CPF/CNPJ: {cliente.cpfCnpj}</p>
            <p>RG: {cliente.rg}</p>
            <p>Data de Nascimento: {cliente.dataNascimento}</p>
            <p>Email: {cliente.email}</p>
            <p>Endereço: {cliente.endereco}</p>
            <p>Renda Anual: {cliente.rendaAnual}</p>
            <p>Patrimônio: {cliente.patrimonio}</p>
            <p>Estado Civil: {cliente.estadoCivil}</p>


            <h2>Agencia:</h2> 
            <p>Codigo:{agencia.codigo}</p>
            <p>Nome:{agencia.nome}</p>
            <p>Endereço:{agencia.endereco}</p>
            
            <h2>Contas associadas ({contas.length})</h2>

            {contas.map(id => {
                const conta = db.contas[id]

                return (
                    <div key={id}>
                        <h3>Conta: {id}</h3>
                        <p>Tipo: {conta.tipo}</p>
                        <p>Saldo: {conta.saldo}</p>
                        <p>Limite de Crédito: {conta.limiteCredito}</p>
                        <p>Crédito Disponível: {conta.creditoDisponivel}</p>
                    </div>
                )
            })}
        </div>
    )
}