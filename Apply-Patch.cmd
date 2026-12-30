@echo off
setlocal
cd /d "%~dp0" || exit /b 1
where.exe node.exe >nul 2>&1
if errorlevel 1 (
  echo Install Node.js first. See README.md.
  pause
  exit /b 1
)
powershell.exe -NoProfile -STA -Command "$ErrorActionPreference='Stop'; Add-Type -AssemblyName System.Windows.Forms; $inFile=New-Object System.Windows.Forms.OpenFileDialog; $inFile.Title='Select original Japanese SLPS-25660 VER1.03'; $inFile.Filter='ISO (*.iso)|*.iso'; if($inFile.ShowDialog() -ne 'OK'){exit 2}; $outFile=New-Object System.Windows.Forms.SaveFileDialog; $outFile.Filter=$inFile.Filter; $outFile.Title='Choose a NEW file (no overwrite)'; $outFile.FileName='KOFXI-JP-v0.3.3-qr.iso'; if($outFile.ShowDialog() -ne 'OK'){exit 2}; if(Test-Path -LiteralPath $outFile.FileName){throw 'Choose a new filename.'}; Write-Host 'Applying and checking the patch...'; & node.exe QR-P086/engine/apply.cjs --apply $inFile.FileName $outFile.FileName; exit $LASTEXITCODE"
if errorlevel 2 exit /b 2
if errorlevel 1 (
  echo Failed. Do not use incomplete output.
  pause
  exit /b 1
)
echo Verified v0.3.3 QR successfully.
pause
