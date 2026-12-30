# QR v0.3.3 · VALIDATION · v0.6.0-beta.1 · Windows x64 (JP)

[English](#en) · [日本語](#ja) · [简体中文](#zh-cn) · [한국어](#ko)

<a name="en"></a>

## English

This guide covers the published pre-release. Names ending in `-KO` are retained for compatibility. Earlier labels and review notes record history. Original license texts and third-party notices govern their respective components.

The independent QR v0.3.3 kit works locally with your original Japanese SLPS-25660 VER1.03 ISO. Do not share the game, BIOS, generated image or development tables. Reading from your own image does not confer rights to SNK’s code, art, sound or marks. This unofficial release does not establish permission from other rightsholders.

KOF XI Online / hjp7208 selected Japanese practice, combo support, Arcade Yuri and three menu pages from ATG’s MGE PS2 v1.7. The full table is excluded. For SPR01 the v3 selection reads 851 matching indices locally from unmodified SPR00 and keeps 11 different indices across seven samples. The current lists cover 22 files and 23 including the first list. This documentation update changes no engine code or selection data.

The Japanese image check, local range comparisons, reconstructed patch, output ISO and ELF checks are distinct. Creation reads the output back without launching the game. The recipe retains 6,884 literal bytes. The table below identifies the inputs and results by SHA-256. The historical selection hash and replacement counts below predate the 851 local references. File integrity does not authenticate a publisher.

962 operations · 364934 changed bytes · 2540208128 bytes

- SLPS-25660 VER1.03 SHA-256 3c8b0d6e986815a747755b8fac0b33c05244b66a6aec6c6f9a0e4c6eb8b0883b
- ATG PS2 v1.7 (reference) SHA-256 df495c16bf73bd4fdc241db16fb130d28f35e91efc120cda6bc107b92290afac
- recipe.json SHA-256 805f3433ba7c27a800b1d20d8e274cd3431d43dd18de05c34d520e47b106e616
- QR v0.3.3 patch SHA-256 38ef2510e6a5001f59770bfac67cef97a4deb2c67c47253d1223862d9549a97d
- QR ISO SHA-256 61ee07c2e43b9fa9c31a6c922f4edba3fe486f0cc41ea6acc03322aa20cfe6c8
- ELF SHA-256 be4fe2d704e9503f66dcffafbac8a482fc3247ad1d565dac480c00a14b6e0c51
- selective.json v3 SHA-256 d809aeab6ad628b0954053b67f7971f218974f483f2a2cdcfdbb4eb6df9d4a5e

Historical record in the original language. Earlier filenames, release status, package counts, hashes and proposed policies apply to those revisions only.

<a name="ja"></a>

## 日本語

公開中のプレリリースの手引きです。互換性のためファイル名の `-KO` を残しています。旧版名や審査記録は当時のものです。各構成要素には元のライセンス本文と第三者の告知が適用されます。

独立した QR v0.3.3 はお手持ちの日本版 SLPS-25660 VER1.03 原本 ISO をローカルで処理します。ゲーム、BIOS、作成したイメージ、開発用テーブルを共有しないでください。原本を読み込んでも SNK のコード、画像、音声、商標の権利は得られません。この非公式版の公開は第三者からの許諾を証明しません。

KOF XI Online / hjp7208 は ATG の MGE PS2 v1.7 から日本版の練習、コンボ補助、アーケード仕様ユリ、メニュー3ページを選びました。元の表全体は含みません。SPR01 用 v3 は7標本の一致する851箇所を未変更の SPR00 から読み、異なる11箇所を保持します。現在の一覧は22ファイルと最初の一覧を含む23ファイルです。今回の文書改訂でエンジンや選択データは変わりません。

日本版の入力、ローカル範囲、再構築したパッチ、出力 ISO と ELF を個別に検査します。作成時は出力を再読込し、ゲームを起動しません。レシピに直接残るのは6,884バイトです。下表は入出力の SHA-256 です。旧選択ハッシュと置換数は851箇所をローカル参照にする前のものです。整合性は発行者の証明ではありません。

962 operations · 364934 changed bytes · 2540208128 bytes

- SLPS-25660 VER1.03 SHA-256 3c8b0d6e986815a747755b8fac0b33c05244b66a6aec6c6f9a0e4c6eb8b0883b
- ATG PS2 v1.7 (reference) SHA-256 df495c16bf73bd4fdc241db16fb130d28f35e91efc120cda6bc107b92290afac
- recipe.json SHA-256 805f3433ba7c27a800b1d20d8e274cd3431d43dd18de05c34d520e47b106e616
- QR v0.3.3 patch SHA-256 38ef2510e6a5001f59770bfac67cef97a4deb2c67c47253d1223862d9549a97d
- QR ISO SHA-256 61ee07c2e43b9fa9c31a6c922f4edba3fe486f0cc41ea6acc03322aa20cfe6c8
- ELF SHA-256 be4fe2d704e9503f66dcffafbac8a482fc3247ad1d565dac480c00a14b6e0c51
- selective.json v3 SHA-256 d809aeab6ad628b0954053b67f7971f218974f483f2a2cdcfdbb4eb6df9d4a5e

以下は原語の履歴です。以前のファイル名、公開状況、構成数、ハッシュ、方針案は当時の版に限ります。

<a name="zh-cn"></a>

## 简体中文

本文适用于已发布的预发行版。为兼容原有路径，保留文件名中的 `-KO`。旧版本名称和审核记录反映当时的情况。各组件以原始许可条款和第三方声明为准。

独立 QR v0.3.3 工具在本地处理用户自备的日版 SLPS-25660 VER1.03 原始 ISO。请勿分享游戏、BIOS、生成的镜像或开发用数据表。读取自有镜像并不授予使用 SNK 代码、美术、声音或商标的权利。此非官方版本的发布不能证明已获其他权利人的许可。

KOF XI Online / hjp7208 从 ATG 的 MGE PS2 v1.7 选取日版练习、连段辅助、街机版尤莉和三页菜单所需内容，不含完整原表。SPR01 的 v3 方案从未修改的 SPR00 本地读取七个样本中相同的 851 个索引，保留 11 个不同索引。当前清单覆盖 22 个文件，计入第一份清单后为 23 个。本次文档更新未改变引擎代码和选取数据。

分别检查日版输入、本地区间、重建补丁、输出 ISO 和 ELF。生成后回读输出，不启动游戏。配方保留 6,884 个直接字节。下表列出输入输出的 SHA-256。历史选取哈希和替换数对应改为 851 处本地引用之前的版本。文件完整性不能证明发布者身份。

962 operations · 364934 changed bytes · 2540208128 bytes

- SLPS-25660 VER1.03 SHA-256 3c8b0d6e986815a747755b8fac0b33c05244b66a6aec6c6f9a0e4c6eb8b0883b
- ATG PS2 v1.7 (reference) SHA-256 df495c16bf73bd4fdc241db16fb130d28f35e91efc120cda6bc107b92290afac
- recipe.json SHA-256 805f3433ba7c27a800b1d20d8e274cd3431d43dd18de05c34d520e47b106e616
- QR v0.3.3 patch SHA-256 38ef2510e6a5001f59770bfac67cef97a4deb2c67c47253d1223862d9549a97d
- QR ISO SHA-256 61ee07c2e43b9fa9c31a6c922f4edba3fe486f0cc41ea6acc03322aa20cfe6c8
- ELF SHA-256 be4fe2d704e9503f66dcffafbac8a482fc3247ad1d565dac480c00a14b6e0c51
- selective.json v3 SHA-256 d809aeab6ad628b0954053b67f7971f218974f483f2a2cdcfdbb4eb6df9d4a5e

下方保留原文历史记录。旧文件名、发布状态、文件数、哈希值和政策草案仅对应当时的版本。

<a name="ko"></a>

## 한국어

현재 공개된 사전판 안내입니다. 호환성을 위해 파일명의 `-KO`를 유지합니다. 과거 판본명과 검토 기록은 당시 이력입니다. 각 구성 요소에는 해당 라이선스 원문과 제삼자 고지가 적용됩니다.

독립 QR v0.3.3 도구는 사용자가 보유한 일본판 SLPS-25660 VER1.03 원본 ISO를 로컬에서 처리합니다. 게임·BIOS·생성 이미지·개발용 표를 공유하지 마세요. 원본을 읽는 것으로 SNK 코드·그래픽·음향·상표에 대한 권리를 얻지는 않습니다. 비공식 사전판 공개가 다른 권리자의 허가를 입증하지 않습니다.

KOF XI Online / hjp7208은 ATG의 MGE PS2 v1.7에서 일본판 연습·콤보 보조·아케이드 유리와 메뉴 3페이지에 필요한 부분을 선별했습니다. 전체 표는 제외합니다. SPR01용 v3은 7개 표본의 일치 인덱스 851개를 변경 전 SPR00에서 로컬로 읽고 다른 11개는 유지합니다. 현행 목록은 22개 파일, 첫 목록까지 포함하면 23개입니다. 문서 개정으로 엔진이나 선별 데이터는 바뀌지 않습니다.

일본판 입력, 로컬 범위, 재구성 패치, 출력 ISO와 ELF를 각각 검사합니다. 생성 시 출력 파일을 다시 읽으며 게임은 실행하지 않습니다. 명세에는 직접 6,884바이트가 남습니다. 아래 표는 입력과 결과의 SHA-256입니다. 과거 선별 해시와 대체 수량은 851곳의 로컬 참조 전환 전 이력입니다. 무결성이 게시자를 입증하지는 않습니다.

962 operations · 364934 changed bytes · 2540208128 bytes

- SLPS-25660 VER1.03 SHA-256 3c8b0d6e986815a747755b8fac0b33c05244b66a6aec6c6f9a0e4c6eb8b0883b
- ATG PS2 v1.7 (reference) SHA-256 df495c16bf73bd4fdc241db16fb130d28f35e91efc120cda6bc107b92290afac
- recipe.json SHA-256 805f3433ba7c27a800b1d20d8e274cd3431d43dd18de05c34d520e47b106e616
- QR v0.3.3 patch SHA-256 38ef2510e6a5001f59770bfac67cef97a4deb2c67c47253d1223862d9549a97d
- QR ISO SHA-256 61ee07c2e43b9fa9c31a6c922f4edba3fe486f0cc41ea6acc03322aa20cfe6c8
- ELF SHA-256 be4fe2d704e9503f66dcffafbac8a482fc3247ad1d565dac480c00a14b6e0c51
- selective.json v3 SHA-256 d809aeab6ad628b0954053b67f7971f218974f483f2a2cdcfdbb4eb6df9d4a5e

아래는 원문 이력입니다. 과거 파일명·공개 상태·구성 수량·해시·정책 초안은 당시 판본에만 해당합니다.

---

## Archive / QR v0.3.3 · VALIDATION

﻿# v0.3.3 reference identities

962 operations, 364934 changed bytes, 2540208128 image bytes. SHA-256, in order.

- Japanese input 3c8b0d6e986815a747755b8fac0b33c05244b66a6aec6c6f9a0e4c6eb8b0883b
- ATG PS2 v1.7 reference used during development only df495c16bf73bd4fdc241db16fb130d28f35e91efc120cda6bc107b92290afac
- New recipe 805f3433ba7c27a800b1d20d8e274cd3431d43dd18de05c34d520e47b106e616
- Reconstructed patch 38ef2510e6a5001f59770bfac67cef97a4deb2c67c47253d1223862d9549a97d
- Output ISO 61ee07c2e43b9fa9c31a6c922f4edba3fe486f0cc41ea6acc03322aa20cfe6c8
- Output ELF be4fe2d704e9503f66dcffafbac8a482fc3247ad1d565dac480c00a14b6e0c51

P0-7 lineage. The earlier revision derives 15 original bytes, 93 ATG-based bytes and 155 calculated bytes. This revision sources 29 more from nine original words. Six reconstructed links span 36 differing bytes. Two overlap the original references, so only 34 additional bytes use symbolic generation. 7210 - 263 - 29 - 34 = 6884 literal bytes. The formulas establish technical correspondence only.

Node.js v26.13.0 x64 runs the local engine. The version-matched installer license text is in engine/NODE-LICENSE.rtf. File hashes verify integrity relative to this build, not publisher identity.

## P0-8 selection

Runtime inputs are the original Japanese image and the included files only. The full table is excluded. selective.json SHA-256 4a7baf9e4f1ad80071fcf047c2ac923948422e5d585c8fab18beab0a6edf04ca.

871 operations have 12905 lookups of 12825 distinct source locations. Only 12821 differing bytes are represented as replacements. SPR00, SPR01 and SPR02 use 109 spans covering 10819 bytes after decompression and 7756 replacement bytes. Unchanged positions and original comparison bytes are read locally. The 6884 literal bytes in the main recipe are counted separately. The driver checks the Japanese input, selected data file, original and changed range hashes, recipe, reconstructed patch and resulting ISO and ELF. Creation also reads the written image back before reporting success. No game is launched.
