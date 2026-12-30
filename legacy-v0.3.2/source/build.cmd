@echo off
setlocal
set "CSC=%WINDIR%\Microsoft.NET\Framework64\v4.0.30319\csc.exe"
if not exist "%CSC%" set "CSC=%WINDIR%\Microsoft.NET\Framework\v4.0.30319\csc.exe"
if not exist "%CSC%" exit /b 1
if not exist "%~dp0..\candidate" mkdir "%~dp0..\candidate"
"%CSC%" /nologo /target:winexe /platform:anycpu /optimize+ /out:"%~dp0..\candidate\Apply-Patch.exe" /reference:System.Windows.Forms.dll /reference:System.Drawing.dll /reference:System.Web.Extensions.dll "%~dp0ApplyPatch.cs"
if errorlevel 1 exit /b 1
copy /y "%~dp0Apply-Patch.exe.config" "%~dp0..\candidate\Apply-Patch.exe.config" >nul
