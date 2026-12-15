# Envia o IG_TOKEN do .env para o segredo do GitHub. Quem roda/confirma e o usuario. Nunca mostra o token.
$raiz = Split-Path $PSScriptRoot -Parent
$repo = "canalbobproctor2025-hub/thread-of-faith"
$log = Join-Path $raiz "out\enviar-token.log"
$gh = "C:\Program Files\GitHub CLI\gh.exe"

Write-Host ""
Write-Host "  Enviar o token da Thread of Faith para o GitHub" -ForegroundColor Yellow
Write-Host "  Destino: segredo oculto IG_TOKEN em $repo"
Write-Host ""
$r = Read-Host "  Digite S e aperte Enter para enviar"
if ($r -notmatch '^[sS]') { Write-Host "  Cancelado."; "cancelado" | Out-File $log -Encoding utf8; Start-Sleep 3; exit }

$linha = Get-Content (Join-Path $raiz ".env") | Where-Object { $_ -match '^IG_TOKEN=' } | Select-Object -First 1
$token = ($linha -replace '^IG_TOKEN=', '').Trim()
$token | & $gh secret set IG_TOKEN -R $repo
$codigo = $LASTEXITCODE
"codigo $codigo" | Out-File $log -Encoding utf8
Write-Host ""
if ($codigo -eq 0) { Write-Host "  PRONTO! Token enviado. Pode voltar ao Claude." -ForegroundColor Green }
else { Write-Host "  Deu erro (codigo $codigo). Tire um print e mande ao Claude." -ForegroundColor Red }
Read-Host "  Aperte Enter para fechar"
