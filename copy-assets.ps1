# Copy Assets Script for Windows PowerShell
# Run this script from the nbh-store-react directory

Write-Host "Copying assets from original site..." -ForegroundColor Green

$originalPath = "..\nbh.store"
$publicPath = ".\public"

# Check if original site exists
if (-Not (Test-Path $originalPath)) {
    Write-Host "Error: Original site not found at $originalPath" -ForegroundColor Red
    Write-Host "Please ensure the nbh.store folder is in the parent directory" -ForegroundColor Yellow
    exit 1
}

# Copy directories
Write-Host "Copying core directory..." -ForegroundColor Cyan
Copy-Item -Path "$originalPath\core" -Destination "$publicPath\" -Recurse -Force

Write-Host "Copying lib directory..." -ForegroundColor Cyan
Copy-Item -Path "$originalPath\lib" -Destination "$publicPath\" -Recurse -Force

Write-Host "Copying storage directory..." -ForegroundColor Cyan
Copy-Item -Path "$originalPath\storage" -Destination "$publicPath\" -Recurse -Force

Write-Host "Copying revslider directory..." -ForegroundColor Cyan
Copy-Item -Path "$originalPath\revslider" -Destination "$publicPath\" -Recurse -Force

Write-Host "`nAll assets copied successfully!" -ForegroundColor Green
Write-Host "You can now run: npm start" -ForegroundColor Yellow
