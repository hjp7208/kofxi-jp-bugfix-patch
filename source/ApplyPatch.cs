// Copyright (c) 2026 hjp7208. MIT License, see LICENSE.
using System;
using System.IO;
using System.Collections.Generic;
using System.ComponentModel;
using System.Diagnostics;
using System.Security.Cryptography;
using System.Windows.Forms;
[assembly: System.Runtime.Versioning.TargetFramework(".NETFramework,Version=v4.8")]
[assembly: System.Reflection.AssemblyVersion("0.3.3.1")]

internal static class Engine {
    internal const string OutputHash="61ee07c2e43b9fa9c31a6c922f4edba3fe486f0cc41ea6acc03322aa20cfe6c8";
    const string RuntimeHash="14319838b3f355e0398c13569a90270bce4fc68f25189f58c59b03dadae0e6d5";
    const string ManifestHash="53738f82499fc27b40d723ae3f73f2105514a1206b7e122fa51907795c513224";

    static void Verify(string file,string expected,List<FileStream> locks) {
        var stream=File.OpenRead(file);
        locks.Add(stream);
        using(var sha=SHA256.Create()) {
            var hash=BitConverter.ToString(sha.ComputeHash(stream)).Replace("-","").ToLowerInvariant();
            if(hash!=expected) throw new InvalidDataException("SHA-256 mismatch: "+Path.GetFileName(file));
        }
    }

    internal static string Run(string input,string output,Action<int,string> progress) {
        input=Path.GetFullPath(input);
        output=Path.GetFullPath(output);
        if(!output.EndsWith(".iso",StringComparison.OrdinalIgnoreCase)||File.Exists(output))
            throw new IOException("Choose a new .iso filename.");
        if(new FileInfo(input).Length!=2540208128L)
            throw new InvalidDataException("Select the original Japanese SLPS-25660 VER1.03 ISO.");
        var root=AppDomain.CurrentDomain.BaseDirectory;
        var kit=Path.Combine(root,"QR-P086");
        var node=Path.Combine(root,"runtime","node.exe");
        var manifest=Path.Combine(kit,"INCLUDED.sha256");
        var locks=new List<FileStream>();
        try {
            progress(0,"Checking bundled files...");
            Verify(node,RuntimeHash,locks);
            Verify(manifest,ManifestHash,locks);
            foreach(var line in File.ReadAllLines(manifest))
                Verify(Path.Combine(kit,line.Substring(66)),line.Substring(0,64),locks);

            var start=new ProcessStartInfo(node,
                "--no-global-search-paths --no-addons apply.cjs --apply \""+input+"\" \""+output+"\"") {
                WorkingDirectory=Path.Combine(kit,"engine"), UseShellExecute=false,
                CreateNoWindow=true, RedirectStandardOutput=true, RedirectStandardError=true
            };
            start.EnvironmentVariables.Clear();
            start.EnvironmentVariables["SystemRoot"]=Environment.GetEnvironmentVariable("SystemRoot");
            start.EnvironmentVariables["KXI_GUI"]="1";
            using(var process=Process.Start(start)) {
                var errors=process.StandardError.ReadToEndAsync();
                string line;
                bool verified=false;
                while((line=process.StandardOutput.ReadLine())!=null) {
                    int n;
                    if(line.StartsWith("P ") && int.TryParse(line.Substring(2),out n) && n>=0 && n<100)
                        progress(n,n<50?"Checking original and patch...":n<80?"Writing new ISO...":"Verifying new ISO...");
                    if(line.Contains("\"outputReread\":true") && line.Contains("\"outputHash\":\""+OutputHash+"\""))
                        verified=true;
                }
                process.WaitForExit();
                if(process.ExitCode!=0 || !verified)
                    throw new IOException("Check original ISO, local paths and free space. "+errors.Result.Trim());
            }
            progress(100,"Verified");
            return output;
        } finally {
            foreach(var stream in locks) stream.Dispose();
        }
    }
}
internal sealed class PatchWindow : Form {
    readonly TextBox input=new TextBox(),output=new TextBox(); readonly Label status=new Label();
    readonly ProgressBar bar=new ProgressBar(); readonly Label percent=new Label();
    readonly Button select=new Button(),save=new Button(),apply=new Button(); bool busy;
    internal PatchWindow() {
        Text="KOF XI Japanese PS2 Bugfix Patch v0.3.3 - QUICK RESET v3"; Width=840; Height=350; MinimumSize=new System.Drawing.Size(700,330); StartPosition=FormStartPosition.CenterScreen;
        var panel=new TableLayoutPanel{Dock=DockStyle.Fill,ColumnCount=2,RowCount=4,Padding=new Padding(12)};
        panel.ColumnStyles.Add(new ColumnStyle(SizeType.Percent,100));panel.ColumnStyles.Add(new ColumnStyle(SizeType.Absolute,160));
        panel.RowStyles.Add(new RowStyle(SizeType.Absolute,42));panel.RowStyles.Add(new RowStyle(SizeType.Absolute,42));panel.RowStyles.Add(new RowStyle(SizeType.Percent,100));panel.RowStyles.Add(new RowStyle(SizeType.Absolute,40));
        input.ReadOnly=output.ReadOnly=true; input.Dock=output.Dock=DockStyle.Fill;
        select.Text="Select original ISO";save.Text="Choose NEW output";apply.Text="Apply";select.Dock=save.Dock=apply.Dock=DockStyle.Fill;
        panel.Controls.Add(input,0,0);panel.Controls.Add(select,1,0);panel.Controls.Add(output,0,1);panel.Controls.Add(save,1,1);
        status.Text="Select an original Japanese ISO and a new output path. Existing files will not be overwritten.";status.Dock=DockStyle.Fill;status.AutoSize=true;
        panel.Controls.Add(status,0,2);panel.SetColumnSpan(status,2);panel.Controls.Add(apply,1,3);
        var meter=new TableLayoutPanel{Dock=DockStyle.Fill,ColumnCount=2,RowCount=1};meter.ColumnStyles.Add(new ColumnStyle(SizeType.Percent,100));meter.ColumnStyles.Add(new ColumnStyle(SizeType.Absolute,60));
        bar.Dock=DockStyle.Fill;bar.Minimum=0;bar.Maximum=100;percent.Dock=DockStyle.Fill;percent.TextAlign=System.Drawing.ContentAlignment.MiddleRight;percent.Text="0%";
        meter.Controls.Add(bar,0,0);meter.Controls.Add(percent,1,0);panel.Controls.Add(meter,0,3);Controls.Add(panel);
        select.Click+=delegate { using(var d=new OpenFileDialog{Filter="ISO image (*.iso)|*.iso",CheckFileExists=true,Multiselect=false}) if(d.ShowDialog(this)==DialogResult.OK) input.Text=d.FileName; };
        save.Click+=delegate { using(var d=new SaveFileDialog{Filter="ISO image (*.iso)|*.iso",DefaultExt="iso",AddExtension=true,OverwritePrompt=false,FileName="KOFXI-JP-v0.3.3-qr.iso"}) if(d.ShowDialog(this)==DialogResult.OK) output.Text=d.FileName; };
        apply.Click+=delegate {
            if(String.IsNullOrWhiteSpace(input.Text)||String.IsNullOrWhiteSpace(output.Text)) {status.Text="Select both paths first.";return;}
            busy=true;select.Enabled=save.Enabled=apply.Enabled=false;bar.Value=0;percent.Text="0%";
            string src=input.Text,dst=output.Text;var worker=new BackgroundWorker();worker.WorkerReportsProgress=true;
            worker.DoWork+=(sender,e)=>{e.Result=Engine.Run(src,dst,(n,msg)=>worker.ReportProgress(n,msg));};
            worker.ProgressChanged+=(sender,e)=>{bar.Value=e.ProgressPercentage;percent.Text=e.ProgressPercentage+"%";status.Text=(string)e.UserState;};
            worker.RunWorkerCompleted+=(sender,e)=>{busy=false;select.Enabled=save.Enabled=apply.Enabled=true;
                if(e.Error!=null) status.Text="FAILED: "+e.Error.Message+"\nNo success confirmed. Partial files are preserved; do not use unverified output.";
                else status.Text="SUCCESS: expected SHA-256 verified.\n"+e.Result+"\n"+Engine.OutputHash;
                worker.Dispose();};worker.RunWorkerAsync();
        };
        FormClosing+=(sender,e)=>{if(busy){e.Cancel=true;status.Text="Please wait for verification to finish before closing.";}};
    }
}
internal static class Program {
    [STAThread] static int Main(string[] args) {
        // Same engine, noninteractive verification mode; uses the bundled runtime.
        if(args.Length>0) {
            if(args.Length!=3||args[0]!="--apply") return 2;
            try { Console.WriteLine("SUCCESS: "+Engine.Run(args[1],args[2],(n,s)=>Console.WriteLine(n+"% "+s)));return 0; }
            catch(Exception e){Console.Error.WriteLine("FAILED: "+e.GetType().Name+": "+e.Message);return 1;}
        }
        Application.EnableVisualStyles();Application.SetCompatibleTextRenderingDefault(false);Application.Run(new PatchWindow());return 0;
    }
}
