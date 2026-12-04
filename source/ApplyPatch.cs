// Copyright (c) 2026 hjp7208. MIT License; see LICENSE.
// Port of the project's narrow apply.cjs semantics; immutable patch.json input.
using System;
using System.IO;
using System.Text;
using System.Linq;
using System.Collections.Generic;
using System.Security.Cryptography;
using System.Web.Script.Serialization;
using System.Windows.Forms;
using System.ComponentModel;
using System.Runtime.Versioning;
[assembly: TargetFramework(".NETFramework,Version=v4.8")]

internal static class Engine {
    internal const string InputHash="3c8b0d6e986815a747755b8fac0b33c05244b66a6aec6c6f9a0e4c6eb8b0883b";
    internal const string OutputHash="f2bc563a3bb61aeda700b0eebdb5b9a6885b28f35944bd501b9d8ec294d1ac96";
    const long IsoSize=2540208128L;
    sealed class Change { internal string Id; internal long Offset; internal byte[] Data; }
    internal static void Require(bool condition,string message) { if(!condition) throw new InvalidDataException(message); }
    static long N(Dictionary<string,object> o,string key) { return Convert.ToInt64(o[key]); }
    static string S(Dictionary<string,object> o,string key) { return (string)o[key]; }
    static string Hex(byte[] b) { return BitConverter.ToString(b).Replace("-","").ToLowerInvariant(); }
    static string Hash(byte[] b) { using(var h=SHA256.Create()) return Hex(h.ComputeHash(b)); }
    static string Hash(Stream s,Action<long> progress) {
        s.Position=0; var b=new byte[4*1024*1024];long done=0;
        using(var h=SHA256.Create()) {int n;while((n=s.Read(b,0,b.Length))>0){h.TransformBlock(b,0,n,null,0);done+=n;progress(done);}h.TransformFinalBlock(new byte[0],0,0);return Hex(h.Hash);}
    }
    static byte[] Read(Stream s,long at,int count) {
        Require(at>=0 && count>=0 && at<=s.Length-count,"Invalid source range.");
        var b=new byte[count]; s.Position=at; int done=0;
        while(done<count) { int n=s.Read(b,done,count-done); if(n==0) throw new EndOfStreamException(); done+=n; }
        return b;
    }
    static byte[] FromHex(string s) {
        Require(s.Length%2==0,"Invalid hex length."); var b=new byte[s.Length/2];
        for(int i=0;i<b.Length;i++) b[i]=Convert.ToByte(s.Substring(i*2,2),16); return b;
    }
    internal static string Run(string input,string output,Action<int,string> status) {
        int last=-1;
        Action<int,string> progress=(value,message)=>{Require(value>=last,"Progress regression.");if(value!=last){last=value;status(value,message);}};
        progress(0,"Checking paths...");
        input=Path.GetFullPath(input); output=Path.GetFullPath(output);
        Require(!String.Equals(input,output,StringComparison.OrdinalIgnoreCase),"Input and output must be different files.");
        Require(String.Equals(Path.GetExtension(output),".iso",StringComparison.OrdinalIgnoreCase),"Output must end in .iso.");
        Require(Directory.Exists(Path.GetDirectoryName(output)),"Output folder does not exist.");
        string temp=output+".building";
        foreach(string p in new[]{output,temp}) Require(!File.Exists(p)&&!Directory.Exists(p),"Existing output/temp refused: "+p);
        var json=new JavaScriptSerializer(); json.MaxJsonLength=1024*1024;
        var spec=(Dictionary<string,object>)json.DeserializeObject(File.ReadAllText(Path.Combine(AppDomain.CurrentDomain.BaseDirectory,"patch.json"),Encoding.UTF8));
        Require(N(spec,"inputSize")==IsoSize&&S(spec,"inputHash")==InputHash&&S(spec,"outputHash")==OutputHash,"Unexpected patch specification.");
        var changes=new List<Change>();
        // Hold read-only source with no sharing for writes for the full operation.
        using(var src=new FileStream(input,FileMode.Open,FileAccess.Read,FileShare.Read)) {
            Require(src.Length==IsoSize,"Wrong original ISO size. Use unpatched Japanese SLPS-25660 / VER1.03.");
            Require(Hash(src,n=>progress((int)(15*n/IsoSize),"Checking original ISO SHA-256..."))==InputHash,"Wrong original ISO SHA-256; nothing patched.");
            foreach(var item in (object[])spec["operations"]) {
                var op=(Dictionary<string,object>)item; byte[] data;
                if(op.ContainsKey("source")) {
                    data=Read(src,N(op,"source"),checked((int)N(op,"length")));
                    Require(Hash(data)==S(op,"sourceHash"),"Source record hash mismatch.");
                    foreach(var edit in (object[])op["edits"]) { var pair=(object[])edit; int p=Convert.ToInt32(pair[0]),v=Convert.ToInt32(pair[1]); Require(p>=0&&p<data.Length&&v>=0&&v<=255,"Invalid edit."); data[p]=(byte)v; }
                    byte[] insert=Read(src,N(op,"insertSource"),checked((int)N(op,"insertLength")));
                    Require(Hash(insert)==S(op,"insertHash"),"Insert record hash mismatch.");
                    int at=checked((int)N(op,"insertAt")); Require(at>=0&&at<=data.Length,"Invalid insertion offset.");
                    byte[] joined=new byte[checked(data.Length+insert.Length)];
                    Buffer.BlockCopy(data,0,joined,0,at); Buffer.BlockCopy(insert,0,joined,at,insert.Length); Buffer.BlockCopy(data,at,joined,at+insert.Length,data.Length-at); data=joined;
                    Require(Hash(data)==S(op,"afterHash"),"Transformed record hash mismatch.");
                } else data=FromHex(S(op,"hex"));
                long offset=N(op,"offset"); Require(offset>=0&&offset<=IsoSize-data.Length,"Invalid output range.");
                Require(Hash(Read(src,offset,data.Length))==S(op,"beforeHash"),"Original bytes mismatch: "+S(op,"id"));
                foreach(var c in changes) Require(offset+data.Length<=c.Offset||offset>=c.Offset+c.Data.Length,"Overlapping patch records.");
                changes.Add(new Change{Id=S(op,"id"),Offset=offset,Data=data});
            }
            Require(changes.Count==76,"Unexpected operation count.");
            progress(16,"Writing separate temporary ISO...");
            long compared=0,changed=0;
            using(var dst=new FileStream(temp,FileMode.CreateNew,FileAccess.ReadWrite,FileShare.None,4*1024*1024)) {
                src.Position=0; var copyBuffer=new byte[4*1024*1024];long copied=0;int read;
                while((read=src.Read(copyBuffer,0,copyBuffer.Length))>0){dst.Write(copyBuffer,0,read);copied+=read;progress(16+(int)(19*copied/IsoSize),"Writing separate temporary ISO...");}
                int applied=0;
                foreach(var c in changes) { dst.Position=c.Offset; dst.Write(c.Data,0,c.Data.Length); Require(Read(dst,c.Offset,c.Data.Length).SequenceEqual(c.Data),"Patch write verification failed.");progress(35+(5*++applied/changes.Count),"Applying and checking patch records..."); }
                dst.Flush(true); Require(dst.Length==IsoSize,"Output size mismatch.");
                progress(41,"Checking full allowed difference and original preservation...");
                using(var ih=SHA256.Create()) using(var oh=SHA256.Create()) {
                    for(long pos=0;pos<IsoSize;pos+=4*1024*1024) {
                        int count=(int)Math.Min(4*1024*1024,IsoSize-pos);
                        byte[] original=Read(src,pos,count),expected=(byte[])original.Clone();
                        foreach(var c in changes) { long lo=Math.Max(pos,c.Offset),hi=Math.Min(pos+count,c.Offset+c.Data.Length); if(hi>lo) Buffer.BlockCopy(c.Data,(int)(lo-c.Offset),expected,(int)(lo-pos),(int)(hi-lo)); }
                        byte[] actual=Read(dst,pos,count); Require(actual.SequenceEqual(expected),"Unexpected full-file difference at "+pos);
                        for(int i=0;i<count;i++) if(original[i]!=actual[i]) changed++;
                        ih.TransformBlock(original,0,count,null,0); oh.TransformBlock(actual,0,count,null,0); compared+=count;
                        progress(41+(int)(44*compared/IsoSize),"Checking full allowed difference and original preservation...");
                    }
                    ih.TransformFinalBlock(new byte[0],0,0); oh.TransformFinalBlock(new byte[0],0,0);
                    Require(Hex(ih.Hash)==InputHash,"Original changed during operation."); Require(Hex(oh.Hash)==OutputHash,"Output SHA-256 mismatch. Do not use temporary output.");
                }
                Require(Hash(dst,n=>progress(85+(int)(14*n/IsoSize),"Re-reading completed output SHA-256..."))==OutputHash,"Output reread hash mismatch.");
            }
            // File.Move does not overwrite an existing destination, including a race after preflight.
            File.Move(temp,output);
            progress(100,"Verified and finalized. SHA-256: "+OutputHash+"; original preserved; bytes compared: "+compared+"; changed bytes: "+changed+"; operations: "+changes.Count);
        }
        return output;
    }
}
internal sealed class PatchWindow : Form {
    readonly TextBox input=new TextBox(),output=new TextBox(); readonly Label status=new Label();
    readonly ProgressBar bar=new ProgressBar(); readonly Label percent=new Label();
    readonly Button select=new Button(),save=new Button(),apply=new Button(); bool busy;
    internal PatchWindow() {
        Text="KOF XI Japanese PS2 Bugfix Patch"; Width=840; Height=350; MinimumSize=new System.Drawing.Size(700,330); StartPosition=FormStartPosition.CenterScreen;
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
        save.Click+=delegate { using(var d=new SaveFileDialog{Filter="ISO image (*.iso)|*.iso",DefaultExt="iso",AddExtension=true,OverwritePrompt=false,FileName="KOFXI-JP-Bugfix.iso"}) if(d.ShowDialog(this)==DialogResult.OK) output.Text=d.FileName; };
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
        // Same engine, noninteractive verification mode; no helper/runtime process is launched.
        if(args.Length>0) {
            if(args.Length!=3||args[0]!="--apply") return 2;
            try { Console.WriteLine("SUCCESS: "+Engine.Run(args[1],args[2],(n,s)=>Console.WriteLine(n+"% "+s)));return 0; }
            catch(Exception e){Console.Error.WriteLine("FAILED: "+e.GetType().Name+": "+e.Message);return 1;}
        }
        Application.EnableVisualStyles();Application.SetCompatibleTextRenderingDefault(false);Application.Run(new PatchWindow());return 0;
    }
}
