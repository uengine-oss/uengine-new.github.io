# AI 도구 연결하기 (MCP)

> Claude Code나 Claude Desktop 같은 AI 도구에서 Platform의 온톨로지를 조회합니다. 원하면 액션까지 맡길 수 있습니다.

## 토큰 발급

<ol class="steps" markdown="1">
<li markdown="1">**MCP 연결**을 엽니다.</li>
<li markdown="1">「새 토큰」에 이름을 넣습니다. 나중에 구분할 수 있게 “내 노트북 Claude Code”처럼 쓰세요.</li>
<li markdown="1">기본 온톨로지와 기간(30·90·180·365일)을 고릅니다.</li>
<li markdown="1">「발급」을 누르고 나온 토큰을 복사합니다.</li>
</ol>

![발급 직후의 화면. 붙여 넣을 명령과 설정이 함께 나옵니다 (토큰은 가렸습니다)](img/mcp-issued.webp)

!!! warning "토큰은 한 번만 보입니다"
    창을 닫으면 다시 볼 수 없습니다. 잃어버렸다면 폐기하고 새로 발급하세요. 토큰을 가진 사람은 내 권한으로 온톨로지를 조회할 수 있으니 저장소나 메신저에 올리지 마세요.

## Claude Code에 연결하기

```bash
claude mcp add --transport http ogp "http://<서버>:29080/mcp" \
  --header "Authorization: Bearer ogp_…"
```

설정 파일(JSON)을 쓰는 도구에는 다음 내용을 넣습니다.

```json
{
  "mcpServers": {
    "ogp": {
      "type": "http",
      "url": "http://<서버>:29080/mcp",
      "headers": { "Authorization": "Bearer ogp_…" }
    }
  }
}
```

연결했으면 “내가 볼 수 있는 온톨로지 목록을 보여 줘”라고 물어 확인하세요.

## 조회 도구

모든 토큰에서 쓸 수 있습니다.

| 도구 | 하는 일 |
|---|---|
| `ontology_list` | 볼 수 있는 온톨로지 목록 |
| `ontology_get_schema` | 클래스, 관계, 액션 정의 |
| `ontology_list_entities` | 클래스의 인스턴스 목록 |
| `ontology_resolve_entity` | 이름으로 인스턴스 찾기 |
| `ontology_graph_cypher` | 읽기 전용 Cypher 실행. `valid_at`, `system_at`으로 과거 조회 |
| `ontology_entity_history` | 인스턴스 하나의 변경 이력 |
| `ontology_query` | 자연어 질의. 프로젝트의 LLM 키를 씀 |

데이터를 바꾸는 Cypher는 거절합니다. 한 번에 받는 결과는 5,000행까지입니다.

## 액션 도구

토큰을 발급할 때 「액션 허용」을 켜면 다음 도구가 추가됩니다. 이미 발급한 토큰도 「내 토큰」에서 켜고 끌 수 있습니다.

| 도구 | 하는 일 |
|---|---|
| `ontology_list_actions` | 할 수 있는 액션 목록 |
| `ontology_plan_action` | 계획 세우기 |
| `ontology_get_plan` | 계획 내용 확인 |
| `ontology_approve_plan` | 승인 |
| `ontology_reject_plan` | 거부 |
| `ontology_execute_plan` | 실행 |
| `ontology_get_run` | 실행 결과 확인 |
| `ontology_compensate_run` | 취소(보상) |
| `ontology_list_action_runs` | 실행 기록 |

![액션 허용 토큰. 「내 토큰」에서 허용 여부를 바꿀 수 있습니다](img/mcp-actions.webp)

!!! warning "액션 허용 토큰은 신중하게 쓰세요"
    이 토큰을 쓰는 AI 도구는 **내 이름으로** 업무 시스템을 바꿀 수 있습니다. 화면에서와 달리 승인 도구도 AI가 부를 수 있습니다. AI 도구에서 “도구를 쓰기 전에 확인” 설정을 끄지 마세요. 조회만 할 때는 액션 허용이 없는 토큰을 따로 써야 안전합니다.

할 수 있는 일은 내 권한을 넘지 않습니다. 승인 권한이 없는 사람의 토큰으로 승인하면 `forbidden`이 나옵니다.

## 토큰 관리

「내 토큰」에는 만든 날, 만료일, 마지막 사용 시각이 나옵니다. 쓰지 않는 토큰은 「폐기」하세요. 폐기하거나 만료된 토큰으로 접속하면 `401`이 나옵니다.

Platform 관리자는 **관리 › 사용자 · 키**에서 모든 사용자의 토큰을 보고 폐기할 수 있습니다.
