# Studio에서 발행하기

> Ontological Studio에서 만든 프로젝트를 Platform이 읽을 수 있는 곳에 올립니다. Platform에서 바뀐 데이터를 Studio로 받아오는 방법도 설명합니다.

## 발행 전에 확인할 것

| 항목 | 확인할 내용 |
|---|---|
| Studio 버전 | 0.1.4 이상 |
| 온톨로지 | Studio 안에서 먼저 발행해 둡니다. 발행하지 않은 온톨로지는 고를 수 없습니다 |
| Supabase 주소 | Platform이 쓰는 Supabase의 주소 |
| 토큰 | 그 Supabase의 service_role(secret) 키 |
| 버킷 | `ontologic-projects` 버킷이 만들어져 있어야 합니다([2장](install.html)) |

발행이라는 말이 두 번 나옵니다. Studio **안에서** 하는 발행은 구축한 온톨로지를 확정하는 일입니다. 이 장에서 다루는 **Platform으로** 발행은 확정한 온톨로지를 서버에 올리는 일입니다.

## 발행하기

<ol class="steps" markdown="1">
<li markdown="1">Studio 왼쪽 위의 프로젝트 버튼을 누르고 「Platform 으로 발행…」을 고릅니다.</li>
<li markdown="1">「올리는 곳」에 Supabase 주소, 토큰, 프로젝트 키, 발행자를 넣고 「저장」을 누릅니다. 한 번 저장하면 다음부터는 넣지 않습니다.</li>
<li markdown="1">「올라가는 것」에서 올릴 온톨로지를 확인합니다.</li>
<li markdown="1">「발행」을 누릅니다. 끝나면 발행 순번과 크기, 저장된 위치가 나옵니다.</li>
</ol>

![Studio의 발행 창. 처음에는 올리는 곳을 저장합니다 (발행자 이름은 가렸습니다)](../ontological-studio/img/publish-form.webp)

화면을 따라 하는 자세한 설명은 Studio 튜토리얼의 [Platform으로 발행하기](../ontological-studio/publish-platform.html)에 있습니다.

!!! warning "프로젝트 키는 바꾸지 마세요"
    Platform은 프로젝트 키로 프로젝트를 알아봅니다. 같은 Supabase에 올리는 프로젝트끼리 키가 겹치면 한 프로젝트로 섞입니다. 발행한 뒤에 키를 바꾸면 Platform에서는 새 프로젝트가 됩니다.

## 다시 발행하기

두 번째부터는 지난 발행 뒤에 바뀐 것만 올라갑니다. 바뀐 것이 없으면 「바뀐 것이 없어 올리지 않았습니다」라고 나오고 순번도 늘지 않습니다.

프로젝트 전체를 다시 올리려면 「전체 다시 올리기」를 켜고 발행하세요. 이때도 순번은 이어집니다.

## Platform에서 바뀐 것 받아오기

Platform의 데이터 갱신 작업([17장](data-jobs.html))이 노드나 관계를 바꾸면 Studio에 있는 데이터가 Platform보다 뒤처집니다. 이때 발행 창에 「Platform 에서 바뀐 것」이 나타나고, 받아오기 전에는 발행할 수 없습니다.

<ol class="steps" markdown="1">
<li markdown="1">발행 창에서 「받아오기」를 누릅니다.</li>
<li markdown="1">같은 값을 양쪽에서 다르게 고쳤다면 충돌 목록이 나옵니다. 「Platform 것으로 받기」나 「내 것을 두고 받기」를 고릅니다.</li>
<li markdown="1">받아온 뒤 「발행」을 누릅니다.</li>
</ol>

「내 것을 두고 받기」를 고르면 충돌한 값만 이 PC의 것을 유지하고 나머지는 모두 받습니다. 유지한 값은 다음 발행 때 Platform으로 올라갑니다.

노드와 관계만 받아옵니다. 온톨로지 정의는 Platform에서 바뀌지 않으므로 받아올 일이 없습니다.

## 명령으로 발행하기

Studio와 Platform 저장소가 한 PC에 함께 있으면 명령으로도 발행할 수 있습니다. 자동화할 때 씁니다.

```bash
tools/run ogp_publish --project <Studio 프로젝트 id> --email <관리자 계정>
```

| 옵션 | 뜻 |
|---|---|
| `--full` | 바뀐 것만이 아니라 전체를 올림 |
| `--exclude "<온톨로지>"` | 이 온톨로지는 빼고 올림 |
| `-o <파일>.ogpp` | Storage에 올리지 않고 파일로 저장 |

!!! warning "데이터 갱신을 쓰는 프로젝트는 Studio 앱에서 발행하세요"
    명령은 Platform에서 바뀐 것을 아직 받아오지 않았는지 검사하지 않습니다.

## 발행한 뒤

발행했다고 사용자 화면이 바로 바뀌지는 않습니다. Platform 관리자가 발행본을 불러와 활성화해야 합니다. 다음 장에서 이어집니다.
