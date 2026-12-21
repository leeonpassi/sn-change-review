# Deploy and verify change-review

Use Docker Engine with Compose v2 or Podman with a running Linux VM. Build from this repository root. Python 3.12 on the host is sufficient for credential generation and smoke tests. Run `python3 bootstrap.py` once if .env does not exist. It refuses to overwrite existing credentials. Keep that file private. Compose forwards only the service key map and any configured model URL. Do not print expanded Compose configuration in shared logs.

The default review policy runs without a model. Set OLLAMA_URL in .env only if the model is authorized to process plans. Start with an empty volume to test the missing-evidence interrupt. Use the README reviewer example with the mapped port.

## Docker Compose

```sh
docker compose config --quiet
docker build --target test -t localhost/sn-change-review:test .
docker compose up --build -d --wait
curl -fsS http://127.0.0.1:8102/health
python3 smoke.py localhost/sn-change-review:local
docker compose ps
```

Set HOST_PORT to override 8102. Replace port 8000 in the README examples with the published port. Confirm a valid response using the corresponding role. Health checks probe storage readability only. The smoke test starts two disposable containers in sequence on a separate randomly named volume and checks authenticated state across replacement. It never calls a live model or ServiceNow.

## Podman without Compose

```sh
podman build --target test -t localhost/sn-change-review:test .
podman build --format docker -t localhost/sn-change-review:local .
ENGINE=podman python3 smoke.py localhost/sn-change-review:local
podman run -d --name sn-change-review --read-only --cap-drop=ALL --security-opt=no-new-privileges \
  --env-file .env -p 127.0.0.1:8102:8000 -v sn-change-review-data:/data localhost/sn-change-review:local
```

Use a dedicated environment file containing only ACCESS_KEYS and required provider settings on shared hosts. Protect host and engine access. The image runs as UID 10001. The persistent volume must be writable by this UID. Run one replica and one worker.

## Release checks

1. Check `git status --short`, `git diff --check` and `git remote -v`. Confirm the GitHub owner, visibility, licensing and author identity before pushing. No deployment or registry push runs in CI.
2. The CI workflow validates the adapter syntax and Compose configuration, builds the test and runtime stages and runs the persistence smoke test. Require it on pull requests. The Linux dependency lock uses hashes. Refresh with `uv pip compile --python-version 3.12 --python-platform aarch64-unknown-linux-gnu --generate-hashes requirements.txt -o requirements.lock` and test both target architectures before release.
3. Record the Git revision and immutable image digest. The development base tag is mutable. Pin a reviewed base digest, scan the image and test it in staging before promoting. Follow [operations](OPERATIONS.md) for network and access controls. The ServiceNow [adapter](SERVICENOW.md) requires separate instance configuration.
4. Stop with `docker compose down` or `podman stop sn-change-review`. Preserve the named volume. For rollback restore the matching database snapshot and previous image, then repeat the canary. Never use the volume deletion flag for routine upgrades.
