# ==============================================================================
# CM CONSULTANT - NATIVE WINDOWS SHUTDOWN SCRIPT
# Safely stops development processes running on ports 8000, 5173, and 5174
# ==============================================================================

[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$ErrorActionPreference = "Continue"

$ProjectRoot = $PSScriptRoot
$RunningFile = Join-Path $ProjectRoot ".running_services.json"

Write-Host ""
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host "       CM CONSULTANT - STOPPING SERVICES                    " -ForegroundColor Cyan
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host ""

$stoppedCount = 0
$targetPorts = @(8000, 5173, 5174)

# 1. Stop processes listening on target ports
foreach ($port in $targetPorts) {
    $connections = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue
    if ($connections) {
        $pids = $connections | Select-Object -ExpandProperty OwningProcess -Unique
        foreach ($procId in $pids) {
            try {
                $proc = Get-Process -Id $procId -ErrorAction SilentlyContinue
                if ($proc) {
                    Write-Host "Stopping process $($proc.ProcessName) (PID: $procId) on port $port..." -ForegroundColor Yellow
                    Stop-Process -Id $procId -Force -ErrorAction SilentlyContinue
                    $stoppedCount++
                }
            } catch {
                # Process might have already terminated
            }
        }
    }
}

# 2. Stop window hosts from .running_services.json if recorded
if (Test-Path $RunningFile) {
    try {
        $data = Get-Content $RunningFile -Raw | ConvertFrom-Json
        $recordedPids = @($data.BackendPid, $data.PublicPid, $data.AdminPid)
        foreach ($rPid in $recordedPids) {
            if ($rPid) {
                $proc = Get-Process -Id $rPid -ErrorAction SilentlyContinue
                if ($proc) {
                    Write-Host "Stopping session host (PID: $rPid)..." -ForegroundColor Yellow
                    Stop-Process -Id $rPid -Force -ErrorAction SilentlyContinue
                    $stoppedCount++
                }
            }
        }
        Remove-Item $RunningFile -Force -ErrorAction SilentlyContinue
    } catch {
        # Ignore read errors
    }
}

Write-Host ""
if ($stoppedCount -gt 0) {
    Write-Host "Successfully stopped $stoppedCount CM Consultant service process(es)." -ForegroundColor Green
} else {
    Write-Host "No active CM Consultant processes were found listening on ports 8000, 5173, or 5174." -ForegroundColor Gray
}

Write-Host "All databases and project files have been preserved." -ForegroundColor Cyan
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host ""
