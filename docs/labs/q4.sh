#!/bin/sh
# Quiz 4 checker - HCL Training, Module 18 Docker.
# It only reads your q4- containers, images and pages. It never changes or removes them.
# Usage inside the docker CLI image: sh -s YOUR-CODE CHECK   (for example: sh -s Q4-1A2B3C 2)
CODE="$1"; CHECK="$2"
PROBE=docker:28.5.2-cli

say()  { printf '%s\n' "$*"; }
ok()   { say "  OK       $*"; }
fail() { say "  NOT YET  $*"; say ""; say "Fix this and run the same command again."; exit 1; }
field()   { docker inspect --format "$2" "$1" 2>/dev/null; }
running() { [ "$(field "$1" '{{.State.Running}}')" = true ]; }
newer()   { awk -v a="$1" -v b="$2" 'BEGIN{exit !((a "") > (b ""))}'; }
# Read a URL from inside a container's own network, so no Windows port is needed.
fetch()   { docker run --rm --network "container:$1" "$PROBE" wget -qO- -T 8 "$2" 2>/dev/null | tr -d '\000'; }
status()  { docker run --rm --network "container:$1" "$PROBE" wget -S -O /dev/null -T 70 "$2" 2>&1 | awk '/^ *HTTP\//{s=$2} END{print s}'; }
flat()    { tr -d ' \r\n\t'; }
service() { docker ps -aq --filter "label=com.docker.compose.project=$1" --filter "label=com.docker.compose.service=$2" | head -n 1; }
port_is() { # container, container port, expected host port
  got=$(docker port "$1" "$2" 2>/dev/null | head -n 1)
  [ "$got" = "127.0.0.1:$3" ] || fail "$4 must map 127.0.0.1:$3 to container port $2. Now: ${got:-no mapping}."
  ok "127.0.0.1:$3 reaches container port $2"
}
no_port() { [ -z "$(docker port "$1" 2>/dev/null)" ] || fail "The API must not publish a Windows port."; ok "The API has no Windows port"; }
need_image() { docker image inspect "$1" >/dev/null 2>&1 || fail "Image $1 does not exist. Build it first."; ok "Image $1 exists"; }
need_running() { [ -n "$1" ] && docker inspect "$1" >/dev/null 2>&1 || fail "$2 does not exist."; running "$1" || fail "$2 is not running. Read its logs."; ok "$2 is running"; }
wait_api() { # container, url. The API can need a few seconds.
  n=0; while [ $n -lt 8 ]; do body=$(fetch "$1" "$2"); [ -n "$body" ] && return 0; n=$((n+1)); sleep 1; done; return 1
}
tasks_ok() { # container, base url, label
  wait_api "$1" "$2/api/tasks" || fail "$3 gave no reply for /api/tasks."
  printf '%s' "$body" | flat | grep -qF "\"title\":\"$CODE\"" || fail "$3 replied, but no task has the exact title $CODE."
  ok "$3 returns your task $CODE"
}
app_ok() { # web container
  fetch "$1" http://127.0.0.1/ | grep -qF "$CODE" || fail "The web page does not show $CODE."
  ok "The web page shows $CODE"
  tasks_ok "$1" http://127.0.0.1 "Nginx"
  fetch "$1" http://127.0.0.1/health | flat | grep -q '"status":"ok"' || fail "/health does not work through Nginx."
  ok "/health works through Nginx"
}
compose_app() { # project: sets api and web
  api=$(service "$1" api); web=$(service "$1" web)
  [ -n "$api" ] || fail "Project $1 has no service named api."
  [ -n "$web" ] || fail "Project $1 has no service named web."
}

printf '%s' "$CODE" | grep -Eq '^Q4-[0-9A-F]{6}$' || fail "Copy the full command from the portal. Your code looks like Q4-1A2B3C."
docker version >/dev/null 2>&1 || fail "Docker is not reachable. Open Docker Desktop and wait for Engine running."
say ""; say "Quiz 4 check $CHECK for $CODE"

case "$CHECK" in
1)
  page=$(wget -qO- -T 8 http://host.docker.internal:8081/index.html 2>/dev/null) || fail "Nothing answers on Windows port 8081. Keep the Python server running."
  ok "A web server answers on Windows port 8081"
  printf '%s' "$page" | tr -d '\000' | grep -qF "$CODE" || fail "index.html does not contain $CODE."
  ok "index.html contains $CODE" ;;
2|3)
  need_running q4-mount "Container q4-mount"
  field q4-mount '{{.Config.Image}}' | grep -q '^nginx' || fail "q4-mount must use the nginx:alpine image."
  mount=$(field q4-mount '{{range .Mounts}}{{.Type}} {{.RW}} {{.Destination}};{{end}}')
  printf '%s' "$mount" | grep -q 'bind false /usr/share/nginx/html' || fail "Mount your page read-only in /usr/share/nginx/html. Now: ${mount:-no mount}."
  ok "Your Windows file is mounted read-only"
  port_is q4-mount 80 8091 q4-mount
  page=$(fetch q4-mount http://127.0.0.1/index.html)
  if [ "$CHECK" = 2 ]; then
    printf '%s' "$page" | grep -qF "$CODE" || fail "The page inside q4-mount does not contain $CODE."
    ok "The page shows $CODE"
  else
    printf '%s' "$page" | grep -qF "$CODE edited" || fail "The page does not show: $CODE edited"
    ok "The page shows your edit"
    started=$(field q4-mount '{{.State.StartedAt}}'); ended=$(field q4-mount '{{.State.FinishedAt}}')
    case "$ended" in 0001*) fail "q4-mount has never been stopped. Stop it, then start it." ;; esac
    newer "$started" "$ended" || fail "Start q4-mount again."
    ok "The same container was stopped and started"
  fi ;;
4)
  need_image q4-html:v1; need_image q4-html:v2
  for v in v1 v2; do
    docker run --rm --entrypoint cat q4-html:$v /usr/share/nginx/html/index.html 2>/dev/null | tr -d '\000' | grep -qF "$CODE $v" || fail "The page inside q4-html:$v does not contain: $CODE $v"
    ok "q4-html:$v contains $CODE $v"
  done ;;
5)
  need_image q4-api:v1
  id=$(docker run -d q4-api:v1 2>/dev/null) || fail "q4-api:v1 does not start."
  trap 'docker rm -f "$id" >/dev/null 2>&1' EXIT
  tasks_ok "$id" http://127.0.0.1:8080 "The API"
  tasks=$(printf '%s' "$body" | flat)
  total=$(printf '%s' "$tasks" | grep -o '"id":' | wc -l | tr -d ' ')
  done_n=$(printf '%s' "$tasks" | grep -o '"isDone":true' | wc -l | tr -d ' ')
  [ "$total" -ge 4 ] || fail "Keep the three old tasks and add yours. /api/tasks returns $total."
  sum=$(fetch "$id" http://127.0.0.1:8080/api/summary | flat)
  [ -n "$sum" ] || fail "/api/summary gives no reply. Add the new endpoint before app.Run()."
  ok "/api/summary replies $sum"
  for pair in "total:$total" "done:$done_n" "pending:$((total-done_n))"; do
    printf '%s' "$sum" | grep -Eq "\"${pair%%:*}\":${pair##*:}[,}]" || fail "/api/summary should give ${pair%%:*} = ${pair##*:}."
  done
  ok "The three counts match your task list" ;;
6)
  need_image q4-sdk:v1; need_image q4-api:v1
  [ -n "$(docker run --rm --entrypoint dotnet q4-sdk:v1 --list-sdks 2>/dev/null)" ] || fail "q4-sdk:v1 has no .NET SDK. Build it with --target build."
  ok "q4-sdk:v1 contains the .NET SDK"
  [ -z "$(docker run --rm --entrypoint dotnet q4-api:v1 --list-sdks 2>/dev/null)" ] || fail "q4-api:v1 still contains the SDK. It must come from the runtime stage."
  ok "q4-api:v1 has the runtime only"
  a=$(docker run --rm --entrypoint sha256sum q4-sdk:v1 /out/TaskBoard.Api.dll 2>/dev/null | cut -c1-64)
  b=$(docker run --rm --entrypoint sha256sum q4-api:v1 /app/TaskBoard.Api.dll 2>/dev/null | cut -c1-64)
  [ -n "$a" ] && [ "$a" = "$b" ] || fail "The two images hold different versions of your API. Build both again from the same api folder."
  ok "Both images hold the same compiled API" ;;
7|8)
  docker network inspect q4-net >/dev/null 2>&1 || fail "Network q4-net does not exist."
  ok "Network q4-net exists"
  need_running q4-task-api "Container q4-task-api"
  field q4-task-api '{{with index .NetworkSettings.Networks "q4-net"}}{{range .Aliases}}[{{.}}]{{end}}{{end}}' | grep -qF '[api]' || fail "q4-task-api must join q4-net with the alias api."
  ok "q4-task-api has the alias api on q4-net"
  no_port q4-task-api
  if [ "$CHECK" = 7 ]; then
    n=0; body=""
    while [ $n -lt 8 ] && [ -z "$body" ]; do body=$(docker run --rm --network q4-net "$PROBE" wget -qO- -T 5 http://api:8080/api/tasks 2>/dev/null); n=$((n+1)); [ -n "$body" ] || sleep 1; done
    printf '%s' "$body" | flat | grep -qF "\"title\":\"$CODE\"" || fail "http://api:8080/api/tasks does not return your task $CODE on q4-net."
    ok "Another container reads $CODE from http://api:8080"
  else
    need_running q4-task-web "Container q4-task-web"
    [ "$(field q4-task-web '{{.Config.Image}}')" = q4-web:v1 ] || fail "q4-task-web must use your image q4-web:v1."
    [ -n "$(field q4-task-web '{{with index .NetworkSettings.Networks "q4-net"}}{{.NetworkID}}{{end}}')" ] || fail "q4-task-web must join q4-net."
    ok "q4-task-web uses q4-web:v1 on q4-net"
    port_is q4-task-web 80 8092 q4-task-web
    app_ok q4-task-web
  fi ;;
9|10)
  if [ "$CHECK" = 9 ]; then project=q4-app; host=8093; else project=q4-fix; host=8094; fi
  compose_app $project
  need_running "$api" "$project service api"; need_running "$web" "$project service web"
  no_port "$api"; port_is "$web" 80 $host "Service web"
  app_ok "$web" ;;
r1)
  compose_app q4-app
  running "$api" && fail "The api service is still running. Stop only api."
  ok "api is stopped"; need_running "$web" "web"
  [ "$(status "$web" http://127.0.0.1/)" = 200 ] || fail "The page itself should still load."
  ok "The page still loads: 200"
  say "  ...      Asking for /api/tasks. This can take a minute."
  code=$(status "$web" http://127.0.0.1/api/tasks)
  case "$code" in 200) fail "/api/tasks still works. Stop only the api service." ;; *) ok "/api/tasks fails: ${code:-no reply}" ;; esac ;;
r2)
  compose_app q4-app
  need_running "$api" "api"; need_running "$web" "web"
  [ "$(docker port "$web" 81 2>/dev/null | head -n 1)" = 127.0.0.1:8093 ] || fail "Port 8093 must point to container port 81 for this experiment. Edit compose.yaml, then run up -d."
  ok "Port 8093 now points to container port 81"
  [ -z "$(fetch "$web" http://127.0.0.1:81/)" ] || fail "Something listens on port 81. Keep nginx.conf on port 80."
  ok "Nothing listens on port 81"
  newer "$(field "$web" '{{.Created}}')" "$(field "$api" '{{.Created}}')" || fail "web was not recreated. Run up -d again."
  ok "web was recreated and api was not" ;;
r3|r4)
  compose_app q4-app
  need_running "$api" "api"; need_running "$web" "web"
  port_is "$web" 80 8093 "Service web"
  app_ok "$web"
  fetch "$web" http://127.0.0.1/ | grep -qF "$CODE new" || fail "The page does not show: $CODE new"
  ok "The page shows $CODE new"
  built=$(docker image inspect --format '{{.Created}}' q4-web:v1 2>/dev/null)
  if [ "$CHECK" = r4 ]; then
    newer "$(field "$api" '{{.Created}}')" "$built" || fail "The api container is older than your last web build. Run down, then up -d."
    ok "Compose created both containers again"
  fi ;;
*) fail "Unknown check. Copy the full command from the portal." ;;
esac

# The answer uses your code and a file that exists only inside this Docker image.
KEY=$(sha256sum /usr/local/bin/docker | cut -c1-64)
say ""; say "PASSED. Your answer for check $CHECK:  $(printf '%s' "$CODE:$CHECK:$KEY" | sha256sum | cut -c1-8)"
