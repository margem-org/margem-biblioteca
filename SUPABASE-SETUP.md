# Ativar contas e sincronização da rotina

1. Crie um projeto no Supabase.
2. No painel, abra **SQL Editor**, execute o conteúdo de `supabase-schema.sql` e confirme que a tabela `routine_state` foi criada.
3. Em **Project Settings → API**, copie a **Project URL** e a chave **anon/public** (ou **publishable**). Não copie a chave `service_role`.
4. Preencha `url` e `anonKey` em `auth-config.js`.
5. Em **Authentication → URL Configuration**, cadastre o endereço publicado do site como Site URL e inclua-o nas Redirect URLs.
6. Publique os arquivos atualizados no GitHub Pages.

O login por e-mail usa a autenticação do Supabase. Se a confirmação por e-mail estiver ligada, a pessoa precisa confirmar o endereço antes de entrar. A tabela usa RLS e cada conta só pode ler e alterar a própria rotina.

Antes de configurar o Supabase, a tela de conta fica desativada. A rotina continua disponível no armazenamento local do navegador.
