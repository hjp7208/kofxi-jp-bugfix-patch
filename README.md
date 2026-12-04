# KOF XI Japanese PS2 Bugfix Patch

[English](#english) | [日本語](#japanese) | [한국어](#korean)

<a id="english"></a>
## English

Mutual REMATCH restores the order-completion music. The fade keeps its original pace through the order animation, then speeds up while the next match is being prepared. In two comparisons using the same Arcade VS save and inputs in PCSX2 2.4.0, preparation finished 0.49–0.63 seconds sooner than with the restored music and original fade. The timing bounds for the first visible NEXT STAGE overlapped. Null audio left listening quality unverified. If the music request is rejected or the shared stream changes during the wait, another track could fade faster. Neither candidate replay reproduced this.

A character bugfix and VS rematch menu patch for the Japanese PS2 version of *THE KING OF FIGHTERS XI*. Only patch files are distributed; apply them to an original ISO you own.

### Features

- 19 confirmed bug fixes related to PS2 additional characters.
- A post-match menu for rematches, order/leader selection, member selection and returning to the main menu.
- Original Japanese visuals and startup credits preserved.
- No quick-rematch shortcut, INPUT/practice extras, theme, additional logo or online functionality.

This is not a balance patch that arbitrarily changes character performance. Bugs already present in the arcade version were not targeted.

### Bug fixes

These 19 entries describe the applied changes, not exhaustive gameplay testing against every opponent, at every distance or in every situation. See [VALIDATION.md](VALIDATION.md) for the tested scope.

| ID | Character | Fix |
| --- | --- | --- |
| P1-01 | Hotaru | Fixes an unintended jump cancel from 3C |
| P2-01 | Tung Fu Rue | Fixes a wake-up guard issue with far D |
| P2-02 | Geese | Fixes a wake-up guard issue with far D |
| P2-03 | Robert | Fixes a wake-up guard issue with standing E |
| P2-04 | Robert | Fixes wake-up guard issues with jump and hop E |
| P2-05 | Mr. Big | Fixes a wake-up guard issue with the second hit of far C |
| P2-05a | Mr. Big | Fixes a wake-up guard issue with the first hit of far C |
| P3-01 | EX Kyo | Fixes the opponent being unable to Saving Shift after a grounded hit from j.2C |
| P4-01 | Tung Fu Rue | Fixes a lower-body hurtbox error at the start of backstep |
| P4-02 | Geese | Restores a missing hurtbox at the end of 2B recovery |
| P4-03 | Geese | Restores a missing hurtbox during Quick Shift entry |
| P4-04 | Robert | Restores a missing hurtbox during part of forward walking |
| P4-05 | Robert | Restores a missing hurtbox during part of forward recovery roll |
| P4-06 | EX Kyo | Restores a missing torso hurtbox during forward recovery roll |
| P4-07 | Hotaru | Fixes 2A failing to hit the opponent during forward emergency-roll recovery |
| P5-01 | Tung Fu Rue | Fixes a hurtbox error during the active phase of the guard-cancel attack |
| P5-02 | Robert | Fixes hurtbox errors during startup and the active phase of the guard-cancel attack |
| P5-03 | Mai | Fixes hurtbox errors during startup and the active phase of the guard-cancel attack |
| P5-04 | EX Kyo | Fixes abnormal follow-up-hit eligibility for j.E |

### VS rematch menu

After a match, both players select and confirm independently. The first player to confirm waits for the other. If they choose different entries, the lower entry in the list takes priority.

| Mode | Menu |
| --- | --- |
| TEAM VS | REMATCH / ORDER SELECT / MEMBER SELECT / MAIN MENU |
| SINGLE VS | REMATCH / MEMBER SELECT / MAIN MENU |
| ARCADE VS | REMATCH / LEADER SELECT / MEMBER SELECT / MAIN MENU |

Menu transitions and win-count retention were confirmed through user gameplay. This does not cover every selection combination in every mode.

### Requirements

- An original Japanese SLPS-25660 / VER1.03 ISO you own.
- Enough space for a separate new ISO and an environment capable of running PS2 games. The game, BIOS and PCSX2 are not included.

An unlock save is not included either. Character availability depends on your game progress and system save.

### Applying the patch

1. Download and extract `KOFXI-JP-Bugfix-Patch.zip` from [Releases](https://github.com/hjp7208/kofxi-jp-bugfix-patch/releases/tag/rematch-order-bgm).
2. Back up your original ISO. Use the unpatched original matching the fingerprint below. Do not pass CHD or 7z files directly to the installer.
Windows (.NET Framework 4.8): open Apply-Patch.exe, select the original ISO and an unused output path, then click Apply. Progress reaches 100% after final verification. Node.js is needed only for the alternative command below.

```powershell
node .\apply.cjs 'D:\Games\KOFXI-original-JP.iso' 'D:\Games\KOFXI-JP-Bugfix.iso'
Get-FileHash -Algorithm SHA256 -LiteralPath 'D:\Games\KOFXI-JP-Bugfix.iso'
```

Input and output must be different files. Existing output, temporary output files cause the installer to refuse the operation; choose an unused output path. Do not overwrite the original or existing saved data.

| File | SHA-256 |
| --- | --- |
| Original input | `3c8b0d6e986815a747755b8fac0b33c05244b66a6aec6c6f9a0e4c6eb8b0883b` |
| Patched output | `f2bc563a3bb61aeda700b0eebdb5b9a6885b28f35944bd501b9d8ec294d1ac96` |

Both files are 2,540,208,128 bytes. Both patchers verify the output SHA-256 automatically.

4. Run the output ISO in PCSX2. The verified environment is official PCSX2 2.4.0 on Windows. To use a system save, connect a memory card containing the Japanese save and confirm that the game actually finishes loading it.

### Validation and attribution

The 19 applied changes and allowed differences were checked. Selected character behavior, wake-up guards, representative movement/attack actions, guard/hit behavior, normal tags and recovery were checked in official PCSX2. User observations and auxiliary execution checks are distinguished by their respective scope. This is not a claim of exhaustive validation of the full roster, all inputs/frames or online play.

See [VALIDATION.md](VALIDATION.md) for coverage and [NOTICE.md](NOTICE.md) for provenance and rights boundaries. Project-owned code, patch implementations and documentation are licensed under the [MIT License](LICENSE), Copyright (c) 2026 hjp7208. This grant does not cover SNK game materials or grant rights to third-party tools or other third-party material.

KOF XI and the original game materials belong to SNK. This is an unofficial fan project. The game, BIOS, complete ISO, extracted assets, emulator and save files are not distributed.

<a id="japanese"></a>
## 日本語

両者が REMATCH を確定すると、オーダー完了時の BGM が流れます。完了演出中は元の速さでフェードし、次の試合の準備待ちに入るとフェードが速くなります。PCSX2 2.4.0 で同じ Arcade VS のセーブと入力を使った2組の比較では、BGM 復元後の従来のフェードより準備完了が 0.49～0.63 秒早まりました。NEXT STAGE の初表示時刻の推定範囲は重なっており、表示の短縮量は未確定です。Null オーディオのため実際の聞こえ方は未確認です。曲の要求が拒否された場合や待機中に共有ストリームが切り替わった場合は、別の曲のフェードが速まる可能性があります。候補版の2回の再生では再現していません。

PS2 日本版『THE KING OF FIGHTERS XI』向けのキャラクターバグ修正・VS 再戦メニューパッチです。配布するのは**パッチファイルのみ**です。ご自身が所有する未改変の ISO に適用してください。

### 主な内容

- PS2 追加キャラクターに関する、確認済みのバグ修正 19 件。
- 対戦終了後の再戦、順番・リーダー選択、メンバー選択、メインメニューへの復帰。
- 日本版オリジナルの画面と起動時クレジットを維持。
- クイックリマッチのショートカット、INPUT・プラクティス追加機能、テーマ、追加ロゴ、オンライン機能は含みません。

キャラクター性能を任意に調整するバランスパッチではありません。アーケード版にもともと存在するバグは修正対象としていません。

### バグ修正一覧

以下の 19 件は適用内容です。全距離・全対戦相手・全状況での網羅的な実機検証を意味するものではありません。検証範囲は [VALIDATION.md](VALIDATION.md) を参照してください。

| ID | キャラクター | 修正内容 |
| --- | --- | --- |
| P1-01 | 双葉ほたる | 3C から意図しないジャンプキャンセルに移行する問題を修正 |
| P2-01 | タン・フー・ルー | 遠距離 D の起き上がりガードに関する問題を修正 |
| P2-02 | ギース | 遠距離 D の起き上がりガードに関する問題を修正 |
| P2-03 | ロバート | 立ち E の起き上がりガードに関する問題を修正 |
| P2-04 | ロバート | ジャンプ・小ジャンプ E の起き上がりガードに関する問題を修正 |
| P2-05 | Mr.ビッグ | 遠距離 C の 2 段目の起き上がりガードに関する問題を修正 |
| P2-05a | Mr.ビッグ | 遠距離 C の 1 段目の起き上がりガードに関する問題を修正 |
| P3-01 | EX 京 | j.2C を地上で受けた相手がセービングシフトできなくなる問題を修正 |
| P4-01 | タン・フー・ルー | バックステップ開始部分の下半身のやられ判定を修正 |
| P4-02 | ギース | 2B の硬直終了部分で欠落していたやられ判定を復元 |
| P4-03 | ギース | クイックシフト登場部分で欠落していたやられ判定を復元 |
| P4-04 | ロバート | 前進歩きの一部で欠落していたやられ判定を復元 |
| P4-05 | ロバート | 前方受け身の一部で欠落していたやられ判定を復元 |
| P4-06 | EX 京 | 前方受け身で欠落していた胴体のやられ判定を復元 |
| P4-07 | 双葉ほたる | 相手の前方緊急回避の硬直に 2A が当たらない問題を修正 |
| P5-01 | タン・フー・ルー | ガードキャンセル攻撃の攻撃判定発生中のやられ判定を修正 |
| P5-02 | ロバート | ガードキャンセル攻撃の発生前・攻撃判定発生中のやられ判定を修正 |
| P5-03 | 不知火舞 | ガードキャンセル攻撃の発生前・攻撃判定発生中のやられ判定を修正 |
| P5-04 | EX 京 | j.E の異常な追撃許可判定を修正 |

### VS 再戦メニュー

対戦終了後、両プレイヤーがそれぞれ項目を選択・決定します。先に決定した側は相手を待ち、異なる項目を選んだ場合はリストの下側の項目が優先されます。

| モード | メニュー |
| --- | --- |
| TEAM VS | REMATCH / ORDER SELECT / MEMBER SELECT / MAIN MENU |
| SINGLE VS | REMATCH / MEMBER SELECT / MAIN MENU |
| ARCADE VS | REMATCH / LEADER SELECT / MEMBER SELECT / MAIN MENU |

メニュー遷移と勝利数の保持はユーザーの実プレイで確認しています。全モードの全選択組み合わせを確認した結果ではありません。

### 必要なもの

- ご自身が所有する日本版 SLPS-25660 / VER1.03 の未改変 ISO。
- 別の新規 ISO を作成する空き容量と PS2 ゲームを実行できる環境。ゲーム・BIOS・PCSX2 は同梱しません。

キャラクター解禁セーブも同梱しません。選択可能なキャラクターは、ご自身のゲーム進行とシステムセーブに従います。

### 適用方法

1. [Releases](https://github.com/hjp7208/kofxi-jp-bugfix-patch/releases/tag/rematch-order-bgm) から `KOFXI-JP-Bugfix-Patch.zip` をダウンロードして展開します。
2. 元の ISO をバックアップします。他のパッチを適用していない、下記ハッシュと一致する原本を使用してください。CHD・7z を直接入力しないでください。
Windows (.NET Framework 4.8) では Apply-Patch.exe で原本 ISO と新しい出力先を選び、Apply を押してください。最終検証後に進捗が100%になります。Node.js は以下のコマンドを使う場合のみ必要です。

```powershell
node .\apply.cjs 'D:\Games\KOFXI-original-JP.iso' 'D:\Games\KOFXI-JP-Bugfix.iso'
Get-FileHash -Algorithm SHA256 -LiteralPath 'D:\Games\KOFXI-JP-Bugfix.iso'
```

入力と出力は別ファイルにしてください。出力、一時出力がすでにある場合は処理を拒否するため、未使用の出力先を指定してください。原本や既存の保存データを上書きしないでください。

| 区分 | SHA-256 |
| --- | --- |
| 原本入力 | `3c8b0d6e986815a747755b8fac0b33c05244b66a6aec6c6f9a0e4c6eb8b0883b` |
| パッチ適用後 | `f2bc563a3bb61aeda700b0eebdb5b9a6885b28f35944bd501b9d8ec294d1ac96` |

両ファイルは各 2,540,208,128 バイトです。どちらの適用方法でも出力 SHA-256 を自動照合します。

4. 出力 ISO を PCSX2 で起動します。検証環境は公式 PCSX2 2.4.0 / Windows です。システムセーブを使う場合は、日本版セーブを含むメモリーカードを接続し、ゲーム内で実際にロードが完了したことを確認してください。

### 検証と出典

適用 19 件と許可された変更範囲を検査しました。選定したキャラクター動作、起き上がりガード、代表的な移動・攻撃動作、ガード・被弾、通常交代とその後の復帰を公式 PCSX2 で確認しています。ユーザーの観測と補助的な実行検証はそれぞれの範囲を区別しています。全キャラクター・全入力やフレーム・オンライン対戦の完全な検証を主張するものではありません。

検証範囲は [VALIDATION.md](VALIDATION.md)、出典と権利範囲は [NOTICE.md](NOTICE.md) を参照してください。プロジェクトが権利を有するコード・パッチ実装・文書には [MIT License](LICENSE)（Copyright (c) 2026 hjp7208）を適用します。この許諾は SNK のゲーム資料を対象とせず、第三者のツールやその他の第三者資料の権利を付与するものではありません。

KOF XI と原作のゲーム資料の権利は SNK に帰属します。非公式ファンプロジェクトであり、ゲーム・BIOS・完成 ISO・抽出アセット・エミュレーター・セーブファイルは配布しません。


<a id="korean"></a>
## 한국어

양측이 REMATCH를 확정하면 오더 완료 BGM이 재생됩니다. 완료 연출 동안 원래 속도로 음량을 줄이고 다음 경기 준비를 기다리는 구간에서 페이드가 빨라집니다. PCSX2 2.4.0에서 같은 Arcade VS 저장본과 입력으로 두 번 비교한 결과, 음악을 복원하고 기존 페이드를 사용한 빌드보다 경기 준비가 0.49~0.63초 빨리 끝났습니다. NEXT STAGE 첫 표시의 추정 범위는 겹쳐 정확한 표시 단축량은 미확정입니다. Null 오디오를 사용해 실제 청취 품질도 미검증입니다. 음악 요청이 거부되거나 대기 중 공유 스트림이 바뀌면 다른 곡의 페이드가 빨라질 수 있습니다. 후보 재생 두 번에서는 이 현상이 관측되지 않았습니다.

『THE KING OF FIGHTERS XI』 PS2 일본판용 캐릭터 버그 수정 및 VS 재대전 메뉴 패치입니다. 사용자가 보유한 원본 ISO에 적용하는 **패치 파일만** 제공합니다.

### 주요 내용

- PS2 추가 캐릭터와 관련된 확정 버그 수정 19건.
- 대전 종료 후 재대전·순서/리더 선택·멤버 선택·메인 메뉴 복귀 메뉴.
- 일본판 원본 화면과 시작 크레딧 유지.
- 퀵리매치·INPUT/연습 추가 기능·테마·추가 로고·온라인 기능은 포함하지 않습니다.

이 패치는 캐릭터 성능을 임의로 조정하는 밸런스 패치가 아닙니다. 아케이드판에 원래 존재하던 버그는 수정 대상으로 삼지 않았습니다.

### 버그 수정 목록

아래 19개는 적용 항목입니다. 모든 항목을 모든 거리·상대·상황에서 전수 실기 검증했다는 뜻은 아니며, 검증 범위는 [VALIDATION.md](VALIDATION.md)에 정리합니다.

| ID | 캐릭터 | 수정 내용 |
| --- | --- | --- |
| P1-01 | 호타루 | 3C에서 의도하지 않은 점프 캔슬로 이행하던 문제 수정 |
| P2-01 | 텅푸루 | 원거리 D의 기상 가드 관련 오류 수정 |
| P2-02 | 기스 | 원거리 D의 기상 가드 관련 오류 수정 |
| P2-03 | 로버트 | 서서 E의 기상 가드 관련 오류 수정 |
| P2-04 | 로버트 | 점프·소점프 E의 기상 가드 관련 오류 수정 |
| P2-05 | 미스터 빅 | 원거리 C 두 번째 타격의 기상 가드 관련 오류 수정 |
| P2-05a | 미스터 빅 | 원거리 C 첫 번째 타격의 기상 가드 관련 오류 수정 |
| P3-01 | EX 쿄 | j.2C 지상 피격 후 상대의 세이빙 시프트가 막히던 문제 수정 |
| P4-01 | 텅푸루 | 백스텝 시작 구간의 하단 피격판정 오류 수정 |
| P4-02 | 기스 | 2B 회복 마지막 구간에서 누락된 피격판정 복원 |
| P4-03 | 기스 | 퀵 시프트 진입 구간에서 누락된 피격판정 복원 |
| P4-04 | 로버트 | 전진 걷기의 일부 구간에서 누락된 피격판정 복원 |
| P4-05 | 로버트 | 전방 낙법의 일부 구간에서 누락된 피격판정 복원 |
| P4-06 | EX 쿄 | 전방 낙법의 누락된 몸통 피격판정 복원 |
| P4-07 | 호타루 | 2A가 상대 전방 긴급회피 후딜에 적중하지 않던 문제 수정 |
| P5-01 | 텅푸루 | 가드캔슬 공격 구간의 피격판정 오류 수정 |
| P5-02 | 로버트 | 가드캔슬 공격의 발생 전·공격 구간 피격판정 오류 수정 |
| P5-03 | 마이 | 가드캔슬 공격의 발생 전·공격 구간 피격판정 오류 수정 |
| P5-04 | EX 쿄 | j.E의 비정상적인 추가타 허용 판정 수정 |

### VS 재대전 메뉴

대전 종료 후 양쪽 플레이어가 각자 항목을 고르고 확정합니다. 한쪽이 먼저 확정하면 다른 쪽을 기다리며, 서로 다른 항목을 확정하면 더 아래에 있는 항목을 적용합니다.

| 모드 | 메뉴 |
| --- | --- |
| TEAM VS | REMATCH / ORDER SELECT / MEMBER SELECT / MAIN MENU |
| SINGLE VS | REMATCH / MEMBER SELECT / MAIN MENU |
| ARCADE VS | REMATCH / LEADER SELECT / MEMBER SELECT / MAIN MENU |

메뉴 전환과 승수 유지는 사용자 실기로 확인했습니다. 모든 모드의 선택 조합을 전수 확인한 결과는 아닙니다.

### 준비물

- 사용자가 보유한 일본판 SLPS-25660 / VER1.03 원본 ISO.
- 별도의 새 ISO를 만들 여유 공간과 PS2 실행 환경. 게임·BIOS·PCSX2는 동봉하지 않습니다.

추가 캐릭터 해금 세이브도 동봉하지 않습니다. 캐릭터 선택 가능 여부는 사용자의 게임 진행 및 시스템 세이브를 따릅니다.

### 적용 방법

1. [Releases](https://github.com/hjp7208/kofxi-jp-bugfix-patch/releases/tag/rematch-order-bgm)에서 `KOFXI-JP-Bugfix-Patch.zip`을 내려받아 압축을 풉니다.
2. 원본 ISO를 백업합니다. 다른 패치가 적용된 파일이 아닌 아래 지문의 원본을 사용합니다. CHD·7z를 적용기에 직접 입력하지 않습니다.
Windows(.NET Framework 4.8)에서는 Apply-Patch.exe를 열어 원본 ISO와 새 출력 경로를 선택하고 Apply를 누르세요. 최종 검증 후 진행률이 100%가 됩니다. 아래 명령을 사용할 때만 Node.js가 필요합니다.

```powershell
node .\apply.cjs 'D:\Games\KOFXI-original-JP.iso' 'D:\Games\KOFXI-JP-Bugfix.iso'
Get-FileHash -Algorithm SHA256 -LiteralPath 'D:\Games\KOFXI-JP-Bugfix.iso'
```

입력과 출력은 서로 다른 파일이어야 합니다. 출력이나 임시 출력 파일이 이미 있으면 거부하므로 사용하지 않은 새 출력 경로를 선택하세요. 원본이나 기존 저장 자료를 덮어쓰지 않습니다.

| 구분 | SHA-256 |
| --- | --- |
| 원본 입력 | `3c8b0d6e986815a747755b8fac0b33c05244b66a6aec6c6f9a0e4c6eb8b0883b` |
| 패치 출력 | `f2bc563a3bb61aeda700b0eebdb5b9a6885b28f35944bd501b9d8ec294d1ac96` |

두 파일은 각각 2,540,208,128바이트입니다. 두 적용기 모두 출력 SHA-256을 자동 대조합니다.

4. 출력 ISO를 PCSX2에서 실행합니다. 검증 환경은 공식 PCSX2 2.4.0 / Windows입니다. 게임의 시스템 세이브를 사용하려면 일본판 세이브가 들어 있는 메모리카드를 연결하고 실제 로드가 완료됐는지 확인하세요.

### 검증 및 출처

적용 19건과 허용 변경을 검사했으며, 선정한 캐릭터 동작·기상 가드·대표 이동/공격 행동·가드/피격·일반 태그와 복귀를 공식 PCSX2에서 확인했습니다. 사용자 관측과 보조 실행 검증은 각각의 범위로 구분합니다. 전 로스터·모든 입력/프레임·온라인 대전의 완전한 검증을 주장하지 않습니다.

상세 검증 범위는 [VALIDATION.md](VALIDATION.md), 출처와 권리 범위는 [NOTICE.md](NOTICE.md)를 확인하세요. 프로젝트가 권리를 보유한 코드·패치 구현·문서는 [MIT License](LICENSE), Copyright (c) 2026 hjp7208로 제공합니다. 이 허락은 SNK 게임 자료에 적용되지 않으며 타사 도구나 기타 제3자 자료의 권리를 부여하지 않습니다.

KOF XI와 원본 게임 자료의 권리는 SNK에 있습니다. 비공식 팬 프로젝트이며 게임·BIOS·완성 ISO·추출 자산·에뮬레이터·세이브 파일은 배포하지 않습니다.
