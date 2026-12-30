# QR v0.3.3 · engine/CHARACTERS · v0.6.0-beta.1 · Windows x64 (JP)

[English](#en) · [日本語](#ja) · [简体中文](#zh-cn) · [한국어](#ko)

<a name="en"></a>

## English

This guide covers the published pre-release. Names ending in `-KO` are retained for compatibility. Earlier labels and review notes record history. Original license texts and third-party notices govern their respective components.

KOF XI Online / hjp7208 mapped 18 US PS2Native R6 fixes and the R7 first-hit correction to the Japanese layout. Mr. Big’s far C shares one list for both swings. P2-05a tracks the first separately. The 19 items touch 48 direct bytes. P4-06 relocates EX Kyo data from the user’s original after checking slots, changing 104 more positions for 152 across seven UNI files. Arcade Yuri is separate.

| ID | Character / change | PLA2 | patch_arcade.py | B |
|---|---|---|---|---|
| P1-01 | Hotaru 3C remove jump preparation 185 | 002D.UNI | 17,18,19,20 | 4 |
| P2-01 | Tung far D clear early class bit | 002E.UNI | 51 | 1 |
| P2-02 | Geese far D clear early class bit | 002C.UNI | 52 | 1 |
| P2-03 | Robert 5E clear early class bit | 002A.UNI | 53 | 1 |
| P2-04 | Robert j.E clear both early bits | 002A.UNI | 54 | 2 |
| P2-05 | Mr. Big far C second hit reselect class | 002B.UNI | 64,65,66,67 | 6 |
| P2-05a | Mr. Big far C first hit retain 35 | 002B.UNI | 70 | 1 |
| P3-01 | EX Kyo j.2C shift 01→00 | 002F.UNI | 74 | 1 |
| P4-01 | Tung backstep lower box Y/height | 002E.UNI | 31,32 | 2 |
| P4-02 | Geese 2B last recovery mask | 002C.UNI | 29 | 1 |
| P4-03 | Geese Quick Shift entry mask | 002C.UNI | 30 | 1 |
| P4-04 | Robert walk restore two masks | 002A.UNI | 27,28 | 2 |
| P4-05 | Robert forward recovery mask | 002A.UNI | 38 | 3 |
| P4-06 | EX Kyo forward recovery torso slot 54 | 002F.UNI | 77-118 | 4 |
| P4-07 | Hotaru 2A two masks 0F→07 | 002D.UNI | 22,23 | 2 |
| P5-01 | Tung guard cancel active mask | 002E.UNI | 39 | 1 |
| P5-02 | Robert guard cancel startup/active masks | 002A.UNI | 40,41 | 5 |
| P5-03 | Mai guard cancel startup/active masks | 0029.UNI | 42,43 | 8 |
| P5-04 | EX Kyo j.E two masks 03→07 exclude 0C | 002F.UNI | 25,26 | 2 |

ATG credits Vans for HIT BOX and reports permission for the adaptation. The colours and drawing order reference odabugs. Retain the PS2Native credits to Samir Nuri and exoteric33. These credits do not establish authorship of each local change. Check earlier VS contributions, R7 additions, external adaptations and game rights separately before any further distribution.

Keep the original credits, prior and new modifications, source links, license and warranty notices. Within the grants, the integrated adaptation and selected ATG material use CC BY-NC-SA 4.0. Share noncommercially under the same terms without added restrictions or effective technological measures. MIT covers the independent driver, I/O and application code. These conditions do not relicense the separate GPL/LGPL programs.

[ATG · MGE PS2 v1.7](https://github.com/ATG213/KOFXI-Mad-Gear-Edition/tree/368f8d744b3efc8d362c41ad0bb7957aed78c465) · [Vans](https://github.com/vans1belmont/kofxi-international) · [odabugs](https://github.com/odabugs) · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode.en)

`engine/NOTICE.md` · `engine/LICENSE` · `engine/LICENSE-ATG.txt` · `engine/LICENSE-MIT` · `engine/LICENSE-PS2NATIVE-MIT.txt` · `engine/NODE-LICENSE.rtf`

Historical record in the original language. Earlier filenames, release status, package counts, hashes and proposed policies apply to those revisions only.

<a name="ja"></a>

## 日本語

公開中のプレリリースの手引きです。互換性のためファイル名の `-KO` を残しています。旧版名や審査記録は当時のものです。各構成要素には元のライセンス本文と第三者の告知が適用されます。

KOF XI Online / hjp7208 は北米 PS2Native R6 の18件と R7 の初段修正を日本版に移植しました。ミスター・ビッグの遠距離 C は両段が同じリストを使用し、初段を P2-05a で区別します。19件で直接48バイトです。P4-06 はスロット確認後に原本から EX 京のデータを再配置し、さらに104箇所、計7つの UNI で152箇所が変わります。アーケード仕様ユリは別です。

| ID | キャラクター・変更 | PLA2 | patch_arcade.py | B |
|---|---|---|---|---|
| P1-01 | ほたる 3C 跳躍準備を除去 185 | 002D.UNI | 17,18,19,20 | 4 |
| P2-01 | タン 遠D 早期分類ビット除去 | 002E.UNI | 51 | 1 |
| P2-02 | ギース 遠D 早期分類ビット除去 | 002C.UNI | 52 | 1 |
| P2-03 | ロバート 5E 早期分類ビット除去 | 002A.UNI | 53 | 1 |
| P2-04 | ロバート j.E 早期分類2枠除去 | 002A.UNI | 54 | 2 |
| P2-05 | ビッグ 遠C 二段目分類再選択 | 002B.UNI | 64,65,66,67 | 6 |
| P2-05a | ビッグ 遠C 初段35維持 | 002B.UNI | 70 | 1 |
| P3-01 | EX京 j.2C シフト01→00 | 002F.UNI | 74 | 1 |
| P4-01 | タン 後退下部判定Yと高さ | 002E.UNI | 31,32 | 2 |
| P4-02 | ギース 2B 硬直最終マスク | 002C.UNI | 29 | 1 |
| P4-03 | ギース クイックシフト進入マスク | 002C.UNI | 30 | 1 |
| P4-04 | ロバート 前歩き2箇所復元 | 002A.UNI | 27,28 | 2 |
| P4-05 | ロバート 前方受身マスク | 002A.UNI | 38 | 3 |
| P4-06 | EX京 前方受身胴体54 | 002F.UNI | 77-118 | 4 |
| P4-07 | ほたる 2A 二枠0F→07 | 002D.UNI | 22,23 | 2 |
| P5-01 | タン ガードキャンセル発動中 | 002E.UNI | 39 | 1 |
| P5-02 | ロバート ガードキャンセル発生前と発動中 | 002A.UNI | 40,41 | 5 |
| P5-03 | 舞 ガードキャンセル発生前と発動中 | 0029.UNI | 42,43 | 8 |
| P5-04 | EX京 j.E 二枠03→07で0C除外 | 002F.UNI | 25,26 | 2 |

ATG は HIT BOX を Vans の成果とし、改変の許可を得たと記載しています。色と描画順は odabugs を参照しています。PS2Native の Samir Nuri と exoteric33 の表記を残してください。各ローカル変更の著作者まで証明するものではありません。再配布前に初期 VS の貢献、R7 追加分、外部改変、ゲームの権利を個別に確認してください。

原著者、従来と今回の変更点、出典リンク、ライセンス、免責の表示を保持してください。許諾範囲内で統合改変部分と ATG 選択資料は CC BY-NC-SA 4.0 です。非営利で同じ条件の下で共有し、追加制限や有効な技術的制限を課さないでください。独立したドライバー、入出力、適用コードは MIT です。別の GPL/LGPL プログラムの許諾は変わりません。

[ATG · MGE PS2 v1.7](https://github.com/ATG213/KOFXI-Mad-Gear-Edition/tree/368f8d744b3efc8d362c41ad0bb7957aed78c465) · [Vans](https://github.com/vans1belmont/kofxi-international) · [odabugs](https://github.com/odabugs) · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode.en)

`engine/NOTICE.md` · `engine/LICENSE` · `engine/LICENSE-ATG.txt` · `engine/LICENSE-MIT` · `engine/LICENSE-PS2NATIVE-MIT.txt` · `engine/NODE-LICENSE.rtf`

以下は原語の履歴です。以前のファイル名、公開状況、構成数、ハッシュ、方針案は当時の版に限ります。

<a name="zh-cn"></a>

## 简体中文

本文适用于已发布的预发行版。为兼容原有路径，保留文件名中的 `-KO`。旧版本名称和审核记录反映当时的情况。各组件以原始许可条款和第三方声明为准。

KOF XI Online / hjp7208 将美版 PS2Native R6 的 18 项修正及 R7 的首击修正移至日版。大先生远 C 的两击共用一个列表，P2-05a 单独标记第一击。19 项直接修改 48 字节。P4-06 检查槽位后从用户原盘重新定位 EX 京的数据，另有 104 处差异，七个 UNI 文件共 152 处。街机版尤莉另计。

| ID | 角色及修改 | PLA2 | patch_arcade.py | B |
|---|---|---|---|---|
| P1-01 | 萤 3C 移除跳跃准备185 | 002D.UNI | 17,18,19,20 | 4 |
| P2-01 | 唐福禄 远D 清除提前分类位 | 002E.UNI | 51 | 1 |
| P2-02 | 吉斯 远D 清除提前分类位 | 002C.UNI | 52 | 1 |
| P2-03 | 罗伯特 5E 清除提前分类位 | 002A.UNI | 53 | 1 |
| P2-04 | 罗伯特 j.E 清除两处提前分类位 | 002A.UNI | 54 | 2 |
| P2-05 | 大先生 远C 第二击重选分类 | 002B.UNI | 64,65,66,67 | 6 |
| P2-05a | 大先生 远C 第一击保留35 | 002B.UNI | 70 | 1 |
| P3-01 | EX京 j.2C 换人01→00 | 002F.UNI | 74 | 1 |
| P4-01 | 唐福禄 后撤下框Y和高度 | 002E.UNI | 31,32 | 2 |
| P4-02 | 吉斯 2B 收招末帧掩码 | 002C.UNI | 29 | 1 |
| P4-03 | 吉斯 快速换人入场掩码 | 002C.UNI | 30 | 1 |
| P4-04 | 罗伯特 前行恢复两段 | 002A.UNI | 27,28 | 2 |
| P4-05 | 罗伯特 前受身掩码 | 002A.UNI | 38 | 3 |
| P4-06 | EX京 前受身躯干槽54 | 002F.UNI | 77-118 | 4 |
| P4-07 | 萤 2A 两处0F→07 | 002D.UNI | 22,23 | 2 |
| P5-01 | 唐福禄 防御取消生效掩码 | 002E.UNI | 39 | 1 |
| P5-02 | 罗伯特 防御取消启动及生效掩码 | 002A.UNI | 40,41 | 5 |
| P5-03 | 舞 防御取消启动及生效掩码 | 0029.UNI | 42,43 | 8 |
| P5-04 | EX京 j.E 两处03→07排除0C | 002F.UNI | 25,26 | 2 |

据 ATG 记载，HIT BOX 来自 Vans 并获改编许可。颜色和绘制顺序参考 odabugs。请保留 PS2Native 的 Samir Nuri 和 exoteric33 署名。署名并不能证明每项本地修改的作者。再次分发前请分别核实早期 VS 贡献、R7 增补、外部改编及游戏权利。

保留原作者署名、历次及本次修改说明、来源链接、许可和免责声明。在授权范围内，整合改编部分和选用的 ATG 资料适用 CC BY-NC-SA 4.0。仅限非商业用途，以相同条件共享，不附加限制或有效技术措施。独立驱动、输入输出及应用代码适用 MIT。这不改变独立 GPL/LGPL 程序的许可。

[ATG · MGE PS2 v1.7](https://github.com/ATG213/KOFXI-Mad-Gear-Edition/tree/368f8d744b3efc8d362c41ad0bb7957aed78c465) · [Vans](https://github.com/vans1belmont/kofxi-international) · [odabugs](https://github.com/odabugs) · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode.en)

`engine/NOTICE.md` · `engine/LICENSE` · `engine/LICENSE-ATG.txt` · `engine/LICENSE-MIT` · `engine/LICENSE-PS2NATIVE-MIT.txt` · `engine/NODE-LICENSE.rtf`

下方保留原文历史记录。旧文件名、发布状态、文件数、哈希值和政策草案仅对应当时的版本。

<a name="ko"></a>

## 한국어

현재 공개된 사전판 안내입니다. 호환성을 위해 파일명의 `-KO`를 유지합니다. 과거 판본명과 검토 기록은 당시 이력입니다. 각 구성 요소에는 해당 라이선스 원문과 제삼자 고지가 적용됩니다.

KOF XI Online / hjp7208은 북미 PS2Native R6의 18건과 R7의 첫 타 보완을 일본판에 이식했습니다. 미스터 빅 원거리 C 두 타는 목록을 공유하며 P2-05a는 첫 타를 따로 추적합니다. 19건의 직접 수정은 48바이트입니다. P4-06에서 슬롯 확인 후 원본의 EX 쿄 데이터를 재배치해 추가로 104곳, 7개 UNI에서 총 152곳이 달라집니다. 아케이드 유리는 별도입니다.

| ID | 캐릭터·수정 | PLA2 | patch_arcade.py | B |
|---|---|---|---|---|
| P1-01 |  호타루   3C   동작 185의 전용 목록에서 점프 준비 규칙 제거  | 002D.UNI | 17,18,19,20 | 4 |
| P2-01 |  텅푸루   원거리 D   공격 분류의 조기 변경 비트 제거  | 002E.UNI | 51 | 1 |
| P2-02 |  기스   원거리 D   공격 분류의 조기 변경 비트 제거  | 002C.UNI | 52 | 1 |
| P2-03 |  로버트   5E   공격 분류의 조기 변경 비트 제거  | 002A.UNI | 53 | 1 |
| P2-04 |  로버트   j.E   두 슬롯의 공격 분류 조기 변경 비트 제거  | 002A.UNI | 54 | 2 |
| P2-05 |  미스터 빅   원거리 C 2타   전용 목록에서 2타 공격 분류 재선택  | 002B.UNI | 64,65,66,67 | 6 |
| P2-05a |  미스터 빅   원거리 C 1타   전용 목록에서 1타의 공격 분류 35 유지  | 002B.UNI | 70 | 1 |
| P3-01 |  EX 쿄   j.2C   시프트 차단 비트의 원천인 활성 레코드 01→00  | 002F.UNI | 74 | 1 |
| P4-01 |  텅푸루   백스텝   하단 상자의 Y와 높이 수정  | 002E.UNI | 31,32 | 2 |
| P4-02 |  기스   2B   회복 마지막 프레임에 마스크 복원  | 002C.UNI | 29 | 1 |
| P4-03 |  기스   퀵 시프트   진입 루프에서 누락된 피격 마스크 복원  | 002C.UNI | 30 | 1 |
| P4-04 |  로버트   전진 걷기   두 구간에서 누락된 피격 마스크 복원  | 002A.UNI | 27,28 | 2 |
| P4-05 |  로버트   전방 낙법   자체 기존 상자의 피격 마스크 복원  | 002A.UNI | 38 | 3 |
| P4-06 |  EX 쿄   전방 낙법   슬롯 54에 일반 쿄와 같은 몸통 상자 적용  | 002F.UNI | 77-118 | 4 |
| P4-07 |  호타루   2A   2A 활성 두 구간의 타격 마스크 0F→07  | 002D.UNI | 22,23 | 2 |
| P5-01 |  텅푸루   가드캔슬 공격   활성 구간의 피격 마스크 수정  | 002E.UNI | 39 | 1 |
| P5-02 |  로버트   가드캔슬 공격   발생 전·활성 구간의 상자 마스크 수정  | 002A.UNI | 40,41 | 5 |
| P5-03 |  마이   가드캔슬 공격   발생 전·활성 구간의 피격 마스크 수정  | 0029.UNI | 42,43 | 8 |
| P5-04 |  EX 쿄   j.E의 추격 허용   j.E 두 슬롯의 타격 마스크 03→07로 추격 불가 피격 상자 0C 제외  | 002F.UNI | 25,26 | 2 |

ATG는 HIT BOX의 원 기여자로 Vans를 표시하고 개작 허가를 기재했습니다. 색과 표시 순서는 odabugs를 참고했습니다. PS2Native의 Samir Nuri와 exoteric33 기여 표시를 유지하세요. 이 고지만으로 개별 로컬 변경의 작성자가 확정되지는 않습니다. 재배포 전 초기 VS 기여·R7 추가분·외부 개작·게임 권리를 따로 확인하세요.

원저자와 이전·신규 변경 사항, 출처 링크, 라이선스와 면책 고지를 유지하세요. 허가 범위 안에서 통합 개작 부분과 선별 ATG 자료는 CC BY-NC-SA 4.0입니다. 비상업적으로 동일 조건으로 공유하고 추가 제한이나 기술적 잠금을 부과하지 마세요. 독립 실행부·입출력·적용 코드는 MIT입니다. 별도 GPL/LGPL 프로그램의 허가는 변경되지 않습니다.

[ATG · MGE PS2 v1.7](https://github.com/ATG213/KOFXI-Mad-Gear-Edition/tree/368f8d744b3efc8d362c41ad0bb7957aed78c465) · [Vans](https://github.com/vans1belmont/kofxi-international) · [odabugs](https://github.com/odabugs) · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode.en)

`engine/NOTICE.md` · `engine/LICENSE` · `engine/LICENSE-ATG.txt` · `engine/LICENSE-MIT` · `engine/LICENSE-PS2NATIVE-MIT.txt` · `engine/NODE-LICENSE.rtf`

아래는 원문 이력입니다. 과거 파일명·공개 상태·구성 수량·해시·정책 초안은 당시 판본에만 해당합니다.

---

## Archive / QR v0.3.3 · engine/CHARACTERS

# Character changes · 일본판 캐릭터 수정 19건

KOF XI Online / hjp7208. Japanese implementation of the PS2Native/R7 ARCADE fixes. Modifications for the Japanese SLPS_256.60 layout, shared first/second swing list and local EX Kyo relocation. The US reference disc and the tools used for development are not distributed here.

Reference project ps2-native-recomp, MIT. Copyright (c) 2026 Samir Nuri and Copyright (c) 2026 exoteric33. See [the original license](LICENSE-PS2NATIVE-MIT.txt). The project-level notice is preserved for attribution. This does not establish who authored every local KOF XI change.

북미판 기준은 R6의 18개 항목과 R7의 1타 보완이다. P2-05a는 공동 목록의 1타를 별도 추적하기 위한 문서 식별자다. 일본판용 변경은 프로젝트의 단계별 생성기 5개와 보존된 일본판 이력에 대조했다. 원작의 캐릭터명은 동작 식별용이다.

Reference snapshot scripts/kofxi/patch_arcade.py · SHA-256 1d89bd4b9a75383cf3d629c4e7c2b5b21af1e7efdeda12133eb3087ac6c51576

| ID | 캐릭터 | 동작 | 수정 의도 | PLA2 파일 | 기준 스크립트 행 | 직접 B |
|---|---|---|---|---|---|---:|
| P1-01 | 호타루 | 3C | 동작 185의 전용 목록에서 점프 준비 규칙 제거 | 002D.UNI | 17,18,19,20 | 4 |
| P2-01 | 텅푸루 | 원거리 D | 공격 분류의 조기 변경 비트 제거 | 002E.UNI | 51 | 1 |
| P2-02 | 기스 | 원거리 D | 공격 분류의 조기 변경 비트 제거 | 002C.UNI | 52 | 1 |
| P2-03 | 로버트 | 5E | 공격 분류의 조기 변경 비트 제거 | 002A.UNI | 53 | 1 |
| P2-04 | 로버트 | j.E | 두 슬롯의 공격 분류 조기 변경 비트 제거 | 002A.UNI | 54 | 2 |
| P2-05 | 미스터 빅 | 원거리 C 2타 | 전용 목록에서 2타 공격 분류 재선택 | 002B.UNI | 64,65,66,67 | 6 |
| P2-05a | 미스터 빅 | 원거리 C 1타 | 전용 목록에서 1타의 공격 분류 35 유지 | 002B.UNI | 70 | 1 |
| P3-01 | EX 쿄 | j.2C | 시프트 차단 비트의 원천인 활성 레코드 01→00 | 002F.UNI | 74 | 1 |
| P4-01 | 텅푸루 | 백스텝 | 하단 상자의 Y와 높이 수정 | 002E.UNI | 31,32 | 2 |
| P4-02 | 기스 | 2B | 회복 마지막 프레임에 마스크 복원 | 002C.UNI | 29 | 1 |
| P4-03 | 기스 | 퀵 시프트 | 진입 루프에서 누락된 피격 마스크 복원 | 002C.UNI | 30 | 1 |
| P4-04 | 로버트 | 전진 걷기 | 두 구간에서 누락된 피격 마스크 복원 | 002A.UNI | 27,28 | 2 |
| P4-05 | 로버트 | 전방 낙법 | 자체 기존 상자의 피격 마스크 복원 | 002A.UNI | 38 | 3 |
| P4-06 | EX 쿄 | 전방 낙법 | 슬롯 54에 일반 쿄와 같은 몸통 상자 적용 | 002F.UNI | 77-118 | 4 |
| P4-07 | 호타루 | 2A | 2A 활성 두 구간의 타격 마스크 0F→07 | 002D.UNI | 22,23 | 2 |
| P5-01 | 텅푸루 | 가드캔슬 공격 | 활성 구간의 피격 마스크 수정 | 002E.UNI | 39 | 1 |
| P5-02 | 로버트 | 가드캔슬 공격 | 발생 전·활성 구간의 상자 마스크 수정 | 002A.UNI | 40,41 | 5 |
| P5-03 | 마이 | 가드캔슬 공격 | 발생 전·활성 구간의 피격 마스크 수정 | 0029.UNI | 42,43 | 8 |
| P5-04 | EX 쿄 | j.E의 추격 허용 | j.E 두 슬롯의 타격 마스크 03→07로 추격 불가 피격 상자 0C 제외 | 002F.UNI | 25,26 | 2 |

19개 항목의 직접 변경 48B와 P4-06의 로컬 재배치에서 발생하는 추가 차이 104B를 구분한다. 7개 UNI에서 실제 달라지는 위치는 모두 152개다. P4-06은 원본 모션과 상자 자료를 로컬에서 읽고 중복 슬롯을 확인한 뒤 재배치한다. ATG의 Arcade Yuri는 이 19건과 별도다.

This index records historical technical attribution only. The integrated modification retains its separate terms. No rights to SNK assets, names or branding are granted.
