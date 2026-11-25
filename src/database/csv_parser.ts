//download e filtragem dos arquivos do banco
//filtramos as colunas e linhas vazias e conferimos no link quais data.csv possuem

import Papa from "papaparse"


const BASE_URL = "https://docs.google.com/spreadsheets/d/1LkyaeCgiyaIN1IxXnbZQPmVMIcht3PIxMDUXHsvczK0/gviz/tq?tqx=out:csv&sheet="

export async function csv_parser(arquivo:string){

    const response = await fetch(`${BASE_URL}${arquivo}`)

     if (!response.ok) {
        throw new Error(`error: ${response.status}`)
    }

    const csv = await response.text()

    const resultado = Papa.parse(csv, {
        header: true,
        skipEmptyLines: true
    })

    return resultado.data.map(linha =>
        Object.fromEntries(
            Object.entries(linha).filter(([coluna]) =>
                resultado.data.some(registro => registro[coluna]?.trim() !== "")
            )
        )
    )

}
