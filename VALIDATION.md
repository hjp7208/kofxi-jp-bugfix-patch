# REMATCH order BGM verification

Mutual REMATCH restores the order-completion music. The fade keeps its original pace through the order animation, then speeds up while the next match is being prepared. In two comparisons using the same Arcade VS save and inputs in PCSX2 2.4.0, preparation finished 0.49–0.63 seconds sooner than with the restored music and original fade. The timing bounds for the first visible NEXT STAGE overlapped. Null audio left listening quality unverified. If the music request is rejected or the shared stream changes during the wait, another track could fade faster. Neither candidate replay reproduced this.

The measured preparation gains were 494–618 ms and 503–628 ms in opposite test orders. General SELECT, other stages, continuous rematches and online play were outside this comparison.

# 검증 범위 — r1 내용 지문 기준

## 빌드·정적 근거 (기존 결과 재사용)
- 원본 전체 2,540,208,128바이트의 허용 변경 비교 통과. 53작업(캐릭터47+메뉴6), 실제 변경1,155바이트.
- 19ID/7 UNI의 기존 수정 출력 일치, 비대상 모션 보존 검사. 자원 일치가 모든 동작의 실기 통과를 뜻하지 않음.
- 메뉴 UI 명령어82검사, 독립 어댑터13검사 통과. 원본 함수 stub 기반 부분은 원본 함수 내부의 실제 실행 증거가 아님.
- 원본 보존/출력 재읽기 검증과 알려진 r1 출력 해시 연결 확인. 배포 파일 포장에서는 기존 빌드·실기 근거를 재사용했으며 새 게임 실행 결과를 추가하지 않음.

## 선정 R1·R3 근거
- EX쿄 j.2C 지상 피격 후 상대 saving shift와 교대·복귀.
- 호타루2A의 상대 전방 회피 후딜 접촉 대조. 최초 충돌 프레임과 해당 피격 후 복귀는 미계측/미실행.
- 기스 원거리D, 로버트 서서E 및 점프/소점프E, 빅 원거리C 첫째/둘째 타의 제한 기상 가드 대 피격 대조.
- 사용자 r1 메뉴 전환·승수 유지 관측. 모든 모드/양측 선택 조합의 사용자 전수 보고는 아님.
- 사용자 이전 최소 구성의 호타루3C 점프캔슬 미재현은 잠정 관측. 이를 r1 독립 실기 또는 우회·정상 캔슬 전체 통과로 확대하지 않음.
- r1 대표 ID0 애쉬: 이동 x608→848, 공격 행동0→88, 동일 조건 가드43 대 피격304, 가드 뒤 양측 행동0 복귀. P1 공격 자체 명중은 미주장.
- r1 일반 태그: 중립 L1(A+C) 입력, 슬롯0/ID0→슬롯1/ID2와 새 활성 액터, 132행 끝에서 행동0 복귀. Saving shift를 일반 태그 근거로 대체하지 않음. 정확한 내부 교대 프레임은 미계측.

## 한계 유지
기존 적용19/19, 보조18 PASS/1 PARTIAL, 공식 저장 RAM 관련 자원19ID, r1 7 UNI 일치, 선정 R1/R3 대표 실기는 서로 다른 층위다. 공식 PCSX2의19건 동작 전수 통과 또는 모든 거리·상대·기술의 보장을 주장하지 않는다. 기존 걷기/백스텝·GCE·몸통 상자 및 P5-04의 근거는 해당 보조/공식/사용자 범위로 유지한다. P5-04 추가 비교는 종료했으며 소점프 정상 적중·623A 두 번째 추격 등 미확인은 남는다.

PCSX2 MTVU 저장 상태 경고와 일부 이전 실행의 Impossible block clearing failure를 보존한다. 원인이나 무해성은 확정하지 않는다. 이전 운영 시간 초과와 승인 대기/미해명 간격은 게임 판정과 별도이며 소급해서 정상으로 바꾸지 않았다. 최신 대표 R3 실행은 소유 프로세스 부재556.238초로 해당 한도 안에서 확인했다.

선정된 대표 검증의 범위는 위와 같습니다. 별도 PC, 네트워크 지연·실시간 대전·롤백 완성이나 모든 상황의 안정성을 보장하지 않습니다. 기존 원격 재생 결과를 이 패치의 온라인 기능으로 승계하지 않습니다.
