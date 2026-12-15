# You Gym – site institucional

Landing page de uma página da **Academia You Gym – Guaramirim/SC**.
HTML, CSS e JavaScript puros: não tem build nem dependências. Basta subir a pasta para qualquer hospedagem estática.

```
you-gym/
├── index.html            ← todo o conteúdo (textos, preços, links)
├── robots.txt
├── sitemap.xml
└── assets/
    ├── css/style.css     ← cores, fontes e layout
    ├── js/main.js        ← menu, dia de hoje nos horários, planos, galeria
    ├── fonts/            ← Archivo (Google Fonts, licença OFL), hospedada localmente
    └── img/
        ├── fachada-*.webp          ← fundo do topo (hero)
        ├── fachada-por-do-sol-640.webp ← foto da chamada final (retrato 9:16)
        ├── aulas-coletivas-*.webp  ← foto da seção Modalidades
        ├── logo-branco.* / logo-preto.*
        ├── og-image.jpg            ← imagem de compartilhamento (WhatsApp, Facebook)
        ├── favicon-48.png, apple-touch-icon.png, icon-512.png
        └── galeria/galeria-01.webp … galeria-06.webp
```

## Ver no computador

Abra um terminal na pasta `you-gym` e rode:

```
python -m http.server 8000
```

Depois acesse http://localhost:8000. Abrir o `index.html` com duplo clique também funciona, mas o mapa e algumas fontes podem não carregar.

## Publicar (Vercel ou Netlify)

- **Netlify**: arraste a pasta `you-gym` para https://app.netlify.com/drop.
- **Vercel**: `npx vercel` dentro da pasta, ou importe o repositório no painel. Não há comando de build. O diretório de saída é a própria pasta.

Se o domínio final **não** for `https://www.yougymacademia.com.br/`, procure esse endereço no `index.html`, no `robots.txt` e no `sitemap.xml` e troque pelo novo.
Ele aparece no canonical, no Open Graph e no schema.org.

> ⚠️ Hoje esse domínio aponta para a página de vendas do EVO, e os botões "Matricule-se" levam para
> `https://www.yougymacademia.com.br/YOUGYMSC/1/page/landing-page`. Se o domínio principal passar a apontar
> para este site, confirme com o suporte do EVO/W12 qual endereço a página de vendas vai usar (um subdomínio,
> por exemplo) e atualize os links "Matricule-se" e "Ver a agenda de aulas".

---

## Como trocar fotos

**Galeria:** substitua os arquivos em `assets/img/galeria/` **mantendo o mesmo nome**:

| Arquivo | Assunto sugerido | Formato ideal |
|---|---|---|
| galeria-01.webp | Área de musculação | horizontal 1600×1000 |
| galeria-02.webp | Sala de spinning | vertical 1200×1500 |
| galeria-03.webp | Vestiário / amenidades | vertical 1200×1500 |
| galeria-04.webp | Aulas coletivas | horizontal 1600×1000 |
| galeria-05.webp | Área kids | vertical 1200×1500 |
| galeria-06.webp | Lazer: sinuca e pebolim | vertical 1200×1500 |

Se mudar o assunto de uma foto, atualize também o texto `alt="..."` dela no `index.html` (seção `GALERIA`). Esse texto é lido por leitores de tela e aparece como legenda no zoom.

**Converter para WebP:** use https://squoosh.app (gratuito, roda no navegador). Arraste a foto, escolha *WebP*, qualidade 75–80 e largura máxima 1600 px.
Tente manter cada foto abaixo de 250 KB.

**Fundo do topo (hero):** troque `fachada-1000.webp`, `fachada-1600.webp`, `fachada-2400.webp` (horizontal) e
`fachada-mobile-600.webp`, `fachada-mobile-900.webp` (vertical, para celular) mantendo os nomes.

**Chamada final (antes do rodapé):** troque `fachada-por-do-sol-640.webp` por outra foto vertical (9:16), com o mesmo nome.

### Hero com vídeo

Para usar vídeo no fundo do topo, coloque o arquivo em `assets/video/hero.mp4` (curto, 10–15 s, sem áudio, até 4 MB)
e, no `index.html`, logo depois do `<picture class="hero-media">…</picture>`, adicione:

```html
<video class="hero-media" autoplay muted loop playsinline preload="none"
       poster="assets/img/fachada-1600.webp" aria-hidden="true">
  <source src="assets/video/hero.mp4" type="video/mp4">
</video>
```

E no `style.css`, junto da regra `.hero-media img`, adicione `.hero video.hero-media { object-fit: cover; }`.
Mantenha a imagem como reserva: ela aparece enquanto o vídeo carrega e em celulares no modo economia.

## Como trocar textos

Todo o texto está no `index.html`, separado por comentários (`<!-- ============ PLANOS ============ -->` etc.).
Edite direto no arquivo. Os trechos pendentes estão destacados em amarelo no site com `[CONFIRMAR]`
(classe `tbc`). Remova o `<mark class="tbc">…</mark>` quando substituir pelo texto real.

**Depoimentos:** na seção `DEPOIMENTOS`, troque o texto dentro de `<blockquote><p>…</p></blockquote>` e o nome em
`<strong>…</strong>`. Use avaliações reais do Google, de preferência com autorização do aluno.

## Como trocar preços e planos

Na seção `PLANOS` do `index.html`, cada card tem:

```html
<span class="price-int">129</span><span class="price-dec">,90</span>
<p class="price-note">Total de R$ 1.558,80 no cartão</p>
```

Atualize o número inteiro, os centavos e o total. Se a diferença entre anual e recorrente mudar, atualize também o selo
`economize R$ 360` no seletor (hoje: R$ 159,90 × 12 − R$ 1.558,80 = R$ 360).
Atualize também o `priceRange` no bloco `application/ld+json` do `<head>`.

Os preços foram copiados da página de vendas oficial (EVO) em **14/12/2026**.

## Como trocar horários

Os horários aparecem em três lugares do `index.html`:
1. topo da página (`hero-meta`);
2. seção `HORÁRIOS + MAPA` (lista) e rodapé;
3. bloco `openingHoursSpecification` no `<head>` (SEO).

## Cores e fontes

No topo do `assets/css/style.css`:

A paleta segue a identidade do Instagram e do logo: preto, branco e vermelho.

- `--red: #e10024`: fundo dos botões (texto branco com contraste AA).
- `--red-bright: #ff3049`: textos, ícones e linhas sobre fundo preto.
- `--red-ink: #b8001d`: textos vermelhos sobre fundo claro.
- `--ink: #0b0b0b` e `--paper: #f4f2ee`: preto e off-white da base.
- Fonte: **Archivo** (variável, de 400 a 800 e de 100% a 125% de largura).

As linhas de luz diagonais (classe `.beams`) vêm dos LEDs em "V" da fachada e dos chevrons da sala de aulas.

## Pendências [CONFIRMAR]

- [ ] O que o plano **VIP** inclui a mais (planos Anual VIP e Recorrente VIP)
- [ ] 3 depoimentos reais de alunos (texto e nome)
- [ ] @ do Instagram (rodapé; o link aponta hoje para instagram.com)
- [ ] Horários em feriados
- [ ] "Site desenvolvido por …" (rodapé)
- [ ] 6 fotos reais para a galeria
- [ ] CEP: os dados confirmados dizem **89270-000**, mas o rodapé do site EVO mostra 89270-504. O site usa 89270-000.
- [ ] Se a academia oferece mesmo aula experimental, e em que condições (gratuita ou não). O site não promete gratuidade.
