# Run from the repository checkout with a new output directory.
param([Parameter(Mandatory=$true)][string]$Destination,
      [string]$NodePath=(Get-Command node.exe).Source)
$ErrorActionPreference="Stop"
if((Get-FileHash $NodePath).Hash -ne "14319838b3f355e0398c13569a90270bce4fc68f25189f58c59b03dadae0e6d5"){
    throw "Use the official Node.js 26.13.0 Windows x64 binary."
}
$root=Split-Path $PSScriptRoot
$out=(New-Item -ItemType Directory -Path $Destination).FullName
New-Item -ItemType Directory -Path "$out/runtime" | Out-Null
Copy-Item -LiteralPath $NodePath -Destination "$out/runtime/node.exe"
Copy-Item "$root/QR-P086" "$out/" -Recurse
Copy-Item "$root/README.md","$root/LICENSE","$PSScriptRoot/Apply-Patch.exe.config" "$out/"
Copy-Item "$PSScriptRoot" "$out/source" -Recurse
& "$env:WINDIR/Microsoft.NET/Framework64/v4.0.30319/csc.exe" /nologo /target:winexe /platform:x64 /optimize+ "/out:$out\Apply-Patch.exe" /reference:System.Windows.Forms.dll /reference:System.Drawing.dll "$PSScriptRoot\ApplyPatch.cs"
if($LASTEXITCODE){throw "C# build failed"}
