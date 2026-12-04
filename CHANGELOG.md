# REMATCH order BGM update

Mutual REMATCH restores the order-completion music. The fade keeps its original pace through the order animation, then speeds up while the next match is being prepared. In two comparisons using the same Arcade VS save and inputs in PCSX2 2.4.0, preparation finished 0.49–0.63 seconds sooner than with the restored music and original fade. The timing bounds for the first visible NEXT STAGE overlapped. Null audio left listening quality unverified. If the music request is rejected or the shared stream changes during the wait, another track could fade faster. Neither candidate replay reproduced this.

両者が REMATCH を確定すると、オーダー完了時の BGM が流れます。完了演出中は元の速さでフェードし、次の試合の準備待ちに入るとフェードが速くなります。PCSX2 2.4.0 で同じ Arcade VS のセーブと入力を使った2組の比較では、BGM 復元後の従来のフェードより準備完了が 0.49～0.63 秒早まりました。NEXT STAGE の初表示時刻の推定範囲は重なっており、表示の短縮量は未確定です。Null オーディオのため実際の聞こえ方は未確認です。曲の要求が拒否された場合や待機中に共有ストリームが切り替わった場合は、別の曲のフェードが速まる可能性があります。候補版の2回の再生では再現していません。

양측이 REMATCH를 확정하면 오더 완료 BGM이 재생됩니다. 완료 연출 동안 원래 속도로 음량을 줄이고 다음 경기 준비를 기다리는 구간에서 페이드가 빨라집니다. PCSX2 2.4.0에서 같은 Arcade VS 저장본과 입력으로 두 번 비교한 결과, 음악을 복원하고 기존 페이드를 사용한 빌드보다 경기 준비가 0.49~0.63초 빨리 끝났습니다. NEXT STAGE 첫 표시의 추정 범위는 겹쳐 정확한 표시 단축량은 미확정입니다. Null 오디오를 사용해 실제 청취 품질도 미검증입니다. 음악 요청이 거부되거나 대기 중 공유 스트림이 바뀌면 다른 곡의 페이드가 빨라질 수 있습니다. 후보 재생 두 번에서는 이 현상이 관측되지 않았습니다.

Windows (.NET Framework 4.8): `Apply-Patch.exe`. Node.js: `node apply.cjs ORIGINAL.iso NEW.iso`. Use an unmodified Japanese SLPS-25660 / VER1.03 image and a new output path.

Output SHA-256 `f2bc563a3bb61aeda700b0eebdb5b9a6885b28f35944bd501b9d8ec294d1ac96` (2,540,208,128 bytes).

# REMATCH order update

Mutual REMATCH enters the original post-order-confirmation sequence. Previous teams, leaders, order, wins and all 19 fixes are retained. Offline checks passed. The actual REMATCH screen, transition time and online compatibility remain untested. Windows (.NET Framework 4.8): open Apply-Patch.exe, select the original ISO and an unused output path, then click Apply. Progress reaches 100% after final verification. Node.js is needed only for the alternative command below.

両者が REMATCH を確定すると、元のオーダー確定直後の処理に進みます。両チーム、リーダー、順番、勝数と既存の19件の修正を維持します。静的検証済みです。実際の再戦画面、遷移時間、オンライン互換性は未検証です。 Windows (.NET Framework 4.8) では Apply-Patch.exe で原本 ISO と新しい出力先を選び、Apply を押してください。最終検証後に進捗が100%になります。Node.js は以下のコマンドを使う場合のみ必要です。

양측이 REMATCH를 확정하면 원본 오더 확정 직후 처리로 이어집니다. 이전 팀·리더·순서·승수와 기존 19건을 유지합니다. 정적 검증을 통과했으며 실제 REMATCH 화면, 전환 시간과 온라인 호환성은 미검증입니다. Windows(.NET Framework 4.8)에서는 Apply-Patch.exe를 열어 원본 ISO와 새 출력 경로를 선택하고 Apply를 누르세요. 최종 검증 후 진행률이 100%가 됩니다. 아래 명령을 사용할 때만 Node.js가 필요합니다.

SHA-256: `92565080c97b9f5bc8458dc69f9e77bd96fecdc0dba9f8d32590acb9d4d68adf`
