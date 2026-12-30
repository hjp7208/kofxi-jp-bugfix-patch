# QR v0.3.3 · BUNDLE-NOTICE · v0.6.0-beta.1 · Windows x64 (JP)

[English](#en) · [日本語](#ja) · [简体中文](#zh-cn) · [한국어](#ko)

<a name="en"></a>

## English

This guide covers the published pre-release. Names ending in `-KO` are retained for compatibility. Earlier labels and review notes record history. Original license texts and third-party notices govern their respective components.

The independent QR v0.3.3 kit works locally with your original Japanese SLPS-25660 VER1.03 ISO. Do not share the game, BIOS, generated image or development tables. Reading from your own image does not confer rights to SNK’s code, art, sound or marks. This unofficial release does not establish permission from other rightsholders.

For a normal installation use the complete Setup ZIP and run `Play/Setup.exe`. Setup launches the editable engine separately with its bundled Node.js 26.13.0 x64. The engine receives no BIOS. The independent ZIP contains neither a second runtime nor a GUI. For manual use run the commands from `engine` with trusted Node.js, replacing the paths and choosing an unused output. Verify first. Do not use partial output.

~~~cmd
node apply.cjs --verify "input.iso"
node apply.cjs --apply "input.iso" "KOFXI-JP-v0.3.3-qr.iso"
~~~

KOF XI Online / hjp7208 selected Japanese practice, combo support, Arcade Yuri and three menu pages from ATG’s MGE PS2 v1.7. The full table is excluded. For SPR01 the v3 selection reads 851 matching indices locally from unmodified SPR00 and keeps 11 different indices across seven samples. The current lists cover 22 files and 23 including the first list. This documentation update changes no engine code or selection data.

Keep the original credits, prior and new modifications, source links, license and warranty notices. Within the grants, the integrated adaptation and selected ATG material use CC BY-NC-SA 4.0. Share noncommercially under the same terms without added restrictions or effective technological measures. MIT covers the independent driver, I/O and application code. These conditions do not relicense the separate GPL/LGPL programs.

ATG credits Vans for HIT BOX and reports permission for the adaptation. The colours and drawing order reference odabugs. Retain the PS2Native credits to Samir Nuri and exoteric33. These credits do not establish authorship of each local change. Check earlier VS contributions, R7 additions, external adaptations and game rights separately before any further distribution.

[ATG · MGE PS2 v1.7](https://github.com/ATG213/KOFXI-Mad-Gear-Edition/tree/368f8d744b3efc8d362c41ad0bb7957aed78c465) · [Vans](https://github.com/vans1belmont/kofxi-international) · [odabugs](https://github.com/odabugs) · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode.en)

`engine/NOTICE.md` · `engine/LICENSE` · `engine/LICENSE-ATG.txt` · `engine/LICENSE-MIT` · `engine/LICENSE-PS2NATIVE-MIT.txt` · `engine/NODE-LICENSE.rtf`

Historical record in the original language. Earlier filenames, release status, package counts, hashes and proposed policies apply to those revisions only.

<a name="ja"></a>

## 日本語

公開中のプレリリースの手引きです。互換性のためファイル名の `-KO` を残しています。旧版名や審査記録は当時のものです。各構成要素には元のライセンス本文と第三者の告知が適用されます。

独立した QR v0.3.3 はお手持ちの日本版 SLPS-25660 VER1.03 原本 ISO をローカルで処理します。ゲーム、BIOS、作成したイメージ、開発用テーブルを共有しないでください。原本を読み込んでも SNK のコード、画像、音声、商標の権利は得られません。この非公式版の公開は第三者からの許諾を証明しません。

通常はインストール ZIP 全体を展開して `Play/Setup.exe` を起動します。Setup は同梱の Node.js 26.13.0 x64 で編集可能なエンジンを別プロセスとして実行します。BIOS は渡しません。独立 ZIP に別のランタイムや GUI はありません。手動の場合は信頼できる Node.js を使い、`engine` でパスを置き換えて実行します。先に検証し、未使用の出力先を選び、未完成のファイルは使用しないでください。

~~~cmd
node apply.cjs --verify "input.iso"
node apply.cjs --apply "input.iso" "KOFXI-JP-v0.3.3-qr.iso"
~~~

KOF XI Online / hjp7208 は ATG の MGE PS2 v1.7 から日本版の練習、コンボ補助、アーケード仕様ユリ、メニュー3ページを選びました。元の表全体は含みません。SPR01 用 v3 は7標本の一致する851箇所を未変更の SPR00 から読み、異なる11箇所を保持します。現在の一覧は22ファイルと最初の一覧を含む23ファイルです。今回の文書改訂でエンジンや選択データは変わりません。

原著者、従来と今回の変更点、出典リンク、ライセンス、免責の表示を保持してください。許諾範囲内で統合改変部分と ATG 選択資料は CC BY-NC-SA 4.0 です。非営利で同じ条件の下で共有し、追加制限や有効な技術的制限を課さないでください。独立したドライバー、入出力、適用コードは MIT です。別の GPL/LGPL プログラムの許諾は変わりません。

ATG は HIT BOX を Vans の成果とし、改変の許可を得たと記載しています。色と描画順は odabugs を参照しています。PS2Native の Samir Nuri と exoteric33 の表記を残してください。各ローカル変更の著作者まで証明するものではありません。再配布前に初期 VS の貢献、R7 追加分、外部改変、ゲームの権利を個別に確認してください。

[ATG · MGE PS2 v1.7](https://github.com/ATG213/KOFXI-Mad-Gear-Edition/tree/368f8d744b3efc8d362c41ad0bb7957aed78c465) · [Vans](https://github.com/vans1belmont/kofxi-international) · [odabugs](https://github.com/odabugs) · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode.en)

`engine/NOTICE.md` · `engine/LICENSE` · `engine/LICENSE-ATG.txt` · `engine/LICENSE-MIT` · `engine/LICENSE-PS2NATIVE-MIT.txt` · `engine/NODE-LICENSE.rtf`

以下は原語の履歴です。以前のファイル名、公開状況、構成数、ハッシュ、方針案は当時の版に限ります。

<a name="zh-cn"></a>

## 简体中文

本文适用于已发布的预发行版。为兼容原有路径，保留文件名中的 `-KO`。旧版本名称和审核记录反映当时的情况。各组件以原始许可条款和第三方声明为准。

独立 QR v0.3.3 工具在本地处理用户自备的日版 SLPS-25660 VER1.03 原始 ISO。请勿分享游戏、BIOS、生成的镜像或开发用数据表。读取自有镜像并不授予使用 SNK 代码、美术、声音或商标的权利。此非官方版本的发布不能证明已获其他权利人的许可。

一般安装请完整解压安装包并运行 `Play/Setup.exe`。Setup 使用内置 Node.js 26.13.0 x64 单独启动可编辑的引擎，不向引擎传入 BIOS。独立 ZIP 不含另一份运行时或 GUI。手动使用时请在 `engine` 目录用可信的 Node.js 执行以下命令，替换路径并选择未占用的输出位置。先验证，不要使用未完成的文件。

~~~cmd
node apply.cjs --verify "input.iso"
node apply.cjs --apply "input.iso" "KOFXI-JP-v0.3.3-qr.iso"
~~~

KOF XI Online / hjp7208 从 ATG 的 MGE PS2 v1.7 选取日版练习、连段辅助、街机版尤莉和三页菜单所需内容，不含完整原表。SPR01 的 v3 方案从未修改的 SPR00 本地读取七个样本中相同的 851 个索引，保留 11 个不同索引。当前清单覆盖 22 个文件，计入第一份清单后为 23 个。本次文档更新未改变引擎代码和选取数据。

保留原作者署名、历次及本次修改说明、来源链接、许可和免责声明。在授权范围内，整合改编部分和选用的 ATG 资料适用 CC BY-NC-SA 4.0。仅限非商业用途，以相同条件共享，不附加限制或有效技术措施。独立驱动、输入输出及应用代码适用 MIT。这不改变独立 GPL/LGPL 程序的许可。

据 ATG 记载，HIT BOX 来自 Vans 并获改编许可。颜色和绘制顺序参考 odabugs。请保留 PS2Native 的 Samir Nuri 和 exoteric33 署名。署名并不能证明每项本地修改的作者。再次分发前请分别核实早期 VS 贡献、R7 增补、外部改编及游戏权利。

[ATG · MGE PS2 v1.7](https://github.com/ATG213/KOFXI-Mad-Gear-Edition/tree/368f8d744b3efc8d362c41ad0bb7957aed78c465) · [Vans](https://github.com/vans1belmont/kofxi-international) · [odabugs](https://github.com/odabugs) · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode.en)

`engine/NOTICE.md` · `engine/LICENSE` · `engine/LICENSE-ATG.txt` · `engine/LICENSE-MIT` · `engine/LICENSE-PS2NATIVE-MIT.txt` · `engine/NODE-LICENSE.rtf`

下方保留原文历史记录。旧文件名、发布状态、文件数、哈希值和政策草案仅对应当时的版本。

<a name="ko"></a>

## 한국어

현재 공개된 사전판 안내입니다. 호환성을 위해 파일명의 `-KO`를 유지합니다. 과거 판본명과 검토 기록은 당시 이력입니다. 각 구성 요소에는 해당 라이선스 원문과 제삼자 고지가 적용됩니다.

독립 QR v0.3.3 도구는 사용자가 보유한 일본판 SLPS-25660 VER1.03 원본 ISO를 로컬에서 처리합니다. 게임·BIOS·생성 이미지·개발용 표를 공유하지 마세요. 원본을 읽는 것으로 SNK 코드·그래픽·음향·상표에 대한 권리를 얻지는 않습니다. 비공식 사전판 공개가 다른 권리자의 허가를 입증하지 않습니다.

일반 설치는 설치 ZIP 전체를 풀고 `Play/Setup.exe`를 실행하세요. Setup은 내장 Node.js 26.13.0 x64로 편집 가능한 엔진을 별도 실행하며 BIOS는 전달하지 않습니다. 독립 ZIP에는 별도 런타임이나 GUI가 없습니다. 수동 사용 시 신뢰할 수 있는 Node.js로 `engine`에서 경로를 바꿔 실행하세요. 먼저 검증하고 새 출력 위치를 고르세요. 미완성 파일은 사용하지 마세요.

~~~cmd
node apply.cjs --verify "input.iso"
node apply.cjs --apply "input.iso" "KOFXI-JP-v0.3.3-qr.iso"
~~~

KOF XI Online / hjp7208은 ATG의 MGE PS2 v1.7에서 일본판 연습·콤보 보조·아케이드 유리와 메뉴 3페이지에 필요한 부분을 선별했습니다. 전체 표는 제외합니다. SPR01용 v3은 7개 표본의 일치 인덱스 851개를 변경 전 SPR00에서 로컬로 읽고 다른 11개는 유지합니다. 현행 목록은 22개 파일, 첫 목록까지 포함하면 23개입니다. 문서 개정으로 엔진이나 선별 데이터는 바뀌지 않습니다.

원저자와 이전·신규 변경 사항, 출처 링크, 라이선스와 면책 고지를 유지하세요. 허가 범위 안에서 통합 개작 부분과 선별 ATG 자료는 CC BY-NC-SA 4.0입니다. 비상업적으로 동일 조건으로 공유하고 추가 제한이나 기술적 잠금을 부과하지 마세요. 독립 실행부·입출력·적용 코드는 MIT입니다. 별도 GPL/LGPL 프로그램의 허가는 변경되지 않습니다.

ATG는 HIT BOX의 원 기여자로 Vans를 표시하고 개작 허가를 기재했습니다. 색과 표시 순서는 odabugs를 참고했습니다. PS2Native의 Samir Nuri와 exoteric33 기여 표시를 유지하세요. 이 고지만으로 개별 로컬 변경의 작성자가 확정되지는 않습니다. 재배포 전 초기 VS 기여·R7 추가분·외부 개작·게임 권리를 따로 확인하세요.

[ATG · MGE PS2 v1.7](https://github.com/ATG213/KOFXI-Mad-Gear-Edition/tree/368f8d744b3efc8d362c41ad0bb7957aed78c465) · [Vans](https://github.com/vans1belmont/kofxi-international) · [odabugs](https://github.com/odabugs) · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode.en)

`engine/NOTICE.md` · `engine/LICENSE` · `engine/LICENSE-ATG.txt` · `engine/LICENSE-MIT` · `engine/LICENSE-PS2NATIVE-MIT.txt` · `engine/NODE-LICENSE.rtf`

아래는 원문 이력입니다. 과거 파일명·공개 상태·구성 수량·해시·정책 초안은 당시 판본에만 해당합니다.

---

## Archive / QR v0.3.3 · BUNDLE-NOTICE

# KOF XI Online v0.6.0-beta.1 · QR v0.3.3 · Pre-release candidate, not published

Only package notices and their manifests changed for beta.1. The engine, 851 local references, 11 unequal indices and upstream grants remain unchanged. HOLD.md records the current status. Earlier package labels and file counts below are historical. The current manifest covers 22 files and INCLUDED.sha256 covers 23.

# P086 SPR01 local references · 2026-12-27

KOF XI Online / hjp7208 adapted the Japanese menu reconstruction. Version 3 of selective.json replaces 851 supplied indices with offset and length references into the user's unmodified SPR00, preserving 11 unequal direct indices in the seven samples. No upstream license change. The integrated adaptation retains CC BY-NC-SA 4.0 within applicable grants. See engine/NOTICE.md and engine/LICENSE-ATG.txt. The original game is not licensed by these grants.

The following note describes the earlier subset. For this revision the pinned SHA256SUMS.txt lists 22 supplied files, INCLUDED.sha256 lists those and SHA256SUMS.txt. The earlier 30-file list and old selection are not supplied. The editable engine is here. The assembly directory contains revision tools, not game data. No standalone GUI or second Node is needed.


# Independent P086 subset · 2026-12-27

This folder contains the editable engine and selected adaptation data used by Setup. Keep the files, history, attribution, warranty disclaimers and links in engine/NOTICE.md, engine/CHARACTERS.md, PROVENANCE-KO.md and the accompanying licenses. HOLD.md describes internal review status. VALIDATION.md records the reference identities.

- KOF XI Online / hjp7208. The 2026-12-27 packaging change selects the CLI path, omits the standalone GUI, its sources and duplicate Node binary, and does not edit engine files or data. Earlier references to patch.json or bundled tools concern earlier or complete packages. The 30-entry SHA256SUMS.txt is the unchanged upstream reference required by Setup. INCLUDED.sha256 describes this subset except itself.
- apply.cjs, io.cjs and mit-ops.cjs retain MIT terms (engine/LICENSE-MIT). Preserve PS2Native credits to Samir Nuri and exoteric33 (engine/LICENSE-PS2NATIVE-MIT.txt).
- [ATG, KOF XI Mad Gear Edition](https://github.com/ATG213/KOFXI-Mad-Gear-Edition), PS2 v1.7, including the Vans HIT BOX and odabugs credits described in engine/NOTICE.md. Selection and adaptation for Japanese practice, combo, Arcade Yuri and three menu pages by KOF XI Online / hjp7208. See engine/LICENSE, engine/LICENSE-ATG.txt and [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode.en). Within applicable grants, preserve attribution, source, changes and notices, share noncommercially under the same license, and impose no additional restrictions or effective technological measures. No endorsement or game rights are implied.
- The independent engine can be used with Node.js 26.13.0 under its own terms (engine/NODE-LICENSE.rtf). The installer uses a separate process with apply.cjs --apply <input> <new-output> from engine. No BIOS input to that process. Never distribute the generated game image. No Microsoft CRT acceptance is required to access these files. CRT terms apply only to the five identified DLLs. CC adaptation terms do not govern the separate GPL/LGPL programs.
