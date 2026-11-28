# Componentes

Cada componente usa as variáveis de `tokens.css` e as classes de `bundle.css`. A marcação abaixo é a de referência: copie e troque só o texto.

## Logo

Grupo: Marca — padrão sobre carbon · alternativa para seção clara

O logo da Thinkng: balão de fala com "T." e ponto magenta, ao lado do wordmark "Thinkng" com "ng" em magenta.

- **Padrão:** `thinkng-logo-on-dark.svg` sobre carbon (`bg`, `surface`): balão e "Think" em areia, T em carbon.
- **Alternativa:** `thinkng-logo.svg` só em `.light-section` e em impressão. Os arquivos estão no grupo **Logos**, em Recursos.
- `.logo-img` fixa a altura em 40px (`logo-height`), como no header e no footer. Mínimo de 24px.
- `.logo-symbol` é o balão sozinho, 40×40px: avatar, favicon, ícone de app (padrão `thinkng-symbol-on-dark.svg`). Mínimo de 16px.
- Regras de grafia e de tratamento do "ng": ver a seção **Nome e marca**.

```html
<div style="display:grid;grid-template-columns:1fr 1fr">
  <div style="display:flex;align-items:center;gap:24px;padding:42px 28px;background:var(--bg)">
    <span class="logo"><svg class="logo-img" style="height:44px" viewBox="0 0 415.1 120" role="img" aria-label="Thinkng"><path fill="#F5F0E8" d="M30 8H90A22 22 0 0 1 112 30V70A22 22 0 0 1 90 92H56L32 113.5Q29 116 29.6 112L33 92H30A22 22 0 0 1 8 70V30A22 22 0 0 1 30 8Z"/><path fill="#26282B" transform="translate(30.73 72.55)" d="M1.9375 -36.24005681818182V-45.09090909090909H40.04900568181819V-36.24005681818182H26.376420454545457V0.0H15.632102272727273V-36.24005681818182Z"/><circle fill="#FB1A48" cx="80.27" cy="65.75" r="6.8"/><g transform="translate(140 75.45)"><path fill="#F5F0E8" d="M2.4857954545454546 -42.03480113636363V-50.90909090909091H44.296875V-42.03480113636363H28.7109375V0.0H18.071732954545453V-42.03480113636363Z"/><path fill="#F5F0E8" d="M59.84801136363636 -22.073863636363637V0.0H49.25852272727273V-50.90909090909091H59.54971590909091V-31.4453125H59.997159090909086Q61.28977272727273 -34.82599431818181 64.17329545454545 -36.75248579545455Q67.05681818181819 -38.67897727272727 71.40696022727272 -38.67897727272727Q75.38423295454545 -38.67897727272727 78.35475852272728 -36.95134943181818Q81.3252840909091 -35.223721590909086 82.97833806818181 -32.00461647727273Q84.63139204545453 -28.785511363636363 84.6065340909091 -24.311079545454543V0.0H74.01704545454545V-22.421875Q74.0419034090909 -25.951704545454543 72.23970170454545 -27.915482954545453Q70.4375 -29.879261363636363 67.2059659090909 -29.879261363636363Q65.04332386363636 -29.879261363636363 63.39026988636363 -28.959517045454547Q61.73721590909091 -28.039772727272727 60.80504261363636 -26.28728693181818Q59.87286931818181 -24.534801136363637 59.84801136363636 -22.073863636363637Z"/><path fill="#F5F0E8" d="M91.2088068181818 0.0V-38.18181818181818H101.79829545454544V0.0ZM96.52840909090908 -43.10369318181818Q94.16690340909089 -43.10369318181818 92.48899147727272 -44.68217329545455Q90.81107954545453 -46.26065340909091 90.81107954545453 -48.47301136363636Q90.81107954545453 -50.66051136363636 92.48899147727272 -52.23899147727272Q94.16690340909089 -53.817471590909086 96.52840909090908 -53.817471590909086Q98.88991477272725 -53.817471590909086 100.56782670454544 -52.23899147727272Q102.24573863636363 -50.66051136363636 102.24573863636363 -48.47301136363636Q102.24573863636363 -46.26065340909091 100.56782670454544 -44.68217329545455Q98.88991477272725 -43.10369318181818 96.52840909090908 -43.10369318181818Z"/><path fill="#F5F0E8" d="M119.08948863636363 -22.073863636363637V0.0H108.49999999999999V-38.18181818181818H118.59232954545453V-31.4453125H119.03977272727272Q120.3075284090909 -34.77627840909091 123.29048295454545 -36.72762784090909Q126.2734375 -38.67897727272727 130.52414772727272 -38.67897727272727Q134.50142045454544 -38.67897727272727 137.45951704545453 -36.93892045454545Q140.41761363636363 -35.19886363636363 142.05823863636363 -31.97975852272727Q143.69886363636363 -28.760653409090907 143.69886363636363 -24.311079545454543V0.0H133.109375V-22.421875Q133.13423295454544 -25.92684659090909 131.31960227272725 -27.903053977272727Q129.5049715909091 -29.879261363636363 126.3231534090909 -29.879261363636363Q124.18536931818181 -29.879261363636363 122.55717329545453 -28.959517045454547Q120.92897727272727 -28.039772727272727 120.02166193181817 -26.28728693181818Q119.11434659090908 -24.534801136363637 119.08948863636363 -22.073863636363637Z"/><path fill="#F5F0E8" d="M159.87144886363635 -10.987215909090908 159.8963068181818 -23.68963068181818H161.4375L173.66761363636363 -38.18181818181818H185.8231534090909L169.39204545454544 -18.991477272727273H166.88139204545453ZM150.2762784090909 0.0V-50.90909090909091H160.86576704545453V0.0ZM174.13991477272725 0.0 162.9041193181818 -16.62997159090909 169.9637784090909 -24.112215909090907 186.54403409090907 0.0Z"/><path fill="#FB1A48" d="M199.8330965909091 -22.073863636363637V0.0H189.24360795454547V-38.18181818181818H199.3359375V-31.4453125H199.7833806818182Q201.05113636363637 -34.77627840909091 204.03409090909093 -36.72762784090909Q207.01704545454547 -38.67897727272727 211.2677556818182 -38.67897727272727Q215.2450284090909 -38.67897727272727 218.203125 -36.93892045454545Q221.1612215909091 -35.19886363636363 222.8018465909091 -31.97975852272727Q224.4424715909091 -28.760653409090907 224.4424715909091 -24.311079545454543V0.0H213.85298295454547V-22.421875Q213.8778409090909 -25.92684659090909 212.06321022727275 -27.903053977272727Q210.24857954545456 -29.879261363636363 207.06676136363637 -29.879261363636363Q204.92897727272728 -29.879261363636363 203.30078125 -28.959517045454547Q201.67258522727272 -28.039772727272727 200.76526988636363 -26.28728693181818Q199.85795454545456 -24.534801136363637 199.8330965909091 -22.073863636363637Z"/><path fill="#FB1A48" d="M248.2215909090909 15.113636363636363Q243.0759943181818 15.113636363636363 239.40944602272725 13.709161931818182Q235.74289772727272 12.3046875 233.5802556818182 9.893465909090908Q231.41761363636363 7.4822443181818175 230.7713068181818 4.474431818181818L240.5653409090909 3.156960227272727Q241.0127840909091 4.300426136363636 241.9822443181818 5.294744318181818Q242.95170454545456 6.2890625 244.55504261363637 6.898082386363637Q246.1583806818182 7.5071022727272725 248.47017045454547 7.5071022727272725Q251.92542613636363 7.5071022727272725 254.17507102272728 5.829190340909091Q256.42471590909093 4.151278409090909 256.42471590909093 0.22372159090909088V-6.761363636363636H255.97727272727272Q255.28125 -5.170454545454545 253.88920454545456 -3.753551136363636Q252.4971590909091 -2.336647727272727 250.3096590909091 -1.4417613636363635Q248.1221590909091 -0.546875 245.08948863636363 -0.546875Q240.7890625 -0.546875 237.2716619318182 -2.547940340909091Q233.75426136363637 -4.549005681818182 231.67862215909093 -8.687855113636363Q229.60298295454547 -12.826704545454545 229.60298295454547 -19.165482954545453Q229.60298295454547 -25.65340909090909 231.7159090909091 -30.003551136363633Q233.82883522727272 -34.35369318181818 237.34623579545456 -36.51633522727273Q240.86363636363637 -38.67897727272727 245.0646306818182 -38.67897727272727Q248.2713068181818 -38.67897727272727 250.43394886363637 -37.59765625Q252.5965909090909 -36.51633522727273 253.92649147727275 -34.91299715909091Q255.25639204545456 -33.309659090909086 255.97727272727272 -31.768465909090907H256.375V-38.18181818181818H266.88991477272725V0.3728693181818182Q266.88991477272725 5.245028409090909 264.5035511363636 8.526278409090908Q262.1171875 11.807528409090908 257.90376420454544 13.460582386363637Q253.6903409090909 15.113636363636363 248.2215909090909 15.113636363636363ZM248.4453125 -8.501420454545453Q251.0056818181818 -8.501420454545453 252.7830255681818 -9.781605113636363Q254.5603693181818 -11.061789772727272 255.5174005681818 -13.460582386363637Q256.4744318181818 -15.859375 256.4744318181818 -19.215198863636363Q256.4744318181818 -22.571022727272727 255.52982954545456 -25.044389204545453Q254.58522727272728 -27.51775568181818 252.79545454545456 -28.88494318181818Q251.0056818181818 -30.25213068181818 248.4453125 -30.25213068181818Q245.83522727272728 -30.25213068181818 244.04545454545456 -28.84765625Q242.2556818181818 -27.443181818181817 241.3359375 -24.95738636363636Q240.4161931818182 -22.471590909090907 240.4161931818182 -19.215198863636363Q240.4161931818182 -15.909090909090908 241.34836647727275 -13.510298295454545Q242.28053977272728 -11.111505681818182 244.05788352272728 -9.806463068181817Q245.83522727272728 -8.501420454545453 248.4453125 -8.501420454545453Z"/></g></svg></span>
    <svg class="logo-symbol" viewBox="0 0 120.0 120" role="img" aria-label="Thinkng"><path fill="#F5F0E8" d="M30 8H90A22 22 0 0 1 112 30V70A22 22 0 0 1 90 92H56L32 113.5Q29 116 29.6 112L33 92H30A22 22 0 0 1 8 70V30A22 22 0 0 1 30 8Z"/><path fill="#26282B" transform="translate(30.73 72.55)" d="M1.9375 -36.24005681818182V-45.09090909090909H40.04900568181819V-36.24005681818182H26.376420454545457V0.0H15.632102272727273V-36.24005681818182Z"/><circle fill="#FB1A48" cx="80.27" cy="65.75" r="6.8"/></svg>
  </div>
  <div style="display:flex;align-items:center;gap:24px;padding:42px 28px;background:var(--light-section)">
    <span class="logo"><svg class="logo-img" style="height:44px" viewBox="0 0 415.1 120" role="img" aria-label="Thinkng"><path fill="#26282B" d="M30 8H90A22 22 0 0 1 112 30V70A22 22 0 0 1 90 92H56L32 113.5Q29 116 29.6 112L33 92H30A22 22 0 0 1 8 70V30A22 22 0 0 1 30 8Z"/><path fill="#F5F0E8" transform="translate(30.73 72.55)" d="M1.9375 -36.24005681818182V-45.09090909090909H40.04900568181819V-36.24005681818182H26.376420454545457V0.0H15.632102272727273V-36.24005681818182Z"/><circle fill="#FB1A48" cx="80.27" cy="65.75" r="6.8"/><g transform="translate(140 75.45)"><path fill="#26282B" d="M2.4857954545454546 -42.03480113636363V-50.90909090909091H44.296875V-42.03480113636363H28.7109375V0.0H18.071732954545453V-42.03480113636363Z"/><path fill="#26282B" d="M59.84801136363636 -22.073863636363637V0.0H49.25852272727273V-50.90909090909091H59.54971590909091V-31.4453125H59.997159090909086Q61.28977272727273 -34.82599431818181 64.17329545454545 -36.75248579545455Q67.05681818181819 -38.67897727272727 71.40696022727272 -38.67897727272727Q75.38423295454545 -38.67897727272727 78.35475852272728 -36.95134943181818Q81.3252840909091 -35.223721590909086 82.97833806818181 -32.00461647727273Q84.63139204545453 -28.785511363636363 84.6065340909091 -24.311079545454543V0.0H74.01704545454545V-22.421875Q74.0419034090909 -25.951704545454543 72.23970170454545 -27.915482954545453Q70.4375 -29.879261363636363 67.2059659090909 -29.879261363636363Q65.04332386363636 -29.879261363636363 63.39026988636363 -28.959517045454547Q61.73721590909091 -28.039772727272727 60.80504261363636 -26.28728693181818Q59.87286931818181 -24.534801136363637 59.84801136363636 -22.073863636363637Z"/><path fill="#26282B" d="M91.2088068181818 0.0V-38.18181818181818H101.79829545454544V0.0ZM96.52840909090908 -43.10369318181818Q94.16690340909089 -43.10369318181818 92.48899147727272 -44.68217329545455Q90.81107954545453 -46.26065340909091 90.81107954545453 -48.47301136363636Q90.81107954545453 -50.66051136363636 92.48899147727272 -52.23899147727272Q94.16690340909089 -53.817471590909086 96.52840909090908 -53.817471590909086Q98.88991477272725 -53.817471590909086 100.56782670454544 -52.23899147727272Q102.24573863636363 -50.66051136363636 102.24573863636363 -48.47301136363636Q102.24573863636363 -46.26065340909091 100.56782670454544 -44.68217329545455Q98.88991477272725 -43.10369318181818 96.52840909090908 -43.10369318181818Z"/><path fill="#26282B" d="M119.08948863636363 -22.073863636363637V0.0H108.49999999999999V-38.18181818181818H118.59232954545453V-31.4453125H119.03977272727272Q120.3075284090909 -34.77627840909091 123.29048295454545 -36.72762784090909Q126.2734375 -38.67897727272727 130.52414772727272 -38.67897727272727Q134.50142045454544 -38.67897727272727 137.45951704545453 -36.93892045454545Q140.41761363636363 -35.19886363636363 142.05823863636363 -31.97975852272727Q143.69886363636363 -28.760653409090907 143.69886363636363 -24.311079545454543V0.0H133.109375V-22.421875Q133.13423295454544 -25.92684659090909 131.31960227272725 -27.903053977272727Q129.5049715909091 -29.879261363636363 126.3231534090909 -29.879261363636363Q124.18536931818181 -29.879261363636363 122.55717329545453 -28.959517045454547Q120.92897727272727 -28.039772727272727 120.02166193181817 -26.28728693181818Q119.11434659090908 -24.534801136363637 119.08948863636363 -22.073863636363637Z"/><path fill="#26282B" d="M159.87144886363635 -10.987215909090908 159.8963068181818 -23.68963068181818H161.4375L173.66761363636363 -38.18181818181818H185.8231534090909L169.39204545454544 -18.991477272727273H166.88139204545453ZM150.2762784090909 0.0V-50.90909090909091H160.86576704545453V0.0ZM174.13991477272725 0.0 162.9041193181818 -16.62997159090909 169.9637784090909 -24.112215909090907 186.54403409090907 0.0Z"/><path fill="#FB1A48" d="M199.8330965909091 -22.073863636363637V0.0H189.24360795454547V-38.18181818181818H199.3359375V-31.4453125H199.7833806818182Q201.05113636363637 -34.77627840909091 204.03409090909093 -36.72762784090909Q207.01704545454547 -38.67897727272727 211.2677556818182 -38.67897727272727Q215.2450284090909 -38.67897727272727 218.203125 -36.93892045454545Q221.1612215909091 -35.19886363636363 222.8018465909091 -31.97975852272727Q224.4424715909091 -28.760653409090907 224.4424715909091 -24.311079545454543V0.0H213.85298295454547V-22.421875Q213.8778409090909 -25.92684659090909 212.06321022727275 -27.903053977272727Q210.24857954545456 -29.879261363636363 207.06676136363637 -29.879261363636363Q204.92897727272728 -29.879261363636363 203.30078125 -28.959517045454547Q201.67258522727272 -28.039772727272727 200.76526988636363 -26.28728693181818Q199.85795454545456 -24.534801136363637 199.8330965909091 -22.073863636363637Z"/><path fill="#FB1A48" d="M248.2215909090909 15.113636363636363Q243.0759943181818 15.113636363636363 239.40944602272725 13.709161931818182Q235.74289772727272 12.3046875 233.5802556818182 9.893465909090908Q231.41761363636363 7.4822443181818175 230.7713068181818 4.474431818181818L240.5653409090909 3.156960227272727Q241.0127840909091 4.300426136363636 241.9822443181818 5.294744318181818Q242.95170454545456 6.2890625 244.55504261363637 6.898082386363637Q246.1583806818182 7.5071022727272725 248.47017045454547 7.5071022727272725Q251.92542613636363 7.5071022727272725 254.17507102272728 5.829190340909091Q256.42471590909093 4.151278409090909 256.42471590909093 0.22372159090909088V-6.761363636363636H255.97727272727272Q255.28125 -5.170454545454545 253.88920454545456 -3.753551136363636Q252.4971590909091 -2.336647727272727 250.3096590909091 -1.4417613636363635Q248.1221590909091 -0.546875 245.08948863636363 -0.546875Q240.7890625 -0.546875 237.2716619318182 -2.547940340909091Q233.75426136363637 -4.549005681818182 231.67862215909093 -8.687855113636363Q229.60298295454547 -12.826704545454545 229.60298295454547 -19.165482954545453Q229.60298295454547 -25.65340909090909 231.7159090909091 -30.003551136363633Q233.82883522727272 -34.35369318181818 237.34623579545456 -36.51633522727273Q240.86363636363637 -38.67897727272727 245.0646306818182 -38.67897727272727Q248.2713068181818 -38.67897727272727 250.43394886363637 -37.59765625Q252.5965909090909 -36.51633522727273 253.92649147727275 -34.91299715909091Q255.25639204545456 -33.309659090909086 255.97727272727272 -31.768465909090907H256.375V-38.18181818181818H266.88991477272725V0.3728693181818182Q266.88991477272725 5.245028409090909 264.5035511363636 8.526278409090908Q262.1171875 11.807528409090908 257.90376420454544 13.460582386363637Q253.6903409090909 15.113636363636363 248.2215909090909 15.113636363636363ZM248.4453125 -8.501420454545453Q251.0056818181818 -8.501420454545453 252.7830255681818 -9.781605113636363Q254.5603693181818 -11.061789772727272 255.5174005681818 -13.460582386363637Q256.4744318181818 -15.859375 256.4744318181818 -19.215198863636363Q256.4744318181818 -22.571022727272727 255.52982954545456 -25.044389204545453Q254.58522727272728 -27.51775568181818 252.79545454545456 -28.88494318181818Q251.0056818181818 -30.25213068181818 248.4453125 -30.25213068181818Q245.83522727272728 -30.25213068181818 244.04545454545456 -28.84765625Q242.2556818181818 -27.443181818181817 241.3359375 -24.95738636363636Q240.4161931818182 -22.471590909090907 240.4161931818182 -19.215198863636363Q240.4161931818182 -15.909090909090908 241.34836647727275 -13.510298295454545Q242.28053977272728 -11.111505681818182 244.05788352272728 -9.806463068181817Q245.83522727272728 -8.501420454545453 248.4453125 -8.501420454545453Z"/></g></svg></span>
    <svg class="logo-symbol" viewBox="0 0 120.0 120" role="img" aria-label="Thinkng"><path fill="#26282B" d="M30 8H90A22 22 0 0 1 112 30V70A22 22 0 0 1 90 92H56L32 113.5Q29 116 29.6 112L33 92H30A22 22 0 0 1 8 70V30A22 22 0 0 1 30 8Z"/><path fill="#F5F0E8" transform="translate(30.73 72.55)" d="M1.9375 -36.24005681818182V-45.09090909090909H40.04900568181819V-36.24005681818182H26.376420454545457V0.0H15.632102272727273V-36.24005681818182Z"/><circle fill="#FB1A48" cx="80.27" cy="65.75" r="6.8"/></svg>
  </div>
</div>
```

## BackToTop

Grupo: Ações — botão flutuante de voltar ao topo

Botão quadrado de 44px em `surface-raised`, borda `line` e `shadow-card`, com seta para cima em areia. No site fica fixo no canto inferior direito e aparece depois de rolar.

- Posicione com `position: fixed; right: 24px; bottom: 24px` (o consumidor decide quando mostrar).
- `aria-label="Voltar ao topo"`. No hover sobe 2px, sem mudar cor.

```html
<div style="padding:24px;background:var(--bg)">
<div style="display:flex;justify-content:flex-end"><button class="back-to-top" aria-label="Voltar ao topo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l7-7 7 7M12 19V5"/></svg></button></div>
</div>
```

## Button

Grupo: Ações — btn-accent · btn-primary · btn-secondary · btn-small, sobre carbon e na seção clara

Botão/link de ação com raio de 8px, altura mínima de 48px e rótulo Inter 700. Sobre carbon por padrão.

- **`.btn .btn-accent`** — o CTA principal ("Avaliar minha empresa", "Agendar conversa"). Fundo `accent` #FB1A48, rótulo em areia (`fg`) a **19px**: 3.5:1, que passa como texto grande. Um por área visível. Vale no header também: `.btn-small` não reduz o rótulo do botão magenta.
- **`.btn .btn-primary`** — ação forte neutra: fundo areia (`fg`), texto carbon (`bg`), 13:1.
- **`.btn .btn-secondary`** — ação secundária: vidro escuro (`glass-control`, blur 12px), borda `border-control` (areia a 45%, ≥3.3:1), texto areia.
- **`.btn-small`** — modificador para o header: 38px de altura, padding 14px, 0.84rem (exceto no `.btn-accent`).
- **Hover:** nenhuma cor muda, o magenta menos ainda. O botão sobe 2px (`translateY(-2px)`) e ganha `shadow-lift`, uma sombra mais escura que o fundo.
- Em `.light-section`: o primário vira carbon com texto areia e o secundário vira contorno carbon.
- Botão magenta sobre `surface-raised` (2.9:1 de borda) só funciona porque o rótulo é grande e legível; prefira colocá-lo sobre `bg` ou `surface`.
- Ícone opcional à esquerda com gap 10px (o site usa Lucide).

```html
<div style="display:flex;flex-wrap:wrap;gap:14px;align-items:center;padding:24px;background:var(--bg)">
  <a class="btn btn-accent" href="#">Avaliar minha empresa</a>
  <a class="btn btn-primary" href="#">Liberar downloads</a>
  <a class="btn btn-secondary" href="#">Agendar conversa</a>
  <a class="btn btn-accent btn-small" href="#">Avaliar minha empresa</a>
</div>
<div class="light-section" style="display:flex;flex-wrap:wrap;gap:14px;align-items:center;padding:24px">
  <a class="btn btn-accent" href="#">Avaliar minha empresa</a>
  <a class="btn btn-primary" href="#">Liberar downloads</a>
  <a class="btn btn-secondary" href="#">Agendar conversa</a>
</div>
```

## IconButton

Grupo: Ações — botão só com ícone, nos três estilos

Botão quadrado só com ícone: soma `.btn-icon` a qualquer variante de `.btn` (48px, ou 38px com `.btn-small`).

- Sempre com `aria-label` descrevendo a ação; o ícone leva `aria-hidden="true"`.
- Ícone Lucide de 20px, traço 2, na cor do rótulo da variante.
- Use `data-tooltip` (ver Tooltip) quando o ícone não for óbvio.
- Prefira o botão com texto para a ação principal da tela.

```html
<div style="padding:24px;background:var(--bg)">
<div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap">
  <button class="btn btn-accent btn-icon" aria-label="Agendar conversa"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM16 2v4M8 2v4M3 10h18"/></svg></button>
  <button class="btn btn-primary btn-icon" aria-label="Baixar material"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg></button>
  <button class="btn btn-secondary btn-icon" aria-label="Buscar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 3a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM21 21l-4.3-4.3"/></svg></button>
  <button class="btn btn-secondary btn-icon btn-small" aria-label="Fechar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
  <button class="btn btn-secondary btn-icon btn-small" aria-label="Mais opções"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 12h.01M19 12h.01M5 12h.01"/></svg></button>
</div>
</div>
```

## LinkButton

Grupo: Ações — ação em texto, como “Marcar todos” no site

Ação secundária em forma de link: `.link-button` (em `<button>`) ou `.mail-link` (em `<a>`). Texto em areia, peso 700, sublinhado magenta de 2px.

- O destaque vem do sublinhado, não da cor do texto: o rótulo é pequeno demais para magenta.
- No site: "Marcar todos" nos materiais e "Enviar e-mail" no contato.
- Em `.light-section` o texto vira `ink`.

```html
<div style="display:grid;grid-template-columns:1fr 1fr">
<div style="padding:24px;background:var(--bg)">
<div style="display:flex;gap:24px;flex-wrap:wrap"><button class="link-button" type="button">Marcar todos</button><a class="mail-link" href="#">Enviar e-mail</a></div>
</div>
<div class="light-section" style="padding:24px"><div style="display:flex;gap:24px;flex-wrap:wrap"><button class="link-button" type="button">Marcar todos</button><a class="mail-link" href="#">Enviar e-mail</a></div></div>
</div>
```

## Code

Grupo: Tipografia — bloco de código, código em linha e tecla

Código e teclas: `<pre class="code">` para blocos, `<code>` em linha (fundo `surface-raised`) e `<kbd>` para teclas.

- Fonte monoespaçada do sistema; o restante da interface continua em Inter.
- Blocos em `bg` com borda `line`; rolam na horizontal em vez de quebrar.

```html
<div style="padding:24px;background:var(--bg)">
<div style="display:grid;gap:14px">
<pre class="code">&lt;link rel="stylesheet" href="tokens.css"&gt;
&lt;link rel="stylesheet" href="bundle.css"&gt;</pre>
<p style="margin:0">Use a classe <code>.btn-accent</code> no CTA principal. Na autoavaliação, use as teclas <kbd>1</kbd> a <kbd>5</kbd> para responder.</p>
</div>
</div>
```

## Eyebrow

Grupo: Tipografia — rótulo acima de títulos, sobre carbon e na seção clara

Rótulo curto em caixa alta acima de um título: Inter 800, 0.76rem, `letter-spacing: 0.08em`, texto em areia (`fg`, 13:1) com um traço magenta de 16×2px à esquerda.

- O texto é pequeno demais para magenta (o `accent` dá 3.8:1 sobre carbon), então o destaque é o traço, não a cor das letras.
- Mesma regra serve `.panel-kicker` e `.offer-index` (ex.: "01", "02", "03" nas frentes de atuação).
- Em `.light-section` o texto vira `ink` (carbon) e o traço continua magenta.
- Mantém-se curto (2–5 palavras) e nunca carrega informação que não esteja no título.

```html
<div style="display:grid;grid-template-columns:1fr 1fr">
  <div style="padding:24px;background:var(--bg)"><p class="eyebrow">Consultoria especializada em IA</p><h2 style="margin:8px 0 0;font-size:1.9rem;font-weight:550;line-height:1.05">Ativamos a IA dentro da sua empresa.</h2></div>
  <div class="light-section" style="padding:24px"><p class="eyebrow">Como atuamos</p><h2 style="margin:8px 0 0;font-size:1.9rem;font-weight:550;line-height:1.05">Quatro frentes, da avaliação à construção.</h2></div>
</div>
```

## Quote

Grupo: Tipografia — citação com aspas grandes em magenta

Citação em destaque: `<figure class="quote">` com `<blockquote><p>` e `<figcaption>`. As aspas são um gráfico de 3rem em magenta (passa como elemento grande); o texto fica em areia.

- Sem borda lateral colorida: a marca evita cards com borda à esquerda.
- Só cite pessoas e clientes com autorização. Nunca invente depoimentos.

```html
<div style="padding:28px;background:var(--surface)">
<figure class="quote"><blockquote style="margin:0"><p>Think, de pensar o problema. ng, de engineering.</p></blockquote><figcaption>Frase de origem do nome Thinkng</figcaption></figure>
</div>
```

## SectionHeading

Grupo: Tipografia — abertura de seção: eyebrow, título e lead

Abertura de seção do site: `.section-heading` com eyebrow, h2 (`text-h2`, peso 550, máx. 26ch) e parágrafo de apoio (`.lead`, `fg-muted`). Margem de `space-heading` (28px) abaixo.

- Título com ponto final, uma ideia só.
- O parágrafo é opcional e não repete o título.
- Funciona em `bg`, `surface` e `.light-section` (título em `ink`, texto em `ink-muted`).

```html
<div style="display:grid;grid-template-columns:1fr 1fr">
<div style="padding:24px;background:var(--bg)">
<header class="section-heading" style="margin:0"><p class="eyebrow">Como atuamos</p><h2>Quatro frentes, da avaliação à construção.</h2><p>A consultoria é a nossa entrega principal. Quando faz sentido construir, lideramos a parte técnica com parceiros de execução.</p></header>
</div>
<div class="light-section" style="padding:24px"><header class="section-heading" style="margin:0"><p class="eyebrow">Método</p><h2>Cinco níveis de maturidade em IA.</h2><p>Usamos os cinco níveis do AI Maturity Model do Gartner.</p></header></div>
</div>
```

## Choice

Grupo: Formulários — checkbox e radio nativos com accent-color

Checkbox e radio nativos: `<label class="choice">` com o `<input>` e o texto; grupos em `<fieldset class="choice-group">` com `<legend>`.

- O controle usa `accent-color: var(--accent)`: marcado em magenta (3.8:1 sobre carbon, ok para elemento gráfico).
- Texto em areia; descrição opcional em `<small>` (`fg-muted`).
- Para escolhas grandes, com cartão inteiro clicável, use MaterialCard ou QuizOption.

```html
<div style="padding:24px;background:var(--bg)">
<div style="display:grid;grid-template-columns:1fr 1fr;gap:28px">
<fieldset class="choice-group"><legend>Materiais</legend>
  <label class="choice"><input type="checkbox" checked><span>Agentic SDLC<small>Desenvolvimento com pessoas e agentes de IA.</small></span></label>
  <label class="choice"><input type="checkbox"><span>AI-first<small>Como iniciar a transição na empresa.</small></span></label>
  <label class="choice"><input type="checkbox" disabled><span>Private AI<small>Indisponível neste exemplo.</small></span></label>
</fieldset>
<fieldset class="choice-group"><legend>Como prefere conversar?</legend>
  <label class="choice"><input type="radio" name="c" checked><span>Por e-mail</span></label>
  <label class="choice"><input type="radio" name="c"><span>Agendar conversa</span></label>
</fieldset>
</div>
</div>
```

## Field

Grupo: Formulários — campos em surface-raised, foco em magenta

Campo de formulário sobre carbon: `.input`, `.textarea` e `.select` em `surface-raised`, texto em areia (`fg`, 9.9:1), placeholder em `fg-muted` (5.3:1), borda `border-control` (areia a 45%, 3.4:1 sobre o próprio campo), raio `radius-md`, altura mínima 48px.

- Estrutura: `label.field` → `.field-label` (areia, Inter 600 0.9rem) → controle → `.field-hint` (`fg-muted`, 0.84rem) ou `.field-error`.
- **Foco:** borda e anel em `accent` (2px, folga de 3px em `bg`), para o magenta encostar no carbon (3.8:1). O consumidor não precisa fazer nada além de não remover o outline.
- **Erro:** `.field.is-invalid` deixa a borda magenta; a mensagem `.field-error` fica em areia com um ponto magenta antes (texto pequeno não vai em magenta). Ligue a mensagem ao campo com `aria-describedby` e marque `aria-invalid="true"`.
- Campos ficam sobre `bg` ou `surface`. Dentro de um card `surface-raised`, use o mesmo campo: a borda de 45% ainda separa, e o anel de foco mantém a folga em carbon.
- O botão de envio é um `.btn-accent` (rótulo em 19px).

```html
<form style="display:grid;grid-template-columns:1fr 1fr;gap:18px 24px;padding:28px;background:var(--bg)" onsubmit="return false">
  <label class="field"><span class="field-label">Nome</span><input class="input" placeholder="Como devemos chamar você"></label>
  <label class="field"><span class="field-label">E-mail</span><input class="input" type="email" value="ana@empresa" data-focus></label>
  <label class="field is-invalid"><span class="field-label">Empresa</span><input class="input" aria-invalid="true" aria-describedby="err-emp"><span class="field-error" id="err-emp">Informe a empresa.</span></label>
  <label class="field"><span class="field-label">Prazo</span><select class="select"><option>Próximos 3 meses</option><option>Ainda explorando</option></select></label>
  <label class="field" style="grid-column:1 / -1"><span class="field-label">Contexto do projeto</span><textarea class="textarea" placeholder="Processo, sistemas envolvidos e resultado esperado"></textarea><span class="field-hint">Quanto mais concreto, melhor a primeira conversa.</span></label>
</form>
<script>
  (function () { var el = document.querySelector('[data-focus]'); if (el) el.focus({ preventScroll: true }); })();
</script>
```

## FormStatus

Grupo: Formulários — mensagens de sucesso, erro e aviso

Retorno de formulário: `<p class="form-status" role="status" data-kind="success|error">`. Com `data-kind`, o texto fica em areia com um ponto magenta à esquerda; sem ele, em `fg-muted`.

- Sucesso e erro usam o mesmo ponto: a frase é que diz o que aconteceu. Seja específico ("Use um e-mail corporativo.").
- `.notice` é um aviso em caixa (borda `line`), para avisos fixos como "precisa de JavaScript".
- Mensagens longas podem ter um `<small>` com o detalhe.

```html
<div style="padding:24px;background:var(--bg)">
<div style="display:grid;gap:14px">
  <p class="form-status" data-kind="success">Materiais liberados. Os links também foram para o seu e-mail.</p>
  <p class="form-status" data-kind="error">Use um e-mail corporativo.</p>
  <p class="form-status">Nada é enviado sem o seu pedido.</p>
  <p class="notice">A autoavaliação precisa de JavaScript. Se preferir, escreva para <a class="mail-link" href="#">hello@thinkng.co</a>.</p>
</div>
</div>
```

## LeadForm

Grupo: Formulários — formulário em linha: e-mail + botão

Formulário curto do site: `<form class="lead-form lead-form-inline">` com título (`.form-title`), um campo e o botão na mesma linha, e uma linha de status (`.form-status`) embaixo.

- No mobile o botão desce e ocupa a largura toda.
- Campos de e-mail pedem **e-mail corporativo**.
- Para formulários maiores use `.lead-form` (uma coluna) e `.field-row` para pôr dois campos lado a lado.

```html
<div style="padding:28px;background:var(--surface)">
<form class="lead-form lead-form-inline" onsubmit="event.preventDefault();this.querySelector('.form-status').dataset.kind='success';this.querySelector('.form-status').textContent='Resultado enviado. Confira sua caixa de entrada.'">
  <p class="form-title">Quer receber o resultado por e-mail?</p>
  <label class="field"><span class="field-label">E-mail corporativo</span><input class="input" type="email" placeholder="voce@empresa.com"></label>
  <button class="btn btn-primary">Enviar resultado</button>
  <p class="form-status" role="status"></p>
</form>
</div>
```

## Select

Grupo: Formulários — lista de opções com seta em areia

`<select class="select">` dentro de um `.field`: mesma caixa do Input (`surface-raised`, borda `border-control`, raio 8px, 48px), com seta em areia desenhada em CSS.

- Foco igual ao dos outros campos: borda e anel magenta.
- Use para 5 opções ou mais; para menos, prefira Choice (radio).

```html
<div style="padding:24px;background:var(--bg)">
<div class="field-row">
  <label class="field"><span class="field-label">Dimensão</span><select class="select"><option>Estratégia</option><option>Dados</option><option>Tecnologia</option><option>Pessoas</option><option>Governança</option></select></label>
  <label class="field"><span class="field-label">Nível atual</span><select class="select" disabled><option>Active</option></select><span class="field-hint">Preenchido pela autoavaliação.</span></label>
</div>
</div>
```

## Switch

Grupo: Formulários — liga/desliga com trilho magenta

Interruptor para opções que valem na hora: `<label class="switch">` com `<input type="checkbox">` e `<span class="switch-track">`.

- Desligado: trilho `surface-raised` com borda `border-control` e botão em `fg-muted`. Ligado: trilho magenta e botão em areia.
- O rótulo descreve o que fica ligado ("Receber o resultado por e-mail"), não a ação.
- Para escolhas que só valem ao enviar um formulário, prefira Choice.

```html
<div style="padding:24px;background:var(--bg)">
<div style="display:grid;gap:16px">
  <label class="switch"><input type="checkbox" checked><span class="switch-track"></span>Receber o resultado por e-mail</label>
  <label class="switch"><input type="checkbox"><span class="switch-track"></span>Incluir todos os materiais</label>
  <label class="switch"><input type="checkbox" disabled><span class="switch-track"></span>Opção indisponível</label>
</div>
</div>
```

## DimensionBars

Grupo: Autoavaliação — nota por dimensão e destaques

Nota por dimensão (`.assess-bars`) e dois destaques (`.assess-insights`): o ponto mais forte e por onde começar.

- Barras em areia sobre trilho `line`; largura em `--value` (%). A nota vai em número ao lado, sempre.
- Os destaques são cards em `surface` com rótulo pequeno (ícone em magenta) e valor em areia.
- As cinco dimensões do site: Estratégia, Dados, Tecnologia, Pessoas e Governança.

```html
<div style="padding:28px;background:var(--bg)">
<div style="display:grid;gap:18px">
  <p class="assess-kicker">Por dimensão</p>
  <ul class="assess-bars"><li><span class="assess-bar-label">Estratégia</span><span class="assess-bar-track"><span class="assess-bar-fill" style="--value:50%"></span></span><span class="assess-bar-score">2.5</span></li><li><span class="assess-bar-label">Dados</span><span class="assess-bar-track"><span class="assess-bar-fill" style="--value:30%"></span></span><span class="assess-bar-score">1.5</span></li><li><span class="assess-bar-label">Tecnologia</span><span class="assess-bar-track"><span class="assess-bar-fill" style="--value:60%"></span></span><span class="assess-bar-score">3.0</span></li><li><span class="assess-bar-label">Pessoas</span><span class="assess-bar-track"><span class="assess-bar-fill" style="--value:40%"></span></span><span class="assess-bar-score">2.0</span></li><li><span class="assess-bar-label">Governança</span><span class="assess-bar-track"><span class="assess-bar-fill" style="--value:20%"></span></span><span class="assess-bar-score">1.0</span></li></ul>
  <div class="assess-insights">
    <div><p class="assess-insight-label"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/></svg>Ponto mais forte</p><p class="assess-insight-value">Tecnologia</p></div>
    <div><p class="assess-insight-label"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7"/></svg>Por onde começar</p><p class="assess-insight-value">Governança</p></div>
  </div>
</div>
</div>
```

## MaturityGauge

Grupo: Autoavaliação — medidor do nível e lista dos cinco níveis

Resultado da autoavaliação: medidor em arco (`.assess-gauge`, preenchido em magenta conforme `--value` de 0 a 100) e a lista dos cinco níveis do Gartner (`.assess-levels`).

- O arco é um gráfico grande: magenta sobre carbon passa (3.8:1).
- Níveis anteriores (`.is-past`) ganham borda mais forte; o atual (`.is-current`) fica destacado.
- **Diferença do site:** lá o número do nível atual é areia sobre magenta em 0.78rem (3.5:1, abaixo do mínimo para texto pequeno). Aqui o número fica carbon sobre areia e o magenta vai num anel em volta.
- A nota aparece como texto ao lado (`.assess-score`), nunca só pela cor.

```html
<div style="padding:28px;background:var(--surface);display:grid;justify-items:center;gap:16px;text-align:center">
  <p class="assess-kicker" style="justify-self:start">Seu resultado</p>
  <div class="assess-gauge" style="--value:38"><svg viewBox="0 0 200 112"><path class="assess-gauge-track" d="M 16 100 A 84 84 0 0 1 184 100" pathLength="100"/><path class="assess-gauge-fill" d="M 16 100 A 84 84 0 0 1 184 100" pathLength="100"/></svg><div class="assess-gauge-label"><span class="assess-gauge-level">Nível 2</span><span class="assess-gauge-name">Active</span></div></div>
  <p style="margin:0;color:var(--fg-muted)">Nota <strong style="color:var(--fg);font-size:1.2rem">2.3</strong> de 5</p>
  <ol class="assess-levels" style="width:100%;max-width:320px;text-align:left">
    <li class="is-past"><span>1</span>Awareness</li>
    <li class="is-current"><span>2</span>Active</li>
    <li><span>3</span>Operational</li>
    <li><span>4</span>Systemic</li>
    <li><span>5</span>Transformational</li>
  </ol>
</div>
```

## QuizOption

Grupo: Autoavaliação — pergunta com opções, contador e progresso

Uma pergunta da autoavaliação do site: contador (`.assess-count`), dimensão (`.assess-chip`), barra de progresso (`.assess-progress`), a pergunta e as opções (`.assess-option`).

- Cada opção é um radio escondido + `<label>` em cartão. A tecla (`.assess-key`, 1–5) ajuda quem usa teclado.
- Marcada: borda magenta, fundo `surface-raised`, tecla em areia com número carbon.
- No hover a opção anda 4px para a direita (desligado com `prefers-reduced-motion`).
- Uma pergunta por vez; o progresso usa `--value` em %.

```html
<div class="assess" style="margin:24px">
<div style="display:grid;gap:20px;padding:28px 36px">
  <div class="assess-top"><span class="assess-count">1 <span class="assess-count-total">de 10</span></span><span class="assess-chip"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2 2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>Estratégia</span></div>
  <div class="assess-progress"><span style="--value:10%"></span></div>
  <fieldset class="assess-options" style="border:0;margin:0;padding:0">
    <legend class="assess-question-text" style="margin-bottom:16px">Como a IA aparece na estratégia da empresa?</legend>
    <div class="assess-option"><input type="radio" name="q" id="o1"><label for="o1"><span class="assess-key">1</span>Ainda não aparece. Falamos de IA, mas sem objetivo definido.</label></div>
    <div class="assess-option"><input type="radio" name="q" id="o2" checked><label for="o2"><span class="assess-key">2</span>Há interesse da liderança e algumas ideias soltas.</label></div>
    <div class="assess-option"><input type="radio" name="q" id="o3"><label for="o3"><span class="assess-key">3</span>Há objetivos de IA definidos para algumas áreas.</label></div>
    <div class="assess-option"><input type="radio" name="q" id="o4"><label for="o4"><span class="assess-key">4</span>A IA faz parte do planejamento das principais áreas.</label></div>
    <div class="assess-option"><input type="radio" name="q" id="o5"><label for="o5"><span class="assess-key">5</span>A IA orienta a estratégia e o modelo de negócio.</label></div>
  </fieldset>
  <div style="display:flex;justify-content:space-between;align-items:center;gap:18px"><button class="btn btn-secondary btn-small" disabled>Voltar</button><span style="color:var(--fg-muted);font-size:0.85rem">Use as teclas <kbd>1</kbd> a <kbd>5</kbd> para responder</span><button class="btn btn-primary btn-small">Próxima</button></div>
</div>
</div>
```

## ContactCard

Grupo: Superfícies — card elevado sobre carbon

Card elevado em `surface-raised` sobre carbon: borda `line` (areia a 10%), raio `radius-md`, padding `space-card`, `shadow-card` (mais escura que o fundo), gap interno `space-18`.

- Conteúdo típico: eyebrow → h3 em `fg` → parágrafo `fg-muted` (5.3:1) → `.mail-link`.
- `.mail-link` é texto pequeno, então fica em areia (peso 750) com um sublinhado magenta de 2px: o destaque vem do traço, não da cor do texto.
- Não ponha ícones magenta dentro do card: `accent` sobre `surface-raised` dá 2.9:1.

```html
<div style="padding:28px;background:var(--surface)">
  <div class="contact-card" style="max-width:460px">
    <p class="eyebrow">Contato</p>
    <h3>Envie o contexto do projeto por e-mail.</h3>
    <p>Descreva o processo, os sistemas envolvidos e o resultado esperado.</p>
    <a class="mail-link" href="#">Enviar e-mail →</a>
  </div>
</div>
```

## CTABanner

Grupo: Superfícies — faixa de chamada para ação

Faixa de chamada no fim de uma seção ou página: `.cta-band` em `surface-raised` com título (`text-panel-title`), uma frase e até duas ações.

- Um `.btn-accent` no máximo; a segunda ação em `.btn-secondary`.
- Não use magenta como fundo da faixa: o magenta fica só no botão.

```html
<div style="padding:24px;background:var(--bg)">
<div class="cta-band"><div><h2>Vamos conversar sobre a sua empresa.</h2><p>Conte em poucas linhas onde a sua empresa está com dados e IA.</p></div><div class="actions"><a class="btn btn-accent" href="#">Agendar conversa</a><a class="btn btn-secondary" href="#">Avaliar minha empresa</a></div></div>
</div>
```

## EmptyState

Grupo: Superfícies — quando ainda não há nada para mostrar

Estado vazio: `.empty-state` com borda tracejada `border-control`, ícone em `fg-muted`, título, uma frase do que fazer e, se houver, uma ação.

- O texto diz o próximo passo, não só que está vazio.
- No máximo uma ação, em `.btn-secondary` ou `.link-button`.

```html
<div style="padding:28px;background:var(--bg)">
<div class="empty-state"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 12h-6l-2 3h-4l-2-3H2M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg><h3>Nenhum material marcado.</h3><p>Marque os materiais que quiser, informe seu e-mail e baixe tudo de uma vez.</p><button class="btn btn-secondary btn-small">Marcar todos</button></div>
</div>
```

## InfoCard

Grupo: Superfícies — as quatro frentes de atuação, em grid

Card de informação do site (as quatro frentes): `.info-card` em `surface`, borda `line`, padding `space-card`, com ícone Lucide de 24px em magenta, índice (`.front-index`), título e texto.

- Grids prontos: `.card-grid` + `.card-grid-2`, `-3` ou `-4` (gap 18px; colapsam nos breakpoints).
- Em `.surface-section` o card vira `bg`, para continuar se destacando.
- O termo de mercado vai em `.term`, embaixo do título (ex.: "AI Maturity Assessment").
- Ícone em magenta só sobre `bg` ou `surface`; sobre `surface-raised` use areia.

```html
<div style="padding:24px;background:var(--bg)">
<div class="card-grid card-grid-4">
<article class="info-card"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 3a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM21 21l-4.3-4.3"/></svg><span class="front-index">01</span><h3>Avaliação de maturidade em IA<span class="term">AI Maturity Assessment</span></h3><p>Avaliamos dados, processos, pessoas e tecnologia. Você recebe o diagnóstico, o nível de maturidade e um roadmap priorizado.</p></article>
<article class="info-card"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg><span class="front-index">02</span><h3>Transformação AI-first</h3><p>Conduzimos a adoção: priorização de casos de uso, governança e acompanhamento.</p></article>
<article class="info-card"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14zM6.5 17H20v4H6.5"/></svg><span class="front-index">03</span><h3>Playbooks de engenharia<span class="term">Agentic SDLC</span></h3><p>Playbooks para o seu time montar e operar o desenvolvimento interno com IA.</p></article>
<article class="info-card"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z"/></svg><span class="front-index">04</span><h3>Construção de soluções</h3><p>Quando faz sentido construir, desenhamos a arquitetura e lideramos a parte técnica com parceiros de execução.</p></article>
</div>
</div>
```

## MaterialCard

Grupo: Superfícies — cards selecionáveis + resumo + e-mail

Escolha múltipla em cartões (Materiais, no site): `.info-card.material-card` com um checkbox `.material-check` cujo rótulo cobre o cartão inteiro. Marcado: borda magenta.

- Embaixo, `.material-form-wrap` com o resumo (`.material-summary`: quantos foram marcados + "Marcar todos") e o formulário em linha.
- O checkbox continua visível e acessível por teclado; o cartão todo é a área de clique.
- O nome do material vai num `.visually-hidden` dentro do rótulo, para leitor de tela.

```html
<div style="padding:24px;background:var(--bg)">
<fieldset class="material-picker"><legend class="visually-hidden">Escolha os materiais</legend>
<div class="card-grid card-grid-4">
<article class="info-card material-card is-selected"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg><h3>Agentic SDLC</h3><p>Como organizar o desenvolvimento de software com pessoas e agentes de IA.</p><span class="material-check"><input type="checkbox" id="m1" checked><label for="m1">Quero este<span class="visually-hidden">: Agentic SDLC</span></label></span></article>
<article class="info-card material-card"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg><h3>AI-first</h3><p>Como iniciar a transição para AI-first na empresa.</p><span class="material-check"><input type="checkbox" id="m2"><label for="m2">Quero este<span class="visually-hidden">: AI-first</span></label></span></article>
<article class="info-card material-card is-selected"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg><h3>Private AI</h3><p>Como adotar IA com dados e modelos sob controle da empresa.</p><span class="material-check"><input type="checkbox" id="m3" checked><label for="m3">Quero este<span class="visually-hidden">: Private AI</span></label></span></article>
<article class="info-card material-card"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg><h3>Arquiteturas de referência</h3><p>Arquiteturas de referência para soluções de IA.</p><span class="material-check"><input type="checkbox" id="m4"><label for="m4">Quero este<span class="visually-hidden">: Arquiteturas de referência</span></label></span></article>
</div></fieldset>
<form class="material-form-wrap lead-form lead-form-inline" onsubmit="return false">
  <div class="material-summary"><p class="form-title">2 materiais marcados.</p><button class="link-button" type="button">Marcar todos</button></div>
  <label class="field"><span class="field-label">E-mail corporativo</span><input class="input" type="email" placeholder="voce@empresa.com"></label>
  <button class="btn btn-primary">Liberar downloads</button>
</form>
<script>
document.querySelectorAll('.material-check input').forEach(function (i) {
  i.addEventListener('change', function () {
    i.closest('.material-card').classList.toggle('is-selected', i.checked);
    var n = document.querySelectorAll('.material-check input:checked').length;
    document.querySelector('.material-summary .form-title').textContent = n ? n + (n > 1 ? ' materiais marcados.' : ' material marcado.') : 'Nenhum material marcado.';
  });
});
</script>
</div>
```

## ProcessCard

Grupo: Superfícies — cards sobre carbon

Card em grid de três sobre carbon: fundo `surface`, borda `line` (areia a 10%), raio `radius-md`, padding `space-card` (22px). Sem sombra: a borda faz a separação.

- No site tem `min-height: 390px` e usa um índice (`.offer-index` / eyebrow, em areia com traço magenta) ou um ícone em `accent` no topo (3.3:1 sobre `surface`).
- Título em `fg`, texto de apoio em `fg-muted` (6.1:1); `.small-note` fecha o card com uma borda superior `line`.
- `.process-grid`: 3 colunas, gap `space-18`; colapsa para 1 coluna no mobile.

```html
<div style="padding:28px;background:var(--bg)">
  <div class="process-grid">
    <article class="process-card"><p class="eyebrow">01</p><h3>Avaliação de maturidade em IA</h3><p>Avaliamos dados, processos, pessoas e tecnologia. Você recebe o diagnóstico, o nível de maturidade e um roadmap priorizado.</p></article>
    <article class="process-card"><p class="eyebrow">02</p><h3>Transformação AI-first</h3><p>Conduzimos a adoção: priorização de casos de uso, governança e acompanhamento.</p></article>
    <article class="process-card"><p class="eyebrow">03</p><h3>Construção de soluções</h3><p>Quando faz sentido construir, desenhamos a arquitetura e lideramos a parte técnica com parceiros de execução.</p><p class="small-note">A consultoria é a nossa entrega principal.</p></article>
  </div>
</div>
```

## SignalPanel

Grupo: Superfícies — card de destaque do hero

Painel de destaque do hero: fundo `surface-raised`, borda `line` (areia a 10%), raio `radius-md`, padding `space-panel` (26px) e `shadow-panel` (sombra mais escura que o fundo).

- Estrutura: eyebrow → título (`panel-title`, 2.18rem/550, em `fg`) → `.check-list`.
- `.check-list li`: grid 24px + texto, gap 12px, cor `fg`, peso 550. O marcador fica em areia: dentro do painel o magenta dá só 2.9:1. No site o marcador é um ícone Lucide; o consumidor fornece o ícone.

```html
<div style="padding:28px;background:var(--surface)">
  <div class="signal-panel" style="max-width:520px">
    <p class="eyebrow">Avaliação de maturidade</p>
    <h2>Onde sua empresa está e qual é o próximo passo.</h2>
    <ul class="check-list">
      <li><span class="tick">✓</span><span>Diagnóstico de dados, processos, pessoas e tecnologia.</span></li>
      <li><span class="tick">✓</span><span>Nível de maturidade em IA, no modelo do Gartner.</span></li>
      <li><span class="tick">✓</span><span>Roadmap priorizado para chegar ao próximo nível.</span></li>
    </ul>
  </div>
</div>
```

## Stat

Grupo: Superfícies — números de destaque com rótulo

Número de destaque: `.stat` com `.stat-value` (2.2rem, 700, areia) e `.stat-label` (`fg-muted`, com traço magenta de 16px).

- **Só números reais e verificáveis.** Nunca invente clientes, projetos, porcentagens ou economia.
- Use algarismos tabulares e unidade curta no próprio valor.
- Em `.light-section` o número vira `ink`.

```html
<div style="padding:28px;background:var(--bg)">
<div class="card-grid card-grid-4">
  <div class="stat"><span class="stat-value">4</span><span class="stat-label">frentes de atuação</span></div>
  <div class="stat"><span class="stat-value">5</span><span class="stat-label">níveis de maturidade</span></div>
  <div class="stat"><span class="stat-value">5</span><span class="stat-label">dimensões avaliadas</span></div>
  <div class="stat"><span class="stat-value">10</span><span class="stat-label">perguntas na autoavaliação</span></div>
</div>
</div>
```

## Avatar

Grupo: Dados — iniciais, foto, grupo e pessoa

Avatar: `.avatar` (40px), `.avatar-sm` (28px) e `.avatar-lg` (56px). Iniciais em areia sobre `surface-raised`, ou `<img>` com `alt`. Mesmo raio do sistema (8px), não círculo.

- `.avatar-group` sobrepõe avatares com um contorno em `bg`.
- `.person` junta avatar, nome e cargo.
- Use fotos e nomes reais só com autorização.

```html
<div style="padding:24px;background:var(--bg)">
<div style="display:flex;gap:28px;align-items:center;flex-wrap:wrap">
<span class="avatar avatar-sm">TK</span><span class="avatar">TK</span><span class="avatar avatar-lg"><svg viewBox="0 0 120 120" style="width:40px;height:40px" aria-label="Thinkng" role="img"><path fill="#F5F0E8" d="M30 8H90A22 22 0 0 1 112 30V70A22 22 0 0 1 90 92H56L32 113.5Q29 116 29.6 112L33 92H30A22 22 0 0 1 8 70V30A22 22 0 0 1 30 8Z"/><path fill="#26282B" transform="translate(30.73 72.55)" d="M1.9375 -36.24V-45.09H40.05V-36.24H26.38V0H15.63V-36.24Z"/><circle fill="#FB1A48" cx="80.27" cy="65.75" r="6.8"/></svg></span>
<span class="avatar-group"><span class="avatar">AB</span><span class="avatar">CD</span><span class="avatar">EF</span><span class="avatar">+2</span></span>
<span class="person"><span class="avatar">NS</span><span><strong>Nome Sobrenome</strong><span>Cargo na empresa</span></span></span>
</div>
</div>
```

## Badge

Grupo: Dados — rótulos de estado: neutro, contorno, sólido e com ponto

Rótulo curto de estado ou categoria: `.badge` (fundo `surface-raised`), `.badge-outline` (só borda) e `.badge-solid` (areia com texto carbon).

- **Texto sempre em areia (ou carbon no sólido).** A cor de estado vai num ponto de 8px: `data-dot` (magenta), `data-dot="green|amber|blue|cyan"`.
- As cores de apoio só aparecem com o rótulo escrito do lado; nunca dependa só da cor.
- Nunca badge com fundo magenta: o texto é pequeno demais.

```html
<div style="padding:24px;background:var(--bg)">
<div style="display:grid;gap:14px">
<div style="display:flex;gap:10px;flex-wrap:wrap"><span class="badge">Estratégia</span><span class="badge badge-outline">AI-first</span><span class="badge badge-solid">Novo</span><span class="badge" data-dot>Em destaque</span></div>
<div style="display:flex;gap:10px;flex-wrap:wrap"><span class="badge" data-dot="green">Em produção</span><span class="badge" data-dot="amber">Piloto</span><span class="badge" data-dot="blue">Em avaliação</span><span class="badge" data-dot="cyan">Planejado</span></div>
</div>
</div>
```

## Chip

Grupo: Dados — filtros que ligam e desligam

Filtro que liga e desliga: `<button class="chip" aria-pressed="true|false">` dentro de `.chip-group`.

- Desligado: só borda `line`, texto `fg-muted`. Ligado: borda magenta, fundo `surface-raised`, texto areia.
- `aria-pressed` informa o estado para leitor de tela.

```html
<div style="padding:24px;background:var(--bg)">
<div class="chip-group" role="group" aria-label="Filtrar por dimensão">
<button class="chip" aria-pressed="true">Estratégia</button><button class="chip" aria-pressed="false">Dados</button><button class="chip" aria-pressed="true">Tecnologia</button><button class="chip" aria-pressed="false">Pessoas</button><button class="chip" aria-pressed="false">Governança</button>
</div>
<script>document.querySelectorAll('.chip').forEach(function (c) { c.addEventListener('click', function () { c.setAttribute('aria-pressed', c.getAttribute('aria-pressed') !== 'true'); }); });</script>
</div>
```

## LevelList

Grupo: Dados — os cinco níveis de maturidade, na seção clara

Os cinco níveis do AI Maturity Model do Gartner, como no site: `.level-list` (5 colunas) dentro de uma `.light-section`. Cada nível tem número (`.level-number`, areia sobre carbon), nome e uma frase.

- Feito para a seção clara: cards em `light-section-alt`, texto em `ink`/`ink-muted`.
- Os nomes dos níveis ficam em inglês, como no modelo: Awareness, Active, Operational, Systemic, Transformational.
- Colapsa para 3 colunas em 1080px e 1 coluna em 760px.

```html
<section class="light-section" style="padding:28px"><ol class="level-list">
<li><span class="level-number">1</span><h3>Awareness</h3><p>Fala-se de IA, mas ainda não há iniciativas estruturadas.</p></li>
<li><span class="level-number">2</span><h3>Active</h3><p>Pilotos e experimentos que ainda não chegam à operação.</p></li>
<li><span class="level-number">3</span><h3>Operational</h3><p>IA em produção, com patrocínio e orçamento.</p></li>
<li><span class="level-number">4</span><h3>Systemic</h3><p>IA em vários processos e em todo projeto novo.</p></li>
<li><span class="level-number">5</span><h3>Transformational</h3><p>IA no modelo de negócio e na forma de decidir.</p></li>
</ol></section>
```

## Steps

Grupo: Dados — etapas de um processo

Etapas numeradas: `<ol class="steps">` com `<li>`. Estados: `.is-done` (concluída), `.is-current` (atual), sem classe (próxima).

- Número da atual em carbon sobre areia (13:1); a linha acima da atual fica magenta.
- Rótulos curtos, de 1 a 4 palavras.
- Vira coluna no mobile.

```html
<div style="padding:28px;background:var(--bg)">
<ol class="steps"><li class="is-done">Diagnóstico</li><li class="is-done">Nível de maturidade</li><li class="is-current">Roadmap priorizado</li><li>Transformação AI-first</li></ol>
</div>
```

## Table

Grupo: Dados — tabela com cabeçalho em caixa alta

Tabela: `<div class="table-wrap"><table class="table">`. Cabeçalho em `surface` com rótulo em caixa alta (estilo eyebrow), linhas separadas por `line`, texto em `fg-muted` e destaques em `<strong>` areia.

- Números alinhados à direita com `.num` (algarismos tabulares).
- A tabela rola na horizontal dentro do `.table-wrap` no mobile.
- Hover da linha: areia a 3%, discreto.

```html
<div style="padding:24px;background:var(--bg)">
<div class="table-wrap"><table class="table">
<thead><tr><th>Nível</th><th>Nome</th><th>O que significa</th></tr></thead>
<tbody>
<tr><td class="num">1</td><td><strong>Awareness</strong></td><td>Fala-se de IA, mas ainda não há iniciativas estruturadas.</td></tr>
<tr><td class="num">2</td><td><strong>Active</strong></td><td>Pilotos e experimentos que ainda não chegam à operação.</td></tr>
<tr><td class="num">3</td><td><strong>Operational</strong></td><td>IA em produção, com patrocínio e orçamento.</td></tr>
<tr><td class="num">4</td><td><strong>Systemic</strong></td><td>IA em vários processos e em todo projeto novo.</td></tr>
<tr><td class="num">5</td><td><strong>Transformational</strong></td><td>IA no modelo de negócio e na forma de decidir.</td></tr>
</tbody></table></div>
</div>
```

## Breadcrumb

Grupo: Navegação — caminho até a página atual

Trilha de navegação: `<nav class="breadcrumb" aria-label="Você está em"><ol>`. Separador "/" em `fg-muted`; página atual em areia com `aria-current="page"`.

- Só em páginas com dois níveis ou mais. Na home não aparece.

```html
<div style="padding:24px;background:var(--bg)">
<nav class="breadcrumb" aria-label="Você está em"><ol><li><a href="#">Início</a></li><li><a href="#">Materiais</a></li><li><span aria-current="page">Agentic SDLC</span></li></ol></nav>
</div>
```

## Dropdown

Grupo: Navegação — menu suspenso com details/summary

Menu suspenso sem JavaScript: `<details class="dropdown">` com o botão no `<summary>` e a lista em `.dropdown-menu` (`surface-raised`, `shadow-card`).

- Itens em `fg-muted`, hover com fundo areia a 6%. Separe grupos com `<hr>`.
- Para fechar ao clicar fora, o consumidor remove o atributo `open`.

```html
<div style="padding:24px 24px 220px;background:var(--bg)">
<details class="dropdown" open><summary class="btn btn-secondary btn-small">Materiais <svg style="width:16px;height:16px;transform:rotate(90deg)" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg></summary>
<div class="dropdown-menu"><a href="#">Agentic SDLC</a><a href="#">AI-first</a><a href="#">Private AI</a><a href="#">Arquiteturas de referência</a><hr><a href="#"><svg style="width:16px;height:16px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>Baixar todos</a></div></details>
</div>
```

## Footer

Grupo: Navegação — rodapé escuro

Rodapé em `bg` (carbon), separado da última seção por uma borda `line`; texto em `fg` (areia), parágrafos e links em `fg-muted`; padding 56px em cima e 36px embaixo.

- Logo padrão `thinkng-logo-on-dark.svg`, tagline numa linha e copyright em 0.88rem.

```html
<footer class="site-footer">
  <a class="logo" href="#" aria-label="Thinkng — início"><svg class="logo-img" viewBox="0 0 415.1 120" role="img" aria-label="Thinkng"><path fill="#F5F0E8" d="M30 8H90A22 22 0 0 1 112 30V70A22 22 0 0 1 90 92H56L32 113.5Q29 116 29.6 112L33 92H30A22 22 0 0 1 8 70V30A22 22 0 0 1 30 8Z"/><path fill="#26282B" transform="translate(30.73 72.55)" d="M1.9375 -36.24005681818182V-45.09090909090909H40.04900568181819V-36.24005681818182H26.376420454545457V0.0H15.632102272727273V-36.24005681818182Z"/><circle fill="#FB1A48" cx="80.27" cy="65.75" r="6.8"/><g transform="translate(140 75.45)"><path fill="#F5F0E8" d="M2.4857954545454546 -42.03480113636363V-50.90909090909091H44.296875V-42.03480113636363H28.7109375V0.0H18.071732954545453V-42.03480113636363Z"/><path fill="#F5F0E8" d="M59.84801136363636 -22.073863636363637V0.0H49.25852272727273V-50.90909090909091H59.54971590909091V-31.4453125H59.997159090909086Q61.28977272727273 -34.82599431818181 64.17329545454545 -36.75248579545455Q67.05681818181819 -38.67897727272727 71.40696022727272 -38.67897727272727Q75.38423295454545 -38.67897727272727 78.35475852272728 -36.95134943181818Q81.3252840909091 -35.223721590909086 82.97833806818181 -32.00461647727273Q84.63139204545453 -28.785511363636363 84.6065340909091 -24.311079545454543V0.0H74.01704545454545V-22.421875Q74.0419034090909 -25.951704545454543 72.23970170454545 -27.915482954545453Q70.4375 -29.879261363636363 67.2059659090909 -29.879261363636363Q65.04332386363636 -29.879261363636363 63.39026988636363 -28.959517045454547Q61.73721590909091 -28.039772727272727 60.80504261363636 -26.28728693181818Q59.87286931818181 -24.534801136363637 59.84801136363636 -22.073863636363637Z"/><path fill="#F5F0E8" d="M91.2088068181818 0.0V-38.18181818181818H101.79829545454544V0.0ZM96.52840909090908 -43.10369318181818Q94.16690340909089 -43.10369318181818 92.48899147727272 -44.68217329545455Q90.81107954545453 -46.26065340909091 90.81107954545453 -48.47301136363636Q90.81107954545453 -50.66051136363636 92.48899147727272 -52.23899147727272Q94.16690340909089 -53.817471590909086 96.52840909090908 -53.817471590909086Q98.88991477272725 -53.817471590909086 100.56782670454544 -52.23899147727272Q102.24573863636363 -50.66051136363636 102.24573863636363 -48.47301136363636Q102.24573863636363 -46.26065340909091 100.56782670454544 -44.68217329545455Q98.88991477272725 -43.10369318181818 96.52840909090908 -43.10369318181818Z"/><path fill="#F5F0E8" d="M119.08948863636363 -22.073863636363637V0.0H108.49999999999999V-38.18181818181818H118.59232954545453V-31.4453125H119.03977272727272Q120.3075284090909 -34.77627840909091 123.29048295454545 -36.72762784090909Q126.2734375 -38.67897727272727 130.52414772727272 -38.67897727272727Q134.50142045454544 -38.67897727272727 137.45951704545453 -36.93892045454545Q140.41761363636363 -35.19886363636363 142.05823863636363 -31.97975852272727Q143.69886363636363 -28.760653409090907 143.69886363636363 -24.311079545454543V0.0H133.109375V-22.421875Q133.13423295454544 -25.92684659090909 131.31960227272725 -27.903053977272727Q129.5049715909091 -29.879261363636363 126.3231534090909 -29.879261363636363Q124.18536931818181 -29.879261363636363 122.55717329545453 -28.959517045454547Q120.92897727272727 -28.039772727272727 120.02166193181817 -26.28728693181818Q119.11434659090908 -24.534801136363637 119.08948863636363 -22.073863636363637Z"/><path fill="#F5F0E8" d="M159.87144886363635 -10.987215909090908 159.8963068181818 -23.68963068181818H161.4375L173.66761363636363 -38.18181818181818H185.8231534090909L169.39204545454544 -18.991477272727273H166.88139204545453ZM150.2762784090909 0.0V-50.90909090909091H160.86576704545453V0.0ZM174.13991477272725 0.0 162.9041193181818 -16.62997159090909 169.9637784090909 -24.112215909090907 186.54403409090907 0.0Z"/><path fill="#FB1A48" d="M199.8330965909091 -22.073863636363637V0.0H189.24360795454547V-38.18181818181818H199.3359375V-31.4453125H199.7833806818182Q201.05113636363637 -34.77627840909091 204.03409090909093 -36.72762784090909Q207.01704545454547 -38.67897727272727 211.2677556818182 -38.67897727272727Q215.2450284090909 -38.67897727272727 218.203125 -36.93892045454545Q221.1612215909091 -35.19886363636363 222.8018465909091 -31.97975852272727Q224.4424715909091 -28.760653409090907 224.4424715909091 -24.311079545454543V0.0H213.85298295454547V-22.421875Q213.8778409090909 -25.92684659090909 212.06321022727275 -27.903053977272727Q210.24857954545456 -29.879261363636363 207.06676136363637 -29.879261363636363Q204.92897727272728 -29.879261363636363 203.30078125 -28.959517045454547Q201.67258522727272 -28.039772727272727 200.76526988636363 -26.28728693181818Q199.85795454545456 -24.534801136363637 199.8330965909091 -22.073863636363637Z"/><path fill="#FB1A48" d="M248.2215909090909 15.113636363636363Q243.0759943181818 15.113636363636363 239.40944602272725 13.709161931818182Q235.74289772727272 12.3046875 233.5802556818182 9.893465909090908Q231.41761363636363 7.4822443181818175 230.7713068181818 4.474431818181818L240.5653409090909 3.156960227272727Q241.0127840909091 4.300426136363636 241.9822443181818 5.294744318181818Q242.95170454545456 6.2890625 244.55504261363637 6.898082386363637Q246.1583806818182 7.5071022727272725 248.47017045454547 7.5071022727272725Q251.92542613636363 7.5071022727272725 254.17507102272728 5.829190340909091Q256.42471590909093 4.151278409090909 256.42471590909093 0.22372159090909088V-6.761363636363636H255.97727272727272Q255.28125 -5.170454545454545 253.88920454545456 -3.753551136363636Q252.4971590909091 -2.336647727272727 250.3096590909091 -1.4417613636363635Q248.1221590909091 -0.546875 245.08948863636363 -0.546875Q240.7890625 -0.546875 237.2716619318182 -2.547940340909091Q233.75426136363637 -4.549005681818182 231.67862215909093 -8.687855113636363Q229.60298295454547 -12.826704545454545 229.60298295454547 -19.165482954545453Q229.60298295454547 -25.65340909090909 231.7159090909091 -30.003551136363633Q233.82883522727272 -34.35369318181818 237.34623579545456 -36.51633522727273Q240.86363636363637 -38.67897727272727 245.0646306818182 -38.67897727272727Q248.2713068181818 -38.67897727272727 250.43394886363637 -37.59765625Q252.5965909090909 -36.51633522727273 253.92649147727275 -34.91299715909091Q255.25639204545456 -33.309659090909086 255.97727272727272 -31.768465909090907H256.375V-38.18181818181818H266.88991477272725V0.3728693181818182Q266.88991477272725 5.245028409090909 264.5035511363636 8.526278409090908Q262.1171875 11.807528409090908 257.90376420454544 13.460582386363637Q253.6903409090909 15.113636363636363 248.2215909090909 15.113636363636363ZM248.4453125 -8.501420454545453Q251.0056818181818 -8.501420454545453 252.7830255681818 -9.781605113636363Q254.5603693181818 -11.061789772727272 255.5174005681818 -13.460582386363637Q256.4744318181818 -15.859375 256.4744318181818 -19.215198863636363Q256.4744318181818 -22.571022727272727 255.52982954545456 -25.044389204545453Q254.58522727272728 -27.51775568181818 252.79545454545456 -28.88494318181818Q251.0056818181818 -30.25213068181818 248.4453125 -30.25213068181818Q245.83522727272728 -30.25213068181818 244.04545454545456 -28.84765625Q242.2556818181818 -27.443181818181817 241.3359375 -24.95738636363636Q240.4161931818182 -22.471590909090907 240.4161931818182 -19.215198863636363Q240.4161931818182 -15.909090909090908 241.34836647727275 -13.510298295454545Q242.28053977272728 -11.111505681818182 244.05788352272728 -9.806463068181817Q245.83522727272728 -8.501420454545453 248.4453125 -8.501420454545453Z"/></g></svg></a>
  <p>Thinkng · Consultoria especializada em IA</p>
  <p>Think, de pensar o problema. ng, de engineering.</p>
  <p class="copyright">© 2026 Thinkng. Todos os direitos reservados.</p>
</footer>
```

## Header

Grupo: Navegação — header fixo em vidro escuro

Barra fixa no topo em vidro escuro: fundo `header-glass` (carbon a 76%) + `backdrop-filter: blur(16px)`, borda inferior `line`; ao rolar vira `header-glass-scrolled` com `shadow-header` (uma linha de areia a 8%).

- Ordem: logo padrão (`thinkng-logo-on-dark.svg`) → nav (Inter 600 0.9rem, `fg-muted`; hover em `fg`; ativo em `fg` com traço magenta de 2px embaixo) → CTA `.btn-accent.btn-small` (rótulo em 19px).
- Conteúdo no `.container` (máx. 1280px, padding lateral 64px). Abaixo de 760px a nav vira menu mobile.
- `html { scroll-padding-top: 88px }` compensa a altura do header nas âncoras.

```html
<div style="background:var(--bg);padding-bottom:20px">
  <header class="site-header">
    <div class="header-inner">
      <a class="logo" href="#" aria-label="Thinkng — início"><svg class="logo-img" viewBox="0 0 415.1 120" role="img" aria-label="Thinkng"><path fill="#F5F0E8" d="M30 8H90A22 22 0 0 1 112 30V70A22 22 0 0 1 90 92H56L32 113.5Q29 116 29.6 112L33 92H30A22 22 0 0 1 8 70V30A22 22 0 0 1 30 8Z"/><path fill="#26282B" transform="translate(30.73 72.55)" d="M1.9375 -36.24005681818182V-45.09090909090909H40.04900568181819V-36.24005681818182H26.376420454545457V0.0H15.632102272727273V-36.24005681818182Z"/><circle fill="#FB1A48" cx="80.27" cy="65.75" r="6.8"/><g transform="translate(140 75.45)"><path fill="#F5F0E8" d="M2.4857954545454546 -42.03480113636363V-50.90909090909091H44.296875V-42.03480113636363H28.7109375V0.0H18.071732954545453V-42.03480113636363Z"/><path fill="#F5F0E8" d="M59.84801136363636 -22.073863636363637V0.0H49.25852272727273V-50.90909090909091H59.54971590909091V-31.4453125H59.997159090909086Q61.28977272727273 -34.82599431818181 64.17329545454545 -36.75248579545455Q67.05681818181819 -38.67897727272727 71.40696022727272 -38.67897727272727Q75.38423295454545 -38.67897727272727 78.35475852272728 -36.95134943181818Q81.3252840909091 -35.223721590909086 82.97833806818181 -32.00461647727273Q84.63139204545453 -28.785511363636363 84.6065340909091 -24.311079545454543V0.0H74.01704545454545V-22.421875Q74.0419034090909 -25.951704545454543 72.23970170454545 -27.915482954545453Q70.4375 -29.879261363636363 67.2059659090909 -29.879261363636363Q65.04332386363636 -29.879261363636363 63.39026988636363 -28.959517045454547Q61.73721590909091 -28.039772727272727 60.80504261363636 -26.28728693181818Q59.87286931818181 -24.534801136363637 59.84801136363636 -22.073863636363637Z"/><path fill="#F5F0E8" d="M91.2088068181818 0.0V-38.18181818181818H101.79829545454544V0.0ZM96.52840909090908 -43.10369318181818Q94.16690340909089 -43.10369318181818 92.48899147727272 -44.68217329545455Q90.81107954545453 -46.26065340909091 90.81107954545453 -48.47301136363636Q90.81107954545453 -50.66051136363636 92.48899147727272 -52.23899147727272Q94.16690340909089 -53.817471590909086 96.52840909090908 -53.817471590909086Q98.88991477272725 -53.817471590909086 100.56782670454544 -52.23899147727272Q102.24573863636363 -50.66051136363636 102.24573863636363 -48.47301136363636Q102.24573863636363 -46.26065340909091 100.56782670454544 -44.68217329545455Q98.88991477272725 -43.10369318181818 96.52840909090908 -43.10369318181818Z"/><path fill="#F5F0E8" d="M119.08948863636363 -22.073863636363637V0.0H108.49999999999999V-38.18181818181818H118.59232954545453V-31.4453125H119.03977272727272Q120.3075284090909 -34.77627840909091 123.29048295454545 -36.72762784090909Q126.2734375 -38.67897727272727 130.52414772727272 -38.67897727272727Q134.50142045454544 -38.67897727272727 137.45951704545453 -36.93892045454545Q140.41761363636363 -35.19886363636363 142.05823863636363 -31.97975852272727Q143.69886363636363 -28.760653409090907 143.69886363636363 -24.311079545454543V0.0H133.109375V-22.421875Q133.13423295454544 -25.92684659090909 131.31960227272725 -27.903053977272727Q129.5049715909091 -29.879261363636363 126.3231534090909 -29.879261363636363Q124.18536931818181 -29.879261363636363 122.55717329545453 -28.959517045454547Q120.92897727272727 -28.039772727272727 120.02166193181817 -26.28728693181818Q119.11434659090908 -24.534801136363637 119.08948863636363 -22.073863636363637Z"/><path fill="#F5F0E8" d="M159.87144886363635 -10.987215909090908 159.8963068181818 -23.68963068181818H161.4375L173.66761363636363 -38.18181818181818H185.8231534090909L169.39204545454544 -18.991477272727273H166.88139204545453ZM150.2762784090909 0.0V-50.90909090909091H160.86576704545453V0.0ZM174.13991477272725 0.0 162.9041193181818 -16.62997159090909 169.9637784090909 -24.112215909090907 186.54403409090907 0.0Z"/><path fill="#FB1A48" d="M199.8330965909091 -22.073863636363637V0.0H189.24360795454547V-38.18181818181818H199.3359375V-31.4453125H199.7833806818182Q201.05113636363637 -34.77627840909091 204.03409090909093 -36.72762784090909Q207.01704545454547 -38.67897727272727 211.2677556818182 -38.67897727272727Q215.2450284090909 -38.67897727272727 218.203125 -36.93892045454545Q221.1612215909091 -35.19886363636363 222.8018465909091 -31.97975852272727Q224.4424715909091 -28.760653409090907 224.4424715909091 -24.311079545454543V0.0H213.85298295454547V-22.421875Q213.8778409090909 -25.92684659090909 212.06321022727275 -27.903053977272727Q210.24857954545456 -29.879261363636363 207.06676136363637 -29.879261363636363Q204.92897727272728 -29.879261363636363 203.30078125 -28.959517045454547Q201.67258522727272 -28.039772727272727 200.76526988636363 -26.28728693181818Q199.85795454545456 -24.534801136363637 199.8330965909091 -22.073863636363637Z"/><path fill="#FB1A48" d="M248.2215909090909 15.113636363636363Q243.0759943181818 15.113636363636363 239.40944602272725 13.709161931818182Q235.74289772727272 12.3046875 233.5802556818182 9.893465909090908Q231.41761363636363 7.4822443181818175 230.7713068181818 4.474431818181818L240.5653409090909 3.156960227272727Q241.0127840909091 4.300426136363636 241.9822443181818 5.294744318181818Q242.95170454545456 6.2890625 244.55504261363637 6.898082386363637Q246.1583806818182 7.5071022727272725 248.47017045454547 7.5071022727272725Q251.92542613636363 7.5071022727272725 254.17507102272728 5.829190340909091Q256.42471590909093 4.151278409090909 256.42471590909093 0.22372159090909088V-6.761363636363636H255.97727272727272Q255.28125 -5.170454545454545 253.88920454545456 -3.753551136363636Q252.4971590909091 -2.336647727272727 250.3096590909091 -1.4417613636363635Q248.1221590909091 -0.546875 245.08948863636363 -0.546875Q240.7890625 -0.546875 237.2716619318182 -2.547940340909091Q233.75426136363637 -4.549005681818182 231.67862215909093 -8.687855113636363Q229.60298295454547 -12.826704545454545 229.60298295454547 -19.165482954545453Q229.60298295454547 -25.65340909090909 231.7159090909091 -30.003551136363633Q233.82883522727272 -34.35369318181818 237.34623579545456 -36.51633522727273Q240.86363636363637 -38.67897727272727 245.0646306818182 -38.67897727272727Q248.2713068181818 -38.67897727272727 250.43394886363637 -37.59765625Q252.5965909090909 -36.51633522727273 253.92649147727275 -34.91299715909091Q255.25639204545456 -33.309659090909086 255.97727272727272 -31.768465909090907H256.375V-38.18181818181818H266.88991477272725V0.3728693181818182Q266.88991477272725 5.245028409090909 264.5035511363636 8.526278409090908Q262.1171875 11.807528409090908 257.90376420454544 13.460582386363637Q253.6903409090909 15.113636363636363 248.2215909090909 15.113636363636363ZM248.4453125 -8.501420454545453Q251.0056818181818 -8.501420454545453 252.7830255681818 -9.781605113636363Q254.5603693181818 -11.061789772727272 255.5174005681818 -13.460582386363637Q256.4744318181818 -15.859375 256.4744318181818 -19.215198863636363Q256.4744318181818 -22.571022727272727 255.52982954545456 -25.044389204545453Q254.58522727272728 -27.51775568181818 252.79545454545456 -28.88494318181818Q251.0056818181818 -30.25213068181818 248.4453125 -30.25213068181818Q245.83522727272728 -30.25213068181818 244.04545454545456 -28.84765625Q242.2556818181818 -27.443181818181817 241.3359375 -24.95738636363636Q240.4161931818182 -22.471590909090907 240.4161931818182 -19.215198863636363Q240.4161931818182 -15.909090909090908 241.34836647727275 -13.510298295454545Q242.28053977272728 -11.111505681818182 244.05788352272728 -9.806463068181817Q245.83522727272728 -8.501420454545453 248.4453125 -8.501420454545453Z"/></g></svg></a>
      <nav class="site-nav"><a class="active" href="#">Como atuamos</a><a href="#">Método</a><a href="#">Materiais</a><a href="#">Autoavaliação</a><a href="#">Contato</a></nav>
      <a class="btn btn-accent btn-small" href="#">Agendar conversa</a>
    </div>
  </header>
</div>
```

## MobileMenu

Grupo: Navegação — botão de menu e navegação aberta no mobile

Abaixo de 760px a navegação do header vira menu: botão `.mobile-menu-toggle` (44px, ícone de menu) e a lista `.mobile-nav` em `surface-raised`, um link por linha.

- O botão controla a lista com `aria-controls` e `aria-expanded`; troque o ícone para "fechar" quando aberto.
- Link ativo em areia com fundo areia a 5%; demais em `fg-muted`.
- O header no mobile usa sempre `header-glass-scrolled` (mais opaco).

```html
<div style="width:375px;background:var(--bg);padding-bottom:16px">
  <header class="site-header" style="background:var(--header-glass-scrolled)"><div class="header-inner" style="min-height:64px;padding:0 18px">
    <a class="logo" href="#" aria-label="Thinkng"><svg class="logo-img" style="height:32px" viewBox="0 0 120 120" aria-hidden="true"><path fill="#F5F0E8" d="M30 8H90A22 22 0 0 1 112 30V70A22 22 0 0 1 90 92H56L32 113.5Q29 116 29.6 112L33 92H30A22 22 0 0 1 8 70V30A22 22 0 0 1 30 8Z"/><path fill="#26282B" transform="translate(30.73 72.55)" d="M1.9375 -36.24V-45.09H40.05V-36.24H26.38V0H15.63V-36.24Z"/><circle fill="#FB1A48" cx="80.27" cy="65.75" r="6.8"/></svg></a>
    <button class="mobile-menu-toggle" aria-controls="mn" aria-expanded="true" aria-label="Fechar menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
  </div></header>
  <nav class="mobile-nav" id="mn" style="margin:12px 16px 0"><a class="active" href="#">Como atuamos</a><a href="#">Método</a><a href="#">Materiais</a><a href="#">Autoavaliação</a><a href="#">Contato</a></nav>
</div>
<script>
var t = document.querySelector('.mobile-menu-toggle'), n = document.getElementById('mn');
var icons = { open: "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 6h16M4 12h16M4 18h16\"/></svg>", close: "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M18 6 6 18M6 6l12 12\"/></svg>" };
t.addEventListener('click', function () {
  var open = t.getAttribute('aria-expanded') !== 'true';
  t.setAttribute('aria-expanded', open); n.hidden = !open;
  t.innerHTML = open ? icons.close : icons.open; t.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
});
</script>
```

## Pagination

Grupo: Navegação — páginas numeradas

Paginação: `<nav class="pagination" aria-label="Paginação">` com links quadrados de 38px. Página atual em areia com número carbon (`aria-current="page"`).

- Anterior/Próxima com texto, não só seta.
- Reticências em `<span class="is-gap">`.

```html
<div style="padding:24px;background:var(--bg)">
<nav class="pagination" aria-label="Paginação"><a href="#">Anterior</a><a href="#">1</a><a href="#" aria-current="page">2</a><a href="#">3</a><span class="is-gap">…</span><a href="#">8</a><a href="#">Próxima</a></nav>
</div>
```

## Tabs

Grupo: Navegação — abas com traço magenta na ativa

Abas: `.tabs` com `.tab-list` (`role="tablist"`), botões `.tab` (`role="tab"`, `aria-selected`) e painéis `.tab-panel` (`role="tabpanel"`).

- Mesmo visual da navegação: `fg-muted`, ativa em areia com traço magenta de 2px embaixo.
- Setas do teclado trocam de aba (o exemplo traz o script).
- Use para 2–6 conteúdos do mesmo nível; mais do que isso, prefira uma lista.

```html
<div style="padding:28px;background:var(--bg)">
<div class="tabs">
  <div class="tab-list" role="tablist" aria-label="Frentes de atuação">
    <button class="tab" role="tab" aria-selected="true" aria-controls="p1" id="t1">Avaliação</button>
    <button class="tab" role="tab" aria-selected="false" aria-controls="p2" id="t2" tabindex="-1">Transformação</button>
    <button class="tab" role="tab" aria-selected="false" aria-controls="p3" id="t3" tabindex="-1">Playbooks</button>
    <button class="tab" role="tab" aria-selected="false" aria-controls="p4" id="t4" tabindex="-1">Construção</button>
  </div>
  <p class="tab-panel" role="tabpanel" id="p1" aria-labelledby="t1">Avaliamos dados, processos, pessoas e tecnologia. Você recebe o diagnóstico, o nível de maturidade e um roadmap priorizado.</p>
  <p class="tab-panel" role="tabpanel" id="p2" aria-labelledby="t2" hidden>Conduzimos a adoção: priorização de casos de uso, governança e acompanhamento.</p>
  <p class="tab-panel" role="tabpanel" id="p3" aria-labelledby="t3" hidden>Playbooks para o seu time montar e operar o desenvolvimento interno com IA (Agentic SDLC).</p>
  <p class="tab-panel" role="tabpanel" id="p4" aria-labelledby="t4" hidden>Quando faz sentido construir, desenhamos a arquitetura e lideramos a parte técnica com parceiros de execução.</p>
</div>
<script>
var tabs = [].slice.call(document.querySelectorAll('.tab'));
function sel(t) { tabs.forEach(function (x) { var on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; document.getElementById(x.getAttribute('aria-controls')).hidden = !on; }); t.focus(); }
tabs.forEach(function (t, i) {
  t.addEventListener('click', function () { sel(t); });
  t.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') sel(tabs[(i + 1) % tabs.length]); if (e.key === 'ArrowLeft') sel(tabs[(i - 1 + tabs.length) % tabs.length]); });
});
</script>
</div>
```

## Toast

Grupo: Sobreposições — avisos temporários com ponto de estado

Aviso temporário no canto da tela: `.toast` em `surface-raised` com `shadow-card`, título em `<strong>`, detalhe em `<p>` e ação opcional em `.link-button`.

- O ponto à esquerda indica o tipo: magenta (padrão), `data-kind="success"` (verde), `"warning"` (âmbar) ou `"info"` (azul). O texto diz o que aconteceu; a cor só reforça.
- Entra com `.is-entering`; some sozinho depois de ~5s, exceto erros.
- Agrupe em `.toast-stack`, fixo no canto inferior direito.

```html
<div style="padding:24px;background:var(--bg)">
<div class="toast-stack">
<div class="toast" data-kind="success" role="status"><div><strong>Materiais liberados.</strong><p>Os links também foram para o seu e-mail.</p></div></div>
<div class="toast" role="status"><div><strong>Resultado enviado.</strong><p>Confira sua caixa de entrada.</p></div><button class="link-button">Desfazer</button></div>
<div class="toast" data-kind="warning" role="status"><div><strong>Use um e-mail corporativo.</strong><p>E-mails pessoais não são aceitos.</p></div></div>
</div>
</div>
```

## Tooltip

Grupo: Sobreposições — dica em CSS com data-tooltip

Dica curta sem JavaScript: qualquer elemento com `data-tooltip="texto"` mostra a dica no hover e no foco. Areia com texto carbon (13:1), 0.8rem.

- Só complemento: a informação essencial nunca fica só na dica.
- Até ~8 palavras. Em botões só com ícone, use também `aria-label`.
- `.is-open` força a dica visível (usado na prévia).

```html
<div style="padding:24px;background:var(--bg)">
<div style="display:flex;gap:28px;align-items:center;padding-top:40px">
<button class="btn btn-secondary btn-icon is-open" data-tooltip="Baixar material" aria-label="Baixar material"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg></button>
<button class="btn btn-secondary btn-icon" data-tooltip="Agendar conversa" aria-label="Agendar conversa"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM16 2v4M8 2v4M3 10h18"/></svg></button>
<span class="badge" data-tooltip="AI Maturity Assessment" tabindex="0">Avaliação</span>
</div>
</div>
```

## FAQ

Grupo: Conteúdo — perguntas frequentes em acordeão

Perguntas frequentes do site: `.faq-list` com `<details>`/`<summary>`. Sinal de "+" magenta à direita (vira "−" aberto); linhas separadas por `line`.

- Acessível sem JavaScript: `<details>` já abre e fecha pelo teclado.
- Pergunta em areia (650), resposta em `fg-muted`.
- No site o FAQ fica num `.split-block` (título à esquerda, lista à direita).

```html
<div style="padding:28px;background:var(--bg)">
<div class="split-block">
<div><p class="eyebrow">Perguntas frequentes</p><h2 style="margin:8px 0 0;font-size:var(--text-h2);font-weight:550;line-height:1.1">Antes de conversar.</h2></div>
<div class="faq-list">
<details open><summary>Quanto custa a avaliação?</summary><p>Depende do porte e do escopo. Conte o contexto e enviamos uma proposta.</p></details>
<details><summary>Preciso ter os dados organizados?</summary><p>Não. A avaliação começa justamente por aí.</p></details>
<details><summary>Vocês também constroem?</summary><p>Sim, com parceiros de execução e a Thinkng liderando a arquitetura.</p></details>
</div>
</div>
</div>
```

## ButtonFeedback

Grupo: Movimento — clique, carregando e concluído

Efeitos de clique e de estado para o Button existente. São classes opcionais somadas a `.btn`; o botão padrão não muda.

- **`.btn-press`** — ao clicar, o botão afunda (escala 0.97, 80ms). Vale para qualquer variante.
- **`.btn-ripple`** — ao clicar, um clarão se espalha do centro e volta à cor do botão em 600ms. Só no `.btn-primary` (o clarão é `fg-muted`). Não use no `.btn-accent`: o magenta não ganha versão mais clara nem mais escura. Nem no `.btn-secondary` (o vidro não comporta o efeito).
- **`.is-loading`** — depois do clique, enquanto a ação roda: o rótulo some, um spinner de 18px em areia entra no lugar (no primário, em carbon) e o botão não aceita novos cliques. Mantenha a largura do botão. Marque `aria-busy="true"`.
- **`.is-done`** — confirmação: um check (`.btn-check`, SVG fornecido pelo consumidor) se desenha em 400ms ao lado do novo rótulo ("Enviado"). Volte ao estado normal depois de ~1.5s ou troque de tela.
- A troca entre os estados é feita pelo consumidor, em JavaScript. A prévia tem um exemplo no primeiro botão.
- Use `.is-loading` em toda ação que demore mais de ~300ms (envio de formulário, pagamento). `.btn-press` e `.btn-ripple` são para os CTAs; em links de navegação, o hover já basta.
- Com `prefers-reduced-motion`, o botão não afunda nem sobe e o check aparece pronto.

```html
<div style="display:grid;gap:18px;padding:24px 28px;background:var(--bg)">
  <div style="display:flex;flex-wrap:wrap;gap:14px;align-items:center">
    <button class="btn btn-accent btn-press" data-demo>Clique aqui</button>
    <button class="btn btn-primary btn-press btn-ripple">Clique aqui</button>
    <button class="btn btn-secondary btn-press">Clique aqui</button>
    <span style="font-size:0.84rem;color:var(--fg-muted)">Clique: o botão afunda; no primário a cor se espalha.</span>
  </div>
  <div style="display:flex;flex-wrap:wrap;gap:14px;align-items:center">
    <button class="btn btn-accent is-loading" aria-busy="true">Enviar</button>
    <button class="btn btn-secondary is-loading" aria-busy="true">Enviar</button>
    <button class="btn btn-accent is-done"><svg class="btn-check" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>Enviado</button>
    <span style="font-size:0.84rem;color:var(--fg-muted)">Estados: carregando e concluído.</span>
  </div>
</div>
<script>
  (function () {
    var b = document.querySelector('[data-demo]'); if (!b) return;
    var label = b.textContent, check = '<svg class="btn-check" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
    b.addEventListener('click', function () {
      b.classList.add('is-loading'); b.setAttribute('aria-busy', 'true');
      setTimeout(function () {
        b.classList.remove('is-loading'); b.removeAttribute('aria-busy');
        b.classList.add('is-done'); b.innerHTML = check + 'Enviado';
        setTimeout(function () { b.classList.remove('is-done'); b.textContent = label; }, 1400);
      }, 1200);
    });
  })();
</script>
```

## Preloader

Grupo: Movimento — tela de carregamento: padrão sobre carbon e variante clara

Tela de carregamento da página: o balão do logo (versão on-dark) no centro, com o ponto magenta pulsando, e uma barra de progresso fina embaixo.

- Estrutura: `.preloader` (cobre a tela, fundo `bg` carbon) → `.preloader-mark` (SVG do símbolo com `.preloader-bubble` em areia, `.preloader-t` em carbon, `.preloader-dot` em magenta) → `.progress.is-indeterminate`.
- Só o ponto se move (1.2s, vai e volta). O balão e o T ficam parados: o logo nunca gira, pisca nem se deforma.
- Sobre areia (raro: só se a página abrir numa seção clara): `.preloader.on-light`.
- Quando a página estiver pronta, adicione `.is-done`: o preloader some em 400ms. O consumidor fornece esse gatilho (por exemplo, no evento `load`).
- Use só no carregamento inicial ou em trocas de página que passem de ~1s. Para esperas dentro da página, use Spinner, Skeleton ou Progress.
- Acessibilidade: `role="status"` e `aria-label="Carregando"`. Com `prefers-reduced-motion`, o ponto para de pulsar.

```html
<div style="display:grid;grid-template-columns:1fr 1fr;height:220px">
  <div class="preloader" role="status" aria-label="Carregando" style="position:relative;inset:auto"><svg class="preloader-mark" viewBox="0 0 120 120" aria-hidden="true"><path class="preloader-bubble" d="M30 8H90A22 22 0 0 1 112 30V70A22 22 0 0 1 90 92H56L32 113.5Q29 116 29.6 112L33 92H30A22 22 0 0 1 8 70V30A22 22 0 0 1 30 8Z"/><path class="preloader-t" transform="translate(30.73 72.55)" d="M1.9375 -36.24005681818182V-45.09090909090909H40.04900568181819V-36.24005681818182H26.376420454545457V0.0H15.632102272727273V-36.24005681818182Z"/><circle class="preloader-dot" cx="80.27" cy="65.75" r="6.8"/></svg><div class="progress is-indeterminate"><div class="progress-bar"></div></div></div>
  <div class="preloader on-light" role="status" aria-label="Carregando" style="position:relative;inset:auto"><svg class="preloader-mark" viewBox="0 0 120 120" aria-hidden="true"><path class="preloader-bubble" d="M30 8H90A22 22 0 0 1 112 30V70A22 22 0 0 1 90 92H56L32 113.5Q29 116 29.6 112L33 92H30A22 22 0 0 1 8 70V30A22 22 0 0 1 30 8Z"/><path class="preloader-t" transform="translate(30.73 72.55)" d="M1.9375 -36.24005681818182V-45.09090909090909H40.04900568181819V-36.24005681818182H26.376420454545457V0.0H15.632102272727273V-36.24005681818182Z"/><circle class="preloader-dot" cx="80.27" cy="65.75" r="6.8"/></svg><div class="progress is-indeterminate"><div class="progress-bar"></div></div></div>
</div>
```

## Progress

Grupo: Movimento — progresso conhecido e indeterminado

Barra de progresso fina (4px): trilho em `line` (areia a 10%), preenchimento em `accent` (3.8:1 sobre carbon), cantos `radius-pill`.

- Progresso conhecido: defina `--value` no `.progress-bar` (ex.: `style="--value:64%"`). A largura transita em 200ms.
- Sem duração conhecida: `.progress.is-indeterminate` faz um trecho de 40% percorrer o trilho a cada 1.2s.
- Sempre com um rótulo de texto em `fg-muted` por perto dizendo o que está em andamento.
- Acessibilidade: `role="progressbar"` com `aria-valuenow` quando o valor é conhecido. Com `prefers-reduced-motion`, a versão indeterminada fica parada e esmaecida.

```html
<div style="display:grid;gap:22px;padding:28px 32px;background:var(--bg)">
  <div><div style="font-size:0.84rem;color:var(--fg-muted);margin-bottom:8px">Enviando arquivo · 64%</div><div class="progress" role="progressbar" aria-valuenow="64" aria-valuemin="0" aria-valuemax="100"><div class="progress-bar" style="--value:64%"></div></div></div>
  <div><div style="font-size:0.84rem;color:var(--fg-muted);margin-bottom:8px">Processando</div><div class="progress is-indeterminate" role="progressbar" aria-label="Processando"><div class="progress-bar"></div></div></div>
</div>
```

## Reveal

Grupo: Movimento — entrada ao rolar, em cascata

Entrada de conteúdo ao rolar a página: o elemento sobe 16px e aparece em 500ms. É o `animate-on-scroll` do site, com nome e regras definidos.

- Marque o elemento com `.reveal`. Quando ele entrar na tela, adicione `.is-visible` (o consumidor faz isso com `IntersectionObserver`).
- Cascata: em grupos (cards, listas), defina `--i` em cada item (0, 1, 2…). Cada passo atrasa 80ms. Limite a cascata a ~6 itens.
- Sem `.is-visible` o elemento fica como está, visível. Assim o conteúdo não some se o JavaScript falhar.
- Anime uma vez só: não repita a entrada quando o usuário rola de volta.
- Não use em texto do primeiro bloco da página (hero) nem em elementos de navegação.
- Com `prefers-reduced-motion`, o conteúdo aparece direto, sem movimento.

```html
<div style="padding:24px 28px;background:var(--bg)">
  <div class="process-grid" data-reveal-demo>
    <article class="process-card reveal is-visible" style="--i:0"><p class="eyebrow">01</p><h3>Descoberta</h3><p>Entra primeiro.</p></article>
    <article class="process-card reveal is-visible" style="--i:1"><p class="eyebrow">02</p><h3>Arquitetura</h3><p>80ms depois.</p></article>
    <article class="process-card reveal is-visible" style="--i:2"><p class="eyebrow">03</p><h3>Construção</h3><p>160ms depois.</p></article>
  </div>
  <button class="btn btn-secondary btn-small" data-replay style="margin-top:16px">Repetir animação</button>
</div>
<script>
  (function () {
    var btn = document.querySelector('[data-replay]'), items = document.querySelectorAll('[data-reveal-demo] .reveal');
    if (!btn) return;
    btn.addEventListener('click', function () {
      items.forEach(function (el) { el.classList.remove('is-visible'); });
      requestAnimationFrame(function () { requestAnimationFrame(function () { items.forEach(function (el) { el.classList.add('is-visible'); }); }); });
    });
  })();
</script>
```

## Skeleton

Grupo: Movimento — esqueleto de card enquanto o conteúdo carrega

Blocos no lugar do conteúdo enquanto ele carrega: bloco em `surface-raised` (ou `surface`, dentro de um card raised) com um brilho de areia a 6% passando a cada 1.4s.

- `.skeleton` é o bloco base (defina largura e altura); `.skeleton-text` é uma linha de texto (14px); `.skeleton-title` é um título (24px, 60% da largura).
- Monte o esqueleto dentro do próprio componente (ex.: `.contact-card`), com a mesma estrutura do conteúdo final, para a página não pular quando ele chegar.
- Marque o contêiner com `aria-busy="true"` enquanto carrega.
- Com `prefers-reduced-motion`, o brilho para e os blocos ficam estáticos.

```html
<div style="padding:28px;background:var(--surface)">
  <div class="contact-card" style="max-width:460px" aria-busy="true">
    <span class="skeleton skeleton-text" style="width:28%"></span>
    <span class="skeleton skeleton-title"></span>
    <span class="skeleton skeleton-text"></span>
    <span class="skeleton skeleton-text" style="width:82%"></span>
  </div>
</div>
```

## Spinner

Grupo: Movimento — espera curta, em três tamanhos

Indicador de espera curta e sem duração conhecida: anel em `line` (areia a 10%) com um arco em `accent`, girando a cada 0.8s.

- Tamanhos: `.spinner-sm` (16px, dentro de botões e campos), `.spinner` (24px), `.spinner-lg` (40px, área vazia de um card).
- Na seção clara (`.light-section` ou `.on-light`): anel em carbon a 12%, arco continua magenta.
- Para carregar conteúdo com formato previsível (cards, listas), prefira Skeleton. Se o progresso é conhecido, use Progress.
- Acessibilidade: `role="status"` e `aria-label="Carregando"`. Com `prefers-reduced-motion`, gira mais devagar em vez de parar.

```html
<div style="display:grid;grid-template-columns:1fr 1fr">
  <div style="display:flex;align-items:center;gap:28px;padding:32px;background:var(--bg)"><span class="spinner spinner-sm" role="status" aria-label="Carregando"></span><span class="spinner" role="status" aria-label="Carregando"></span><span class="spinner spinner-lg" role="status" aria-label="Carregando"></span></div>
  <div class="light-section" style="display:flex;align-items:center;gap:28px;padding:32px"><span class="spinner spinner-sm"></span><span class="spinner"></span><span class="spinner spinner-lg"></span></div>
</div>
```

## PageExample

Grupo: Exemplos — página no tema escuro: bg → surface → bg → seção clara → bg

Uma página inteira no tema escuro, para conferir a proporção 60-30-10 de uma vez: header em vidro escuro → hero em `bg` → frentes de atuação em `surface` → uma `.light-section` → contato em `bg` → footer em `bg`.

- Carbon domina; a areia aparece no texto e numa única seção clara; o magenta fica no CTA, nos traços dos eyebrows, no link ativo e no "ng" do logo.
- Serve de referência de montagem, não é um componente: copie a ordem das seções e as classes (`.surface-section`, `.light-section`, `.process-grid`, `.contact-card`, `.field`).
- Se uma página tiver mais de duas seções claras, ou se a areia passar de um terço da altura, a proporção quebrou.

```html
<div class="pg">
  <header class="site-header">
    <div class="header-inner" style="padding:0 40px">
      <a class="logo" href="#" aria-label="Thinkng — início"><svg class="logo-img" viewBox="0 0 415.1 120" role="img" aria-label="Thinkng"><path fill="#F5F0E8" d="M30 8H90A22 22 0 0 1 112 30V70A22 22 0 0 1 90 92H56L32 113.5Q29 116 29.6 112L33 92H30A22 22 0 0 1 8 70V30A22 22 0 0 1 30 8Z"/><path fill="#26282B" transform="translate(30.73 72.55)" d="M1.9375 -36.24005681818182V-45.09090909090909H40.04900568181819V-36.24005681818182H26.376420454545457V0.0H15.632102272727273V-36.24005681818182Z"/><circle fill="#FB1A48" cx="80.27" cy="65.75" r="6.8"/><g transform="translate(140 75.45)"><path fill="#F5F0E8" d="M2.4857954545454546 -42.03480113636363V-50.90909090909091H44.296875V-42.03480113636363H28.7109375V0.0H18.071732954545453V-42.03480113636363Z"/><path fill="#F5F0E8" d="M59.84801136363636 -22.073863636363637V0.0H49.25852272727273V-50.90909090909091H59.54971590909091V-31.4453125H59.997159090909086Q61.28977272727273 -34.82599431818181 64.17329545454545 -36.75248579545455Q67.05681818181819 -38.67897727272727 71.40696022727272 -38.67897727272727Q75.38423295454545 -38.67897727272727 78.35475852272728 -36.95134943181818Q81.3252840909091 -35.223721590909086 82.97833806818181 -32.00461647727273Q84.63139204545453 -28.785511363636363 84.6065340909091 -24.311079545454543V0.0H74.01704545454545V-22.421875Q74.0419034090909 -25.951704545454543 72.23970170454545 -27.915482954545453Q70.4375 -29.879261363636363 67.2059659090909 -29.879261363636363Q65.04332386363636 -29.879261363636363 63.39026988636363 -28.959517045454547Q61.73721590909091 -28.039772727272727 60.80504261363636 -26.28728693181818Q59.87286931818181 -24.534801136363637 59.84801136363636 -22.073863636363637Z"/><path fill="#F5F0E8" d="M91.2088068181818 0.0V-38.18181818181818H101.79829545454544V0.0ZM96.52840909090908 -43.10369318181818Q94.16690340909089 -43.10369318181818 92.48899147727272 -44.68217329545455Q90.81107954545453 -46.26065340909091 90.81107954545453 -48.47301136363636Q90.81107954545453 -50.66051136363636 92.48899147727272 -52.23899147727272Q94.16690340909089 -53.817471590909086 96.52840909090908 -53.817471590909086Q98.88991477272725 -53.817471590909086 100.56782670454544 -52.23899147727272Q102.24573863636363 -50.66051136363636 102.24573863636363 -48.47301136363636Q102.24573863636363 -46.26065340909091 100.56782670454544 -44.68217329545455Q98.88991477272725 -43.10369318181818 96.52840909090908 -43.10369318181818Z"/><path fill="#F5F0E8" d="M119.08948863636363 -22.073863636363637V0.0H108.49999999999999V-38.18181818181818H118.59232954545453V-31.4453125H119.03977272727272Q120.3075284090909 -34.77627840909091 123.29048295454545 -36.72762784090909Q126.2734375 -38.67897727272727 130.52414772727272 -38.67897727272727Q134.50142045454544 -38.67897727272727 137.45951704545453 -36.93892045454545Q140.41761363636363 -35.19886363636363 142.05823863636363 -31.97975852272727Q143.69886363636363 -28.760653409090907 143.69886363636363 -24.311079545454543V0.0H133.109375V-22.421875Q133.13423295454544 -25.92684659090909 131.31960227272725 -27.903053977272727Q129.5049715909091 -29.879261363636363 126.3231534090909 -29.879261363636363Q124.18536931818181 -29.879261363636363 122.55717329545453 -28.959517045454547Q120.92897727272727 -28.039772727272727 120.02166193181817 -26.28728693181818Q119.11434659090908 -24.534801136363637 119.08948863636363 -22.073863636363637Z"/><path fill="#F5F0E8" d="M159.87144886363635 -10.987215909090908 159.8963068181818 -23.68963068181818H161.4375L173.66761363636363 -38.18181818181818H185.8231534090909L169.39204545454544 -18.991477272727273H166.88139204545453ZM150.2762784090909 0.0V-50.90909090909091H160.86576704545453V0.0ZM174.13991477272725 0.0 162.9041193181818 -16.62997159090909 169.9637784090909 -24.112215909090907 186.54403409090907 0.0Z"/><path fill="#FB1A48" d="M199.8330965909091 -22.073863636363637V0.0H189.24360795454547V-38.18181818181818H199.3359375V-31.4453125H199.7833806818182Q201.05113636363637 -34.77627840909091 204.03409090909093 -36.72762784090909Q207.01704545454547 -38.67897727272727 211.2677556818182 -38.67897727272727Q215.2450284090909 -38.67897727272727 218.203125 -36.93892045454545Q221.1612215909091 -35.19886363636363 222.8018465909091 -31.97975852272727Q224.4424715909091 -28.760653409090907 224.4424715909091 -24.311079545454543V0.0H213.85298295454547V-22.421875Q213.8778409090909 -25.92684659090909 212.06321022727275 -27.903053977272727Q210.24857954545456 -29.879261363636363 207.06676136363637 -29.879261363636363Q204.92897727272728 -29.879261363636363 203.30078125 -28.959517045454547Q201.67258522727272 -28.039772727272727 200.76526988636363 -26.28728693181818Q199.85795454545456 -24.534801136363637 199.8330965909091 -22.073863636363637Z"/><path fill="#FB1A48" d="M248.2215909090909 15.113636363636363Q243.0759943181818 15.113636363636363 239.40944602272725 13.709161931818182Q235.74289772727272 12.3046875 233.5802556818182 9.893465909090908Q231.41761363636363 7.4822443181818175 230.7713068181818 4.474431818181818L240.5653409090909 3.156960227272727Q241.0127840909091 4.300426136363636 241.9822443181818 5.294744318181818Q242.95170454545456 6.2890625 244.55504261363637 6.898082386363637Q246.1583806818182 7.5071022727272725 248.47017045454547 7.5071022727272725Q251.92542613636363 7.5071022727272725 254.17507102272728 5.829190340909091Q256.42471590909093 4.151278409090909 256.42471590909093 0.22372159090909088V-6.761363636363636H255.97727272727272Q255.28125 -5.170454545454545 253.88920454545456 -3.753551136363636Q252.4971590909091 -2.336647727272727 250.3096590909091 -1.4417613636363635Q248.1221590909091 -0.546875 245.08948863636363 -0.546875Q240.7890625 -0.546875 237.2716619318182 -2.547940340909091Q233.75426136363637 -4.549005681818182 231.67862215909093 -8.687855113636363Q229.60298295454547 -12.826704545454545 229.60298295454547 -19.165482954545453Q229.60298295454547 -25.65340909090909 231.7159090909091 -30.003551136363633Q233.82883522727272 -34.35369318181818 237.34623579545456 -36.51633522727273Q240.86363636363637 -38.67897727272727 245.0646306818182 -38.67897727272727Q248.2713068181818 -38.67897727272727 250.43394886363637 -37.59765625Q252.5965909090909 -36.51633522727273 253.92649147727275 -34.91299715909091Q255.25639204545456 -33.309659090909086 255.97727272727272 -31.768465909090907H256.375V-38.18181818181818H266.88991477272725V0.3728693181818182Q266.88991477272725 5.245028409090909 264.5035511363636 8.526278409090908Q262.1171875 11.807528409090908 257.90376420454544 13.460582386363637Q253.6903409090909 15.113636363636363 248.2215909090909 15.113636363636363ZM248.4453125 -8.501420454545453Q251.0056818181818 -8.501420454545453 252.7830255681818 -9.781605113636363Q254.5603693181818 -11.061789772727272 255.5174005681818 -13.460582386363637Q256.4744318181818 -15.859375 256.4744318181818 -19.215198863636363Q256.4744318181818 -22.571022727272727 255.52982954545456 -25.044389204545453Q254.58522727272728 -27.51775568181818 252.79545454545456 -28.88494318181818Q251.0056818181818 -30.25213068181818 248.4453125 -30.25213068181818Q245.83522727272728 -30.25213068181818 244.04545454545456 -28.84765625Q242.2556818181818 -27.443181818181817 241.3359375 -24.95738636363636Q240.4161931818182 -22.471590909090907 240.4161931818182 -19.215198863636363Q240.4161931818182 -15.909090909090908 241.34836647727275 -13.510298295454545Q242.28053977272728 -11.111505681818182 244.05788352272728 -9.806463068181817Q245.83522727272728 -8.501420454545453 248.4453125 -8.501420454545453Z"/></g></svg></a>
      <nav class="site-nav"><a class="active" href="#">Como atuamos</a><a href="#">Método</a><a href="#">Materiais</a><a href="#">Autoavaliação</a><a href="#">Contato</a></nav>
      <a class="btn btn-accent btn-small" href="#">Agendar conversa</a>
    </div>
  </header>

  <section class="pg-hero">
    <div>
      <p class="eyebrow">Consultoria especializada em IA</p>
      <h1>Ativamos a IA dentro da sua empresa.</h1>
      <p class="pg-sub">Avaliamos a maturidade da sua empresa em dados e IA e conduzimos a transição para AI-first.</p>
      <div class="pg-actions"><a class="btn btn-accent" href="#">Avaliar minha empresa</a><a class="btn btn-secondary" href="#">Agendar conversa</a></div>
    </div>
    <aside class="signal-panel">
      <p class="eyebrow">Avaliação de maturidade</p>
      <h2>Onde sua empresa está e qual é o próximo passo.</h2>
      <ul class="check-list">
        <li><span class="tick">✓</span><span>Diagnóstico de dados, processos, pessoas e tecnologia.</span></li>
        <li><span class="tick">✓</span><span>Nível de maturidade em IA, no modelo do Gartner.</span></li>
        <li><span class="tick">✓</span><span>Roadmap priorizado para chegar ao próximo nível.</span></li>
      </ul>
    </aside>
  </section>

  <section class="surface-section pg-sec">
    <p class="eyebrow">Como atuamos</p>
    <h2 class="pg-h2">Quatro frentes, da avaliação à construção.</h2>
    <div class="process-grid" style="grid-template-columns:repeat(4,minmax(0,1fr))">
      <article class="process-card"><p class="eyebrow">01</p><h3>Avaliação de maturidade em IA</h3><p>Avaliamos dados, processos, pessoas e tecnologia. Você recebe o diagnóstico, o nível de maturidade e um roadmap priorizado.</p></article>
      <article class="process-card"><p class="eyebrow">02</p><h3>Transformação AI-first</h3><p>Conduzimos a adoção: priorização de casos de uso, governança e acompanhamento.</p></article>
      <article class="process-card"><p class="eyebrow">03</p><h3>Playbooks de engenharia</h3><p>Playbooks para o seu time montar e operar o desenvolvimento interno com IA (Agentic SDLC).</p></article>
      <article class="process-card"><p class="eyebrow">04</p><h3>Construção de soluções</h3><p>Quando faz sentido construir, desenhamos a arquitetura e lideramos a parte técnica com parceiros de execução.</p></article>
    </div>
  </section>

  <section class="light-section pg-sec pg-light">
    <div>
      <p class="eyebrow">Rede de execução</p>
      <h2 class="pg-h2">Quem constrói com a gente.</h2>
    </div>
    <p class="pg-lead">Para construir, trabalhamos com parceiros de execução: desenvolvimento, squads e UX. A Thinkng lidera a arquitetura e a parte técnica. Os parceiros entram com o time de execução.</p>
  </section>

  <section class="pg-sec pg-contact">
    <div>
      <p class="eyebrow">Contato</p>
      <h2 class="pg-h2">Vamos conversar sobre a sua empresa.</h2>
      <p>Conte em poucas linhas onde a sua empresa está com dados e IA. Respondemos por e-mail.</p>
    </div>
    <form class="contact-card" onsubmit="return false">
      <label class="field"><span class="field-label">E-mail corporativo</span><input class="input" placeholder="voce@empresa.com"></label>
      <label class="field"><span class="field-label">Contexto</span><textarea class="textarea" style="min-height:84px" placeholder="Onde a sua empresa está com dados e IA"></textarea></label>
      <button class="btn btn-accent" style="justify-self:start">Enviar</button>
    </form>
  </section>

  <footer class="site-footer" style="padding:40px 40px 28px">
    <p style="margin:0">Thinkng · Consultoria especializada em IA</p>
    <p class="copyright">© 2026 Thinkng. Todos os direitos reservados.</p>
  </footer>
</div>
<style>
  html, body { margin: 0; }
  .pg { width: 1100px; background: var(--bg); font-family: var(--font-sans); }
  .pg-hero { display: grid; grid-template-columns: 1.15fr 1fr; gap: 48px; align-items: center; padding: 64px 40px; }
  .pg-hero h1 { margin: 14px 0 18px; max-width: 15.5ch; font-size: 3.05rem; font-weight: 600; line-height: 1.08; text-wrap: balance; }
  .pg-sub { margin: 0; max-width: 700px; font-size: 1.18rem; line-height: 1.5; }
  .pg-actions { display: flex; gap: 14px; margin-top: 28px; }
  .pg-sec { padding: 56px 40px; }
  .pg-h2 { margin: 12px 0 28px; font-size: 2.2rem; font-weight: 550; line-height: 1.05; }
  .pg-light { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: end; }
  .pg-light .pg-h2 { margin-bottom: 0; }
  .pg-lead { margin: 0; font-size: 1.1rem; line-height: 1.6; }
  .pg-contact { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: start; }
</style>
```

## Modal

Grupo: Capa

Diálogo: `<dialog class="modal">` aberto com `showModal()`. Corpo em `.modal-body` (título em `text-panel-title`), ações em `.modal-actions` e botão de fechar `.modal-close` (IconButton pequeno).

- Fundo da página escurecido (carbon a 72% + blur). Esc fecha; o foco volta para quem abriu.
- Uma decisão por modal; a ação principal fica à direita.
- A prévia mostra o modal em linha (`.is-inline`) e um botão que abre o de verdade.

```html
<!-- @dsCard group="Sobreposições" height=270 subtitle="diálogo modal com <dialog>" -->
<div style="padding:24px;background:var(--bg)">
<div style="display:grid;gap:16px;justify-items:start">
<dialog class="modal is-inline" open>
  <button class="btn btn-secondary btn-icon btn-small modal-close" aria-label="Fechar" onclick="this.closest('dialog').close()"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
  <div class="modal-body"><h2>Agendar conversa</h2><p>Escolha um horário na agenda. Na conversa, entendemos onde a sua empresa está com dados e IA.</p></div>
  <div class="modal-actions"><button class="btn btn-secondary btn-small">Agora não</button><a class="btn btn-accent btn-small" href="#">Escolher horário</a></div>
</dialog>
</div>
</div>
```
