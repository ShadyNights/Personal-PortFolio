$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

$node = Get-Command node -ErrorAction SilentlyContinue
if (-not $node) {
  throw "Node.js 22 or later is required. Install it from https://nodejs.org/ and reopen PowerShell."
}

if (-not (Test-Path "node_modules")) {
  Write-Host "Installing project dependencies..." -ForegroundColor Cyan
  npm install
}

Write-Host "Starting portfolio at http://localhost:3000" -ForegroundColor Green
npm run dev
