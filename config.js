// Configuração da página de estudo. Este arquivo fica PÚBLICO no GitHub:
// não coloque aqui senha nem chave do Gemini (a chave vai na aba Gestão, dentro da página).
window.ESTUDO_CONFIG = {
  // 1) ID do cliente OAuth do Google Cloud (termina em .apps.googleusercontent.com). Veja o LEIA-ME, passo 3.
  GOOGLE_CLIENT_ID: "330349299921-gb0lvc2hkqtdepnp2kijbnh1ouqbisbh.apps.googleusercontent.com",

  // 2) Códigos dos e-mails liberados. Entre na página com sua conta Google: ela mostra o código do seu e-mail.
  //    Copie entre aspas, um por linha, separados por vírgula. O código não revela o e-mail.
  ALLOWED_EMAIL_HASHES: [
    "1ba5b96af01216609c4842cad2df68fe1ff624eb64631f2332ba497f251a437e",
  ],

  // 3) false = página aberta, sem tela de login (decisão de 15/12/2026).
  //    O login do Google continua só na hora de ler os livros do Drive, na aba Gestão.
  EXIGIR_LOGIN: false
};
