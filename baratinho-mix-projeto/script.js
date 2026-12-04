const WHATSAPP_NUMBER = "5511999999999";

function configurar_abas() {
  const botoes_aba = document.querySelectorAll(".aba");
  const paineis_aba = document.querySelectorAll(".painel-aba");
  for (const botao of botoes_aba) {
    botao.addEventListener("click", function() {
      const alvo = botao.dataset.tab;
      for (const item of botoes_aba) {
        item.classList.remove("ativa");
       }
      for (const painel of paineis_aba) {
        painel.classList.remove("ativa");
       }
      botao.classList.add("ativa");
      const painel_selecionado = document.getElementById("painel-" + alvo);
      if (painel_selecionado) {
        painel_selecionado.classList.add("ativa");
       }
     });
   }
 }

function obter_dados_formulario() {
  const nome = document.getElementById("nome").value.trim();
  const condominio = document.getElementById("condominio").value.trim();
  const bairro_cidade = document.getElementById("bairro-cidade").value.trim();
  const unidades = document.getElementById("unidades").value.trim();
  return {
    nome: nome,
    condominio: condominio,
    bairro_cidade: bairro_cidade,
    unidades: unidades
   };
 }

function montar_mensagem(dados) {
  const local_texto = dados.bairro_cidade || "Parque São Vicente, Mauá - SP";
  const unidades_texto = dados.unidades || "não informada";
  return (
    "Olá, Baratinho Mix! Gostaria de avaliar a instalação de um mercadinho no condomínio. " +
    "Nome: " + dados.nome +
    " | Condomínio: " + dados.condominio +
    " | Local: " + local_texto +
    " | Unidades: " + unidades_texto
   );
 }

function configurar_formulario() {
  const formulario = document.getElementById("form-condominio");
  const mensagem_retorno = document.getElementById("mensagem-retorno");
  const botao_whatsapp = document.getElementById("btn-whatsapp");
  if (!formulario) {
    return;
   }
  formulario.addEventListener("submit", function(evento) {
    evento.preventDefault();
    const dados = obter_dados_formulario();
    if (!dados.nome || !dados.condominio) {
      mensagem_retorno.style.color = "#C8232C";
      mensagem_retorno.textContent = "Preencha pelo menos o seu nome e o nome do condomínio.";
      return;
     }
    mensagem_retorno.style.color = "#58741B";
    mensagem_retorno.textContent = montar_mensagem(dados);
   });
  if (botao_whatsapp) {
    botao_whatsapp.addEventListener("click", function() {
      const dados = obter_dados_formulario();
      if (!dados.nome || !dados.condominio) {
        mensagem_retorno.style.color = "#C8232C";
        mensagem_retorno.textContent = "Informe seu nome e o nome do condomínio antes de abrir o WhatsApp.";
        return;
       }
      const texto_codificado = encodeURIComponent(montar_mensagem(dados));
      const url_whatsapp = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + texto_codificado;
      window.open(url_whatsapp, "_blank", "noopener,noreferrer");
     });
   }
 }

configurar_abas();
configurar_formulario();
