
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"

import type { Database, Cliente } from "../types/models"
import "./CriarCliente.css"
import { cpf, cnpj } from "cpf-cnpj-validator"

interface Props {
    db: Database
    setDb: React.Dispatch<React.SetStateAction<Database | null>>
    setDepthPage: (page: number) => void
}

function validarDocumento(documento: string) {
    return cpf.isValid(documento) || cnpj.isValid(documento)
}

function criarClienteSchema(db: Database) {
    return z.object({
        nome: z.string().min(3, "Informe pelo menos 3 caracteres"),

        nomeSocial: z.string(),

        cpfCnpj: z.string().refine(
            validarDocumento,
            "CPF ou CNPJ inválido"
        ),

        rg: z.string(),

        dataNascimento: z.string().refine(data => {
            if (!data) return false

            const nascimento = new Date(data + "T12:00:00")
            const hoje = new Date()

            nascimento.setHours(0, 0, 0, 0)
            hoje.setHours(0, 0, 0, 0)

            return !isNaN(nascimento.getTime()) && nascimento < hoje
        }, "Informe uma data de nascimento válida"),

        email: z.email("Informe um e-mail válido"),

        endereco: z.string().min(1, "Informe o endereço"),

        rendaAnual: z.number().min(0, "A renda não pode ser negativa"),

        patrimonio: z.number().min(0, "O patrimônio não pode ser negativo"),

        estadoCivil: z.enum(["Solteiro", "Casado", "Viúvo", "Divorciado"]),

        codigoAgencia: z.number().int().positive("Informe uma agência válida").refine(
            codigo => db.agencias[codigo] !== undefined,
            "A agência informada não existe"
        )
    })
}

type ClienteForm = z.infer<ReturnType<typeof criarClienteSchema>>

export default function CriarCliente({ db, setDb, setDepthPage }: Props) {

    const {register,handleSubmit,setError,formState: { errors }} = 
    useForm<ClienteForm>({
        resolver: zodResolver(criarClienteSchema(db)),
        defaultValues: {
            nome: "",
            nomeSocial: "",
            cpfCnpj: "",
            rg: "",
            dataNascimento: "",
            email: "",
            endereco: "",
            rendaAnual: 0,
            patrimonio: 0,
            estadoCivil: "Solteiro",
            codigoAgencia: 0
        }
    })

    // Salva o cliente
    const salvarCliente = (dados: ClienteForm) => {

        const documento = dados.cpfCnpj.replace(/\D/g,"")

        //existe?
        if (db.clientes[documento]) {
            setError("cpfCnpj", {
                message: "Já existe um cliente com esse CPF/CNPJ"
            })
            return
        }

        const novoCliente: Cliente = {
            id: `CLI-${Object.values(db.clientes).length+1}`,
            cpfCnpj: documento,
            rg: dados.rg,
            dataNascimento: new Date(dados.dataNascimento + "T12:00:00"),
            nome: dados.nome.trim(),
            nomeSocial: dados.nomeSocial.trim(),
            email: dados.email.trim(),
            endereco: dados.endereco.trim(),
            rendaAnual: dados.rendaAnual,
            patrimonio: dados.patrimonio,
            estadoCivil: dados.estadoCivil,
            codigoAgencia: dados.codigoAgencia
        }

        setDb(atual => {
            if (!atual) return atual

            return {
                ...atual,
                clientes: {
                    ...atual.clientes,
                    [documento]: novoCliente
                },
                clientes_contas: {
                    ...atual.clientes_contas,
                    [documento]: atual.clientes_contas[documento] ?? []
                }
            }
        })

        alert("Cliente cadastrado com sucesso")
        setDepthPage(0)
    }

    return (
        <main className="criar-cliente-container">

            <header className="criar-cliente-header">
                <button
                    type="button"
                    className="criar-cliente-voltar"
                    onClick={() => setDepthPage(0)}
                >
                    ← Voltar
                </button>

                <div className="criar-cliente-titulo">
                    <div>
                        <h1>Novo Cliente</h1>
                        <p>Cadastro de novos clientes</p>
                    </div>
                </div>
            </header>

            <form
                className="criar-cliente-card"
                onSubmit={handleSubmit(salvarCliente)}
            >

                <section className="form-section">
                    <h2>Dados pessoais</h2>

                    <div className="form-grid">

                        <div className="form-group">
                            <label>Nome completo *</label>
                            <input
                                type="text"
                                placeholder="Digite o nome completo"
                                {...register("nome")}
                            />
                            {errors.nome && <p>{errors.nome.message}</p>}
                        </div>

                        <div className="form-group">
                            <label>Nome social</label>
                            <input
                                type="text"
                                {...register("nomeSocial")}
                            />
                        </div>

                        <div className="form-group">
                            <label>Data de nascimento *</label>
                            <input
                                type="date"
                                {...register("dataNascimento")}
                            />
                            {errors.dataNascimento && <p>{errors.dataNascimento.message}</p>}
                        </div>

                        <div className="form-group">
                            <label>Estado civil *</label>
                            <select {...register("estadoCivil")}>
                                <option value="Solteiro">Solteiro</option>
                                <option value="Casado">Casado</option>
                                <option value="Viúvo">Viúvo</option>
                                <option value="Divorciado">Divorciado</option>
                            </select>
                        </div>

                    </div>
                </section>

                <section className="form-section">
                    <h2>Documentação</h2>

                    <div className="form-grid">

                        <div className="form-group">
                            <label>CPF / CNPJ *</label>
                            <input
                                type="text"
                                {...register("cpfCnpj")}
                            />
                            {errors.cpfCnpj && <p>{errors.cpfCnpj.message}</p>}
                        </div>

                        <div className="form-group">
                            <label>RG</label>
                            <input
                                type="text"
                                {...register("rg")}
                            />
                        </div>

                    </div>
                </section>

                <section className="form-section">
                    <h2>Contato e endereço</h2>

                    <div className="form-grid">

                        <div className="form-group">
                            <label>E-mail *</label>
                            <input
                                type="email"
                                placeholder="exemplo@email.com"
                                {...register("email")}
                            />
                            {errors.email && <p>{errors.email.message}</p>}
                        </div>

                        <div className="form-group">
                            <label>Endereço *</label>
                            <input
                                type="text"
                                {...register("endereco")}
                            />
                            {errors.endereco && <p>{errors.endereco.message}</p>}
                        </div>

                    </div>
                </section>

                <section className="form-section">
                    <h2>Informações financeiras</h2>

                    <div className="form-grid">

                        <div className="form-group">
                            <label>Renda anual (R$) *</label>
                            <input
                                type="number"
                                min="0"
                                step="0.01"
                                {...register("rendaAnual", { valueAsNumber: true })}
                            />
                            {errors.rendaAnual && <p>{errors.rendaAnual.message}</p>}
                        </div>

                        <div className="form-group">
                            <label>Patrimônio (R$) *</label>
                            <input
                                type="number"
                                min="0"
                                step="0.01"
                                {...register("patrimonio", { valueAsNumber: true })}
                            />
                            {errors.patrimonio && <p>{errors.patrimonio.message}</p>}
                        </div>

                    </div>
                </section>

                <section className="form-section">
                    <h2>Dados bancários</h2>

                    <div className="form-grid">

                        <div className="form-group">
                            <label>Código da agência *</label>
                            <input
                                type="number"
                                min="1"
                                {...register("codigoAgencia", { valueAsNumber: true })}
                            />
                            {errors.codigoAgencia && <p>{errors.codigoAgencia.message}</p>}
                        </div>

                    </div>
                </section>

                <footer className="form-footer">

                    <button
                        type="button"
                        className="form-cancelar"
                        onClick={() => setDepthPage(0)}
                    >
                        Cancelar
                    </button>

                    <button
                        type="submit"
                        className="form-salvar"
                    >
                        Salvar cliente
                    </button>

                </footer>

            </form>
        </main>
    )
}
