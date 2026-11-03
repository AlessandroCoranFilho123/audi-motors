# 🚗 Audi Motors

**Site de uma concessionária fictícia da Audi** – Página de vitrine de modelos construída com HTML5, CSS3 e JavaScript puro, com foco em responsividade, hierarquia visual e experiência do usuário.

<div align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Responsive-4EC0D7?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMjAiIGZpbGw9IiM0RUMwRDciLz48L3N2Zz4=" alt="Responsive" />
  <img src="https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel" />
</div>

## 🔗 Acessar o site

Hospedado gratuitamente na Vercel:

<div align="center">

**[audi-motors.vercel.app](https://audi-motors.vercel.app/)**

</div>

## 📸 Capturas de tela

<div align="center">
  <img src="/imagens/captura_de_tela1.webp" alt="Visão do site em desktop: seção inicial" width="100%" />
  <img src="/imagens/captura_de_tela2.webp" alt="Visão do site em desktop: grade de modelos" width="100%" />
  <img src="/imagens/captura_de_tela3.webp" alt="Visão do site em desktop: formulário de contato" width="100%" />
</div>

## ✨ Funcionalidades

- **Catálogo de modelos** – 9 veículos com motorização, potência, torque, aceleração e tração
- **Botão "Tenho interesse"** – feedback visual com confirmação temporária em cada card
- **Formulário de contato** – validação nativa e mensagem de confirmação simulada no navegador
- **Menu responsivo** – navegação vira um menu suspenso em telas pequenas
- **Design responsivo** – adaptado para desktop, tablet e celulares

## 🛠️ Tecnologias

- HTML5
- CSS3 (variáveis customizadas, Grid, Flexbox)
- JavaScript (DOM, sem frameworks)

## ▶️ Como executar localmente

O site é estático e não depende de build. Basta abrir o `index.html` no navegador ou servir a pasta raiz do projeto (recomendado, pois os caminhos são absolutos):

```bash
# na raiz do projeto
python -m http.server 8080
# depois acesse http://localhost:8080
```

## ℹ️ Informações adicionais

- Projeto **fictício**, criado para fins de estudo e portfólio: contatos, endereço e estatísticas não correspondem a uma empresa real.
- O formulário não envia dados a nenhum servidor; a confirmação é apenas visual.
