# 실행부 업데이트와 운영

> 엔진을 새 버전으로 바꾸고, 문제가 있으면 되돌립니다. 서버를 운영할 때 확인할 항목도 정리했습니다.

## 실행부란

실행부는 그래프 엔진, 질의 에이전트, 액션 실행기의 묶음입니다. Studio에 들어 있는 프로그램과 같지만 Platform이 자기 폴더에 따로 복사해 씁니다. 그래서 누군가 Studio를 업데이트해도 운영 중인 Platform은 바뀌지 않습니다.

새 Studio에서 만든 프로젝트가 새 엔진의 기능을 쓴다면 Platform의 실행부도 올려야 합니다. 발행본을 만든 Studio와 지금 실행부가 다르면 **관리 › 실행부**에 알림이 나옵니다.

## 화면에서 업데이트하기

<ol class="steps" markdown="1">
<li markdown="1">**관리 › 실행부**에서 「새 버전 확인」을 누릅니다. 받을 수 있는 태그와 브랜치가 나옵니다.</li>
<li markdown="1">바꿀 버전의 「업데이트」를 누릅니다. 되도록 태그를 고르세요. 브랜치는 내용이 계속 바뀝니다.</li>
<li markdown="1">서버가 받아서 빌드하고 검사합니다. 통과하면 새 실행부로 바꿉니다.</li>
</ol>

빌드하는 동안에는 기존 실행부가 계속 동작합니다. 바꾸는 순간 프로젝트의 워커가 한 번 내려가고 다음 요청 때 새 실행부로 시작합니다. 우리가 재 본 결과 처음 빌드는 8분, 두 번째는 5분 45초 걸렸습니다. 서버 사양에 따라 달라집니다.

화면을 닫아도 업데이트는 서버에서 계속됩니다.

## 되돌리기

「받아 둔 버전」에서 예전 버전의 「이 버전으로」를 누릅니다. 이미 빌드한 것을 쓰므로 다시 빌드하지 않습니다.

서버에서 명령으로도 할 수 있습니다. 명령으로 바꿨다면 서비스를 다시 시작하세요.

```bash
bash scripts/pin-runtime.sh --list           # 받아 둔 버전 목록. *가 지금 쓰는 버전
bash scripts/pin-runtime.sh --use <이름>     # 그 버전으로 전환
sudo systemctl restart ontologic-platform
```

## 상태 확인

```bash
systemctl status ontologic-platform
curl -s http://127.0.0.1:29080/healthz | jq
```

서비스로 설치했다면 로그는 `~/logs/systemd/ontologic-platform.log`에 쌓입니다.

## 메모리와 워커

열려 있는 프로젝트마다 메모리를 약 510MB 씁니다. 프로젝트가 많으면 다음 값을 조절하세요.

| 설정 | 기본값 | 뜻 |
|---|---|---|
| `OGP_MAX_WORKERS` | 4 | 동시에 열어 두는 프로젝트 수 |
| `OGP_WORKER_IDLE_MINUTES` | 30 | 요청이 없을 때 워커를 끄기까지의 시간(분) |

한도를 넘겨 새 프로젝트를 열면 가장 오래 쉰 워커를 끕니다. 동시에 쓰는 프로젝트가 네 개보다 많다면 `OGP_MAX_WORKERS`를 늘리세요. 그만큼 메모리도 더 필요합니다.

## 백업

지켜야 할 데이터는 모두 데이터 폴더(기본 `~/.local/share/ontologic-platform`)에 있습니다. 그래프, 버전과 권한, 토큰, 감사 로그, 계정 정보 저장소가 들어 있습니다.

```bash
sudo systemctl stop ontologic-platform
tar -C ~/.local/share -czf ontologic-platform-$(date +%F).tar.gz ontologic-platform
sudo systemctl start ontologic-platform
```

데이터베이스 파일이 복사 중에 바뀌지 않도록 서비스를 멈춘 뒤 백업하세요.

!!! warning "백업 파일에도 비밀이 들어 있습니다"
    데이터 폴더에는 비밀번호 저장소와 Vault의 봉인 해제 키가 포함됩니다. 백업 파일은 권한을 `0600`으로 두고 접근을 제한하세요.
