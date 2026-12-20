# 認証は環境変数 GITHUB_TOKEN（都度発行する Fine-grained PAT）で渡す。
provider "github" {
  owner = "neko3cs"
}
