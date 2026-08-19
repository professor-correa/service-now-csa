# Simulado ao vivo (estilo Kahoot)

- **Professor:** `/kahoot` — abre a sala, mostra o PIN, controla o ritmo e exibe o pódio.
- **Aluno:** `/kahoot/play` — digita o PIN e o nome, responde nos botões coloridos.

Escopo das questões: **até o Lab 4.3.1** — módulos 0 a 3 dos slides SNAF mais as seções
4.1 (Table administration), 4.2 (Application and access control) e 4.3 (Import data).
O filtro usa o campo `source` de cada questão, então CMDB (4.4), Knowledge, Catálogo,
Flows, Analytics, Update Sets e Security Center ficam de fora automaticamente.

Pontuação: acerto vale de 1000 (instantâneo) a 500 (no estouro do tempo); erro,
acerto parcial em questão de múltipla escolha e não responder valem 0.
20 s por questão, 30 s nas de múltipla escolha.

## Fazendo os celulares dos alunos conectarem

Sem configuração, a sala roda em **modo local** (BroadcastChannel): só sincroniza entre
abas do mesmo navegador. Serve para ensaiar, não para a turma.

Para valer em rede, use o Supabase Realtime — plano gratuito, sem escrever backend e sem
guardar nada: ele só repassa as mensagens entre professor e alunos.

1. Crie um projeto em https://supabase.com (grátis).
2. Em **Project Settings > API**, copie a *Project URL* e a chave *anon public*.
3. Crie um arquivo `.env.local` na raiz:

   ```
   NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...
   ```

4. Reinicie o `npm run dev`. O aviso de "modo local" na tela de abrir sala desaparece.

Nenhuma tabela é criada e nenhuma resposta é gravada no Supabase — o canal é efêmero.
A chave `anon` é pública por design; é a mesma que qualquer app web expõe no navegador.

## Publicando para a turma

O app continua estático. `npm run build` e suba na Vercel (ou onde preferir), lembrando
de cadastrar as duas variáveis `NEXT_PUBLIC_*` no painel do host. Os alunos acessam
`https://seu-dominio/kahoot/play`.
