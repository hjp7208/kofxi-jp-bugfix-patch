# KOF XI Japanese PS2 Bugfix Patch v0.3.3 · QUICK RESET v3

[Download KOFXI-JP-Bugfix-Patch-v0.3.3-Win64.zip](https://github.com/hjp7208/kofxi-jp-bugfix-patch/releases/download/v0.3.3/KOFXI-JP-Bugfix-Patch-v0.3.3-Win64.zip) · [v0.3.2 history and 19 fixes](legacy-v0.3.2/README.md)

## English

This standalone patch produces the same game image as the QR edition used in [KOF XI Online](https://github.com/hjp7208/kofxi-online/releases/tag/v0.6.0-beta.1). It includes QUICK RESET v3, practice and input display changes, Arcade Yuri and TEAM VS rematch fixes. Both players choosing REMATCH reuses the last confirmed order, including changes made in ORDER SELECT.

1. No Node.js installation is needed. Extract the entire ZIP to a new local folder on Windows x64 (.NET Framework 4.8). Keep at least 3 GB free.
2. Run **Apply-Patch.exe** and select your own unmodified Japanese PS2 ISO (SLPS-25660 VER1.03). Start from the original even when upgrading from v0.3.2.
3. Choose a new local ISO filename and click **Apply**. Wait for the success message. Discard incomplete output on error. If your QR image already matches the output hash below, skip patching.

## 日本語

オンライン対戦用 QR 版と同じ ISO を作成する単体パッチです。QUICK RESET v3、練習モードと入力表示の変更、アーケード仕様のユリ、TEAM VS の再戦修正を含みます。両者が REMATCH を選ぶと、ORDER SELECT で変更した順番も含め、直前の確定オーダーを使います。

1. Windows x64（.NET Framework 4.8）用です。Node.js のインストールは不要です。空き容量を 3 GB 以上確保して ZIP 全体を新しいフォルダーに展開します。
2. **Apply-Patch.exe** を実行し、所有する日本版 PS2 の未変更 ISO（SLPS-25660 VER1.03）を選びます。v0.3.2 からの更新にも原本が必要です。
3. 新しい保存先を指定して **Apply** を押し、成功表示を待ちます。失敗時の出力は使用しないでください。下記の出力ハッシュと一致する場合は再適用不要です。

## 한국어

온라인 대전용 QR 판과 동일한 ISO를 만드는 독립 패치입니다. QUICK RESET v3, 연습 모드와 입력 표시 변경, 아케이드 사양 유리, TEAM VS 재대전 수정을 포함합니다. 양쪽이 REMATCH를 선택하면 ORDER SELECT에서 변경한 순서까지 반영해 마지막으로 확정한 오더를 사용합니다.

1. Windows x64(.NET Framework 4.8)용입니다. Node.js 설치는 필요 없습니다. 여유 공간 3GB 이상을 확보한 뒤 새 로컬 폴더에 ZIP 전체를 풉니다.
2. **Apply-Patch.exe**를 실행해 직접 보유한 일본판 PS2 원본 ISO(SLPS-25660 VER1.03)를 선택합니다. v0.3.2 사용자도 원본부터 적용하세요.
3. 새 ISO 파일명을 지정한 뒤 **Apply**를 누르고 성공 메시지를 확인합니다. 실패한 출력은 사용하지 마세요. 기존 QR의 SHA-256이 아래 출력값과 같으면 다시 적용할 필요가 없습니다.

## Downloads

Use **KOFXI-JP-Bugfix-Patch-v0.3.3-Win64.zip** for the desktop app. The earlier KOFXI-JP-Bugfix-Patch.zip is the optional command-line package and requires Node.js. GitHub source archives do not contain compiled executables.

To rebuild from the current repository main branch with .NET Framework 4.8 and the official Node.js 26.13.0 x64 binary, run `.\source\build.ps1 -Destination ..\Win64 -NodePath C:\Tools\node.exe` in PowerShell. Use a new destination outside the checkout.

## Command line · コマンド · 명령줄

~~~powershell
 .\runtime\node.exe .\QR-P086\engine\apply.cjs --verify "C:\Games\original.iso"
 .\runtime\node.exe .\QR-P086\engine\apply.cjs --apply "C:\Games\original.iso" "C:\Games\KOFXI-JP-v0.3.3-qr.iso"
~~~

| SHA-256 | Value |
| --- | --- |
| Original | 3c8b0d6e986815a747755b8fac0b33c05244b66a6aec6c6f9a0e4c6eb8b0883b |
| QR v0.3.3 | 61ee07c2e43b9fa9c31a6c922f4edba3fe486f0cc41ea6acc03322aa20cfe6c8 |

## Source and credits · 出典 · 출처

Unofficial, noncommercial patch only. The Win64 ZIP bundles [Node.js 26.13.0 x64](QR-P086/engine/NODE-LICENSE.rtf) in runtime/. Keep the entire folder together. No game, BIOS or online launcher is included. Do not distribute generated images. The editable QR-P086 folder is unchanged from the linked online pre-release. Setup and beta references inside it describe that package. The standalone Windows application and this guide are new (MIT, [LICENSE](LICENSE)).

See [bundle credits](QR-P086/BUNDLE-NOTICE.md), [engine notices](QR-P086/engine/NOTICE.md), [provenance](QR-P086/PROVENANCE-KO.md) and [validation](QR-P086/VALIDATION.md). Credit to ATG for KOF XI Mad Gear Edition PS2 v1.7, Vans, odabugs and PS2Native contributors Samir Nuri and exoteric33. The integrated adaptation uses [CC BY-NC-SA 4.0](QR-P086/engine/LICENSE-ATG.txt) within the applicable grants. Keep attribution, source, licenses and changes. The independent driver and I/O code retain [MIT](QR-P086/engine/LICENSE-MIT). No rights to the game are granted.
