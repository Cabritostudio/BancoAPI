//arquivo de importação do banco de dados utilizando as funções de importação do csv e um depara de quais clientes possuem quais contas


import { csv_parser } from "./csv_parser"
import type { Database } from "../types/models.ts"

export async function load_database(){
    const [c, co, a] = await Promise.all([
        csv_parser("clientes"),
        csv_parser("contas"),
        csv_parser("agencias")
    ])

    let db : Database = {
        clientes: Object.fromEntries(Object.values(c).map(each => [each.cpfCnpj, each])),
        contas: Object.fromEntries(Object.values(co).map(each => [each.id, each])),
        agencias: Object.fromEntries(Object.values(a).map(each => [each.codigo, each])),
        clientes_contas: {}
    }

    for (const [cpf, cliente] of Object.entries(db.clientes)) {
        db.clientes_contas[cpf] = []

        for (const [id, conta] of Object.entries(db.contas)) {
            if (cpf == conta.cpfCnpjCliente) {
                db.clientes_contas[cpf].push(id)
            }
        }
    }
    
    return db
}
