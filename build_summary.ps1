$ErrorActionPreference = 'Stop'
$taskRoot = $PSScriptRoot
$taskName = 'QM1_Kapitel1-3_Zusammenfassung'
$taskBuild = Join-Path $taskRoot 'tmp\latex'
New-Item -ItemType Directory -Force -Path $taskBuild | Out-Null
Push-Location -LiteralPath $taskRoot
try {
    foreach ($taskPass in 1..2) {
        & xelatex -interaction=nonstopmode -halt-on-error -file-line-error "-output-directory=$taskBuild" "$taskName.tex"
        if ($LASTEXITCODE -ne 0) {
            throw "XeLaTeX pass $taskPass failed. Inspect tmp/latex/$taskName.log"
        }
    }
    Copy-Item -LiteralPath (Join-Path $taskBuild "$taskName.pdf") -Destination (Join-Path $taskRoot "$taskName.pdf") -Force
} finally {
    Pop-Location
}
