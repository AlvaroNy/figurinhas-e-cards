/* =============================================================
   CONFIGURAÇÃO CENTRALIZADA — Figurinhas e Cards
   -------------------------------------------------------------
   Este é o ÚNICO lugar que você precisa editar para trocar
   links, textos principais e horário dos leilões.
   ============================================================= */

const CONFIG = {
  brandName: "Figurinhas e Cards",
  tagline: "Leilões para quem coleciona de verdade.",

  /* -----------------------------------------------------------
     LINK DO GRUPO DO WHATSAPP
     -----------------------------------------------------------
     ⚠️  COLE AQUI O LINK OFICIAL DO GRUPO.
     Enquanto estiver como "COLE_AQUI_O_LINK_DO_WHATSAPP" os
     botões avisam que o link ainda não foi configurado.

     Exemplo de link válido:
     https://chat.whatsapp.com/SEU_CODIGO_DO_GRUPO
     ----------------------------------------------------------- */
  whatsappLink: "https://chat.whatsapp.com/HQeAxvoTImgG6G0t5aQfLm?s=cl&p=a&ilr=1",

  /* Instagram (link público — troque se necessário) */
  instagramLink: "https://www.instagram.com/figurinhas__cards",

  /* Horário de referência dos leilões */
  auctionTime: "20h",

  /* Texto curto exibido perto das CTAs */
  auctionNote: "Leilões frequentes • 20h • Comunidade de colecionadores",

  /* Ano exibido no rodapé (atualizado automaticamente) */
  year: new Date().getFullYear()
};

/* Torna o CONFIG acessível globalmente para o main.js */
window.CONFIG = CONFIG;
