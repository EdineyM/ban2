# Script para remover comentários de arquivos Java

$javaFiles = Get-ChildItem -Path "event-manager-backend\src" -Filter "*.java" -Recurse

foreach ($file in $javaFiles) {
    Write-Host "Processando: $($file.FullName)"
    
    $content = Get-Content $file.FullName -Raw
    
    # Remove comentários de linha única (//)
    $content = $content -replace '(?m)^\s*//.*$', ''
    
    # Remove linhas vazias duplicadas
    $content = $content -replace '(?m)^\s*\r?\n(?=\s*\r?\n)', ''
    
    # Salva o arquivo
    Set-Content -Path $file.FullName -Value $content -NoNewline
}

Write-Host "`nComentários removidos com sucesso!"
