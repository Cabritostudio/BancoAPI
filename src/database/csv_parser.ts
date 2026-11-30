
import Papa from "papaparse"

// Download e filtragem dos arquivos do banco
// Filtramos as colunas e linhas vazias

const BASE_URL = "https://docs.google.com/spreadsheets/d/1LkyaeCgiyaIN1IxXnbZQPmVMIcht3PIxMDUXHsvczK0/gviz/tq?tqx=out:csv&sheet="

export async function csv_parser(arquivo: string) {

    const response = await fetch(`${BASE_URL}${arquivo}`)

    if (!response.ok) {
        throw new Error(`error: ${response.status}`)
    }

    const csv = await response.text()

    const resultado = Papa.parse<Record<string, string>>(csv, {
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
