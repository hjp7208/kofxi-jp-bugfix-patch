# Rebuild

From this source folder run build.cmd on Windows with the .NET Framework C# compiler present. Keep a sibling candidate folder. The compiler uses only installed framework assemblies. TargetFramework attribute and runtime config specify .NET Framework 4.8; testing used installed4.8.1 (Release533509). No NuGet, Node or PowerShell is needed by the build.cmd or application. Compiler build used framework csc.exe; exact byte-for-byte binary reproducibility across compiler versions is not claimed. Source is MIT; see LICENSE.
