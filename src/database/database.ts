
import { csv_parser } from "./csv_parser"
import type { Database, Cliente, Conta, Agencia } from "../types/models.ts"

export async function load_database() {

    const [c, co, a] = await Promise.all([
        csv_parser<Cliente>("clientes"),
        csv_parser<Conta>("contas"),
        csv_parser<Agencia>("agencias")
    ])

    const db: Database = {
        clientes: Object.fromEntries(c.map(each => [each.cpfCnpj, each])),
        contas: Object.fromEntries(co.map(each => [each.id, each])),
        agencias: Object.fromEntries(a.map(each => [each.codigo, each])),
        clientes_contas: {}
    }

    for (const [cpf] of Object.entries(db.clientes)) {
        db.clientes_contas[cpf] = []

        for (const [id, conta] of Object.entries(db.contas)) {
            if (cpf === conta.cpfCnpjCliente) {
                db.clientes_contas[cpf].push(id)
            }
        }
    }

    return db
}
