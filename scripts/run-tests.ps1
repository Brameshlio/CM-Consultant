# ==============================================================================
# CM Consultant - Automated Test Suite Runner
# ==============================================================================

$ProjectRoot = Split-Path -Parent $PSScriptRoot
$PythonExe = Join-Path $ProjectRoot "backend\venv\Scripts\python.exe"

Write-Host "Running 14 Core Workflow Verifications..." -ForegroundColor Cyan
& $PythonExe "$ProjectRoot\backend\verify_platform.py"
$verifyCode = $LASTEXITCODE

Write-Host ""
Write-Host "Running 28 Criteria Pytest Suite..." -ForegroundColor Cyan
& "$ProjectRoot\backend\venv\Scripts\pytest.exe" "$ProjectRoot\backend\tests\test_platform.py" -v
$pytestCode = $LASTEXITCODE

Write-Host ""
Write-Host "Building Public Client Frontend..." -ForegroundColor Cyan
Push-Location "$ProjectRoot\frontend\public-client"
& npm run build
$clientBuildCode = $LASTEXITCODE
Pop-Location

Write-Host ""
Write-Host "Building Admin Portal Frontend..." -ForegroundColor Cyan
Push-Location "$ProjectRoot\frontend\admin-portal"
& npm run build
$adminBuildCode = $LASTEXITCODE
Pop-Location

Write-Host ""
if ($verifyCode -eq 0 -and $pytestCode -eq 0 -and $clientBuildCode -eq 0 -and $adminBuildCode -eq 0) {
    Write-Host "ALL TESTS AND BUILDS COMPLETED SUCCESSFULLY (100% PASS)!" -ForegroundColor Green
    exit 0
} else {
    Write-Host "One or more tests or builds encountered errors." -ForegroundColor Red
    exit 1
}
