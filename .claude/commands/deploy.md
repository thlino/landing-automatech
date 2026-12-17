# /deploy — Deploy da Landing Page no EasyPanel

Execute o deploy da landing page Automatech no EasyPanel seguindo estes passos:

## Pré-deploy
1. Verificar se há alterações não commitadas: `git status`
2. Se houver, commitar: `git add -A && git commit -m "feat: <descrição>"`
3. Fazer push para o repositório: `git push origin main`

## No EasyPanel
4. Acessar o EasyPanel (pedir URL ao Thomaz se não souber)
5. Localizar o serviço `landing-automatech`
6. Clicar em **Deploy** (ou **Redeploy** se já estiver rodando)
7. Aguardar o build concluir (observar logs)

## Verificação pós-deploy
8. Abrir a URL de produção no navegador
9. Testar:
   - Hero section carrega
   - Formulário de diagnóstico abre WhatsApp corretamente
   - Popup de saída aparece após 25s
   - Layout mobile está correto (testar em 375 px)

## Atenção
- Nunca alterar variáveis de ambiente no EasyPanel sem o Thomaz pedir
- Número de WhatsApp em produção: 5518996950285
