# genesis-test-package

A minimal Genesis package for integration testing the [packages skill](https://github.com/ianphil/genesis).

## Contents

| Type | Name | Description |
|------|------|-------------|
| Extension | `hello-world` | Registers a `hello_world` tool that returns a greeting |
| Skill | `hello-skill` | A friendly greeting skill |
| Extension | `cron` | Fake — exists to test conflict detection (genesis already owns `cron`) |

## Usage

```bash
# From a genesis-derived agent:
> Install hello-world from ipdelete/genesis-test-package
```

## Testing conflict detection

The registry declares a `cron` extension that intentionally conflicts with the genesis template's `cron`. When installing without `--items`, the packages skill should **skip** `cron` and install the others.
