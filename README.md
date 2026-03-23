<p align="center"><code>npm i -g codemasternext/codemasternext-cli</code><br />or <code>brew install --cask codemasternext</code></p>
<p align="center"><strong>CodeMasterNext CLI</strong> is an enhanced AI-powered coding agent that runs locally on your computer.
<p align="center">
  <img src="https://github.com/marshal0004/CodeMasterNext/blob/main/.github/codemasternext-cli-splash.png" alt="CodeMasterNext CLI splash" width="80%" />
</p>
</br>
If you want CodeMasterNext in your code editor (VS Code, Cursor, Windsurf), <a href="https://github.com/marshal0004/CodeMasterNext">install in your IDE.</a>
</br>If you want the desktop app experience, run <code>codemasternext app</code> or visit <a href="https://github.com/marshal0004/CodeMasterNext">the CodeMasterNext App page</a>.
</br>CodeMasterNext is an enhanced AI-powered coding agent.</p>

---

## Quickstart

### Installing and running CodeMasterNext CLI

Install globally with your preferred package manager:

```shell
# Install using npm
npm install -g codemasternext/codemasternext-cli
```

```shell
# Install using Homebrew
brew install --cask codemasternext
```

Then simply run `codemasternext` to get started.

<details>
<summary>You can also go to the <a href="https://github.com/marshal0004/codemasternext/releases/latest">latest GitHub Release</a> and download the appropriate binary for your platform.</summary>

Each GitHub Release contains many executables, but in practice, you likely want one of these:

- macOS
  - Apple Silicon/arm64: `codemasternext-aarch64-apple-darwin.tar.gz`
  - x86_64 (older Mac hardware): `codemasternext-x86_64-apple-darwin.tar.gz`
- Linux
  - x86_64: `codemasternext-x86_64-unknown-linux-musl.tar.gz`
  - arm64: `codemasternext-aarch64-unknown-linux-musl.tar.gz`

Each archive contains a single entry with the platform baked into the name (e.g., `codemasternext-x86_64-unknown-linux-musl`), so you likely want to rename it to `codemasternext` after extracting it.

</details>

### Using Codex with your ChatGPT plan

Run `codemasternext` and select **Sign in with ChatGPT**. 

You can also use Codex with an API key, but this requires [additional setup](https://developers.openai.com/codemasternext/auth#sign-in-with-an-api-key).

## Docs

- [**Codex Documentation**](https://developers.openai.com/codemasternext)
- [**Contributing**](./docs/contributing.md)
- [**Installing & building**](./docs/install.md)
- [**Open source fund**](./docs/open-source-fund.md)

This repository is licensed under the [Apache-2.0 License](LICENSE).
