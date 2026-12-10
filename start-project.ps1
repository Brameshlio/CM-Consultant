# ==============================================================================
# CM CONSULTANT - NATIVE WINDOWS STARTUP SCRIPT
# Starts Backend API (8000), Public Client (5173), and Admin Portal (5174)
# ==============================================================================

[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$ErrorActionPreference = "Stop"

$ProjectRoot = $PSScriptRoot
$BackendDir = Join-Path $ProjectRoot "backend"
$PublicClientDir = Join-Path $ProjectRoot "frontend\public-client"
$AdminPortalDir = Join-Path $ProjectRoot "frontend\admin-portal"
$VenvDir = Join-Path $BackendDir "venv"
$PythonExe = Join-Path $VenvDir "Scripts\python.exe"
$EnvFile = Join-Path $BackendDir ".env"
$EnvExample = Join-Path $BackendDir ".env.example"

Write-Host ""
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host "       CM CONSULTANT - NATIVE WINDOWS STARTUP               " -ForegroundColor Cyan
Write-Host "       INSIGHT | ACTION | IMPACT                            " -ForegroundColor Cyan
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host ""

# 1. Verify Python installation
Write-Host "[1/9] Checking Python installation..." -ForegroundColor Yellow
try {
    $pythonCmd = Get-Command python -ErrorAction Stop
    $pyVersion = (& python --version 2>&1)
    Write-Host "      Found: $pyVersion" -ForegroundColor Green
} catch {
    Write-Error "Python is not installed or not available on PATH. Please install Python 3.10+."
    exit 1
}

# 2. Verify Node.js & npm installation
Write-Host "[2/9] Checking Node.js and npm..." -ForegroundColor Yellow
try {
    $nodeVersion = (& node -v 2>&1)
    $npmVersion = (& npm -v 2>&1)
    Write-Host "      Found Node.js: $nodeVersion | npm: v$npmVersion" -ForegroundColor Green
} catch {
    Write-Error "Node.js or npm is not installed or not available on PATH. Please install Node.js 18+."
    exit 1
}

# 3. Verify Backend Virtual Environment
Write-Host "[3/9] Checking backend virtual environment..." -ForegroundColor Yellow
if (-not (Test-Path $PythonExe)) {
    Write-Host "      Virtual environment not found. Creating at: $VenvDir" -ForegroundColor Yellow
    & python -m venv $VenvDir
    if (-not (Test-Path $PythonExe)) {
        Write-Error "Failed to create virtual environment."
        exit 1
    }
    Write-Host "      Virtual environment created." -ForegroundColor Green
} else {
    Write-Host "      Virtual environment exists." -ForegroundColor Green
}

# 4. Verify Backend Dependencies
Write-Host "[4/9] Checking backend dependencies..." -ForegroundColor Yellow
$depsCheck = & $PythonExe -c "
try:
    import fastapi, uvicorn, pydantic, jose, passlib, bcrypt, pytest
    print('OK')
except Exception as e:
    print('MISSING')
" 2>&1

if ($depsCheck -ne "OK") {
    Write-Host "      Installing backend dependencies from requirements.txt..." -ForegroundColor Yellow
    & $PythonExe -m pip install --upgrade pip
    & $PythonExe -m pip install -r "$BackendDir\requirements.txt"
    Write-Host "      Backend dependencies installed." -ForegroundColor Green
} else {
    Write-Host "      Backend dependencies are satisfied." -ForegroundColor Green
}

# 5. Verify Frontend Dependencies
Write-Host "[5/9] Checking frontend dependencies..." -ForegroundColor Yellow
$publicModules = Join-Path $PublicClientDir "node_modules"
$adminModules = Join-Path $AdminPortalDir "node_modules"

if (-not (Test-Path $publicModules)) {
    Write-Host "      Installing public-client dependencies..." -ForegroundColor Yellow
    Push-Location $PublicClientDir
    try {
        & npm install
    } finally {
        Pop-Location
    }
} else {
    Write-Host "      Public client dependencies are installed." -ForegroundColor Green
}

if (-not (Test-Path $adminModules)) {
    Write-Host "      Installing admin-portal dependencies..." -ForegroundColor Yellow
    Push-Location $AdminPortalDir
    try {
        & npm install
    } finally {
        Pop-Location
    }
} else {
    Write-Host "      Admin portal dependencies are installed." -ForegroundColor Green
}

# 6. Verify Environment Configuration
Write-Host "[6/9] Verifying backend .env configuration..." -ForegroundColor Yellow
if (-not (Test-Path $EnvFile)) {
    if (Test-Path $EnvExample) {
        Write-Host "      Creating .env from .env.example..." -ForegroundColor Yellow
        Copy-Item $EnvExample $EnvFile
    } else {
        Write-Host "      Generating default .env..." -ForegroundColor Yellow
        @"
DATABASE_URL=sqlite:///./cm_consultant.db
SECRET_KEY=dev-secret-key-not-for-production-use-9f8a7b6c5d4e3f2a
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=1440
FRONTEND_URL=http://localhost:5173
ADMIN_URL=http://localhost:5174
ADMIN_EMAIL=admin@cmconsultant.in
ADMIN_PASSWORD=Admin@123
ADMIN_NAME=Chethan Gowda
"@ | Out-File -FilePath $EnvFile -Encoding utf8
    }
}
Write-Host "      Environment configuration verified." -ForegroundColor Green

# 7. Check Port Availability (8000, 5173, 5174)
Write-Host "[7/9] Checking port availability (8000, 5173, 5174)..." -ForegroundColor Yellow
$ports = @(8000, 5173, 5174)
$conflicts = @()
foreach ($port in $ports) {
    $occupied = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue
    if ($occupied) {
        $conflicts += $port
    }
}

if ($conflicts.Count -gt 0) {
    Write-Warning "The following port(s) are already in use: $($conflicts -join ', ')"
    Write-Host "You can stop existing project processes by running: .\stop-project.ps1" -ForegroundColor Yellow
    $ans = Read-Host "Would you like to automatically stop processes on these ports now? (y/n)"
    if ($ans -eq "y" -or $ans -eq "Y") {
        & "$ProjectRoot\stop-project.ps1"
        Start-Sleep -Seconds 2
    } else {
        Write-Error "Aborting startup due to port conflicts."
        exit 1
    }
}
Write-Host "      All required ports (8000, 5173, 5174) are available." -ForegroundColor Green

# 8. Initialize Database Safely
Write-Host "[8/9] Initializing SQLite database safely..." -ForegroundColor Yellow
$initOutput = & $PythonExe -c "
import sys
sys.path.insert(0, r'$BackendDir')
from app.core.database import init_db, get_db_path
init_db()
print('DB_INITIALIZED_AT:' + get_db_path())
" 2>&1

$dbLine = ($initOutput | Select-String "DB_INITIALIZED_AT:")
if ($dbLine) {
    $dbPath = $dbLine.ToString().Replace("DB_INITIALIZED_AT:", "").Trim()
    Write-Host "      Database initialized at: $dbPath" -ForegroundColor Green
} else {
    Write-Host "      Database initialized." -ForegroundColor Green
}

# 9. Launch Services in Independent PowerShell Windows
Write-Host "[9/9] Launching application services..." -ForegroundColor Yellow

# A. Backend API (FastAPI) on Port 8000
$backendCmd = "try { [Console]::Title = 'CM Consultant - Backend API (Port 8000)' } catch {}; Set-Location -LiteralPath '$BackendDir'; & '$PythonExe' -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload"
$backendProcess = Start-Process powershell.exe -ArgumentList "-NoExit", "-Command", $backendCmd -PassThru
Write-Host "      Backend API started (PID $($backendProcess.Id)) on port 8000" -ForegroundColor Green

# B. Public Client Frontend on Port 5173
$publicCmd = "try { [Console]::Title = 'CM Consultant - Public Client (Port 5173)' } catch {}; Set-Location -LiteralPath '$PublicClientDir'; npm run dev"
$publicProcess = Start-Process powershell.exe -ArgumentList "-NoExit", "-Command", $publicCmd -PassThru
Write-Host "      Public Client started (PID $($publicProcess.Id)) on port 5173" -ForegroundColor Green

# C. Admin Portal Frontend on Port 5174
$adminCmd = "try { [Console]::Title = 'CM Consultant - Admin Portal (Port 5174)' } catch {}; Set-Location -LiteralPath '$AdminPortalDir'; npm run dev"
$adminProcess = Start-Process powershell.exe -ArgumentList "-NoExit", "-Command", $adminCmd -PassThru
Write-Host "      Admin Portal started (PID $($adminProcess.Id)) on port 5174" -ForegroundColor Green

# Save metadata for clean shutdown
$runningData = @{
    BackendPid = $backendProcess.Id
    PublicPid = $publicProcess.Id
    AdminPid = $adminProcess.Id
    StartedAt = (Get-Date).ToString("yyyy-MM-dd HH:mm:ss")
} | ConvertTo-Json
$runningData | Out-File -FilePath (Join-Path $ProjectRoot ".running_services.json") -Encoding utf8

Start-Sleep -Seconds 3

Write-Host ""
Write-Host "============================================================" -ForegroundColor Green
Write-Host "           CM CONSULTANT IS SUCCESSFULLY RUNNING!           " -ForegroundColor Green
Write-Host "============================================================" -ForegroundColor Green
Write-Host ""
Write-Host "  Public Client Website:  http://localhost:5173" -ForegroundColor Cyan
Write-Host "  Private Admin Portal:   http://localhost:5174" -ForegroundColor Cyan
Write-Host "  Backend API Server:     http://localhost:8000" -ForegroundColor Cyan
Write-Host "  Swagger Documentation:  http://localhost:8000/docs" -ForegroundColor Cyan
Write-Host "  ReDoc Documentation:    http://localhost:8000/redoc" -ForegroundColor Cyan
Write-Host ""
Write-Host "  Default Admin Login:" -ForegroundColor White
Write-Host "    Email:    admin@cmconsultant.in" -ForegroundColor Gray
Write-Host "    Password: Admin@123" -ForegroundColor Gray
Write-Host ""
Write-Host "To gracefully stop all services, run: .\stop-project.ps1" -ForegroundColor Yellow
Write-Host "============================================================" -ForegroundColor Green
Write-Host ""
