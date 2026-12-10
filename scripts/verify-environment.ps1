# ==============================================================================
# CM Consultant - Environment Diagnostics
# ==============================================================================

$ProjectRoot = Split-Path -Parent $PSScriptRoot

Write-Host "Checking Environment Prerequisites for CM Consultant..." -ForegroundColor Cyan

# Python
try {
    $py = & python --version 2>&1
    Write-Host "  [OK] Python: $py" -ForegroundColor Green
} catch {
    Write-Host "  [FAIL] Python not found on PATH" -ForegroundColor Red
}

# Node.js
try {
    $node = & node -v 2>&1
    Write-Host "  [OK] Node.js: $node" -ForegroundColor Green
} catch {
    Write-Host "  [FAIL] Node.js not found on PATH" -ForegroundColor Red
}

# npm
try {
    $npm = & npm -v 2>&1
    Write-Host "  [OK] npm: v$npm" -ForegroundColor Green
} catch {
    Write-Host "  [FAIL] npm not found on PATH" -ForegroundColor Red
}

# Backend Venv
$venvPy = Join-Path $ProjectRoot "backend\venv\Scripts\python.exe"
if (Test-Path $venvPy) {
    Write-Host "  [OK] Backend virtual environment: Present" -ForegroundColor Green
} else {
    Write-Host "  [WARN] Backend virtual environment: Missing (start-project.ps1 will create it)" -ForegroundColor Yellow
}

# Database
$db = Join-Path $ProjectRoot "backend\cm_consultant.db"
if (Test-Path $db) {
    $size = (Get-Item $db).Length
    Write-Host "  [OK] SQLite Database: Present ($size bytes at $db)" -ForegroundColor Green
} else {
    Write-Host "  [WARN] SQLite Database: Will be initialized on startup" -ForegroundColor Yellow
}

# Ports
$ports = @(8000, 5173, 5174)
foreach ($p in $ports) {
    $occupied = Get-NetTCPConnection -LocalPort $p -State Listen -ErrorAction SilentlyContinue
    if ($occupied) {
        Write-Host "  [BUSY] Port $p is currently occupied by PID $($occupied[0].OwningProcess)" -ForegroundColor Yellow
    } else {
        Write-Host "  [FREE] Port $p is available" -ForegroundColor Green
    }
}
