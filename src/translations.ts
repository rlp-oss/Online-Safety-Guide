/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface TranslationSet {
  appTitle: string;
  appSubtitle: string;
  byLine: string;
  translateBtn: string;
  searchLangPlaceholder: string;
  noLanguagesFound: string;
  
  // Tabs
  tabChecklist: string;
  tabChecklistDesc: string;
  tabTutorials: string;
  tabTutorialsDesc: string;
  tabAssistant: string;
  tabAssistantDesc: string;
  tabDatabase: string;
  tabDatabaseDesc: string;
  tabRecovery: string;
  tabRecoveryDesc: string;

  // Safeguards
  safeguardsTitle: string;
  safeguard1Title: string;
  safeguard1Desc: string;
  safeguard2Title: string;
  safeguard2Desc: string;
  safeguard3Title: string;
  safeguard3Desc: string;

  // General Buttons
  btnBack: string;
  btnNext: string;
  btnFinished: string;
  btnUnderstood: string;
}

export const LANGUAGES = [
  { code: "en", name: "English", nativeName: "English" },
  { code: "es", name: "Spanish", nativeName: "Español" },
  { code: "fr", name: "French", nativeName: "Français" },
  { code: "de", name: "German", nativeName: "Deutsch" },
  { code: "it", name: "Italian", nativeName: "Italiano" },
  { code: "zh", name: "Chinese", nativeName: "简体中文" },
  { code: "pt", name: "Portuguese", nativeName: "Português" },
  { code: "ja", name: "Japanese", nativeName: "日本語" },
  { code: "ar", name: "Arabic", nativeName: "العربية" },
  { code: "hi", name: "Hindi", nativeName: "हिन्दी" }
];

export const TRANSLATIONS: Record<string, TranslationSet> = {
  en: {
    appTitle: "Online Safety Guide",
    appSubtitle: "Simple, clear, and reassuring instructions to protect you and your family online.",
    byLine: "Publishing for community safety and digital peace of mind.",
    translateBtn: "Change Language",
    searchLangPlaceholder: "Search languages...",
    noLanguagesFound: "No languages match your search",
    tabChecklist: "Safety Checklist",
    tabChecklistDesc: "Daily routines to keep your personal files, bank accounts, and passwords secure.",
    tabTutorials: "Interactive Lessons",
    tabTutorialsDesc: "Safe interactive games that let you test your online safety skills without risk.",
    tabAssistant: "Safety Assistant",
    tabAssistantDesc: "Ask questions or describe messages you've received. Our safe AI helper gives clear advice.",
    tabDatabase: "Verify Links",
    tabDatabaseDesc: "Paste suspicious link URLs to instantly check if they are reported scams.",
    tabRecovery: "Scam Recovery",
    tabRecoveryDesc: "Calm, reassuring steps and official reporting resources for your local community.",
    safeguardsTitle: "Our 3 Golden Safeguards",
    safeguard1Title: "Never Buy Gift Cards to Pay",
    safeguard1Desc: "No real bank, government, or computer technician will ever ask you to pay with gift cards.",
    safeguard2Title: "Never Give Remote Access",
    safeguard2Desc: "Never allow a caller to connect to your computer. Hang up and call your local support.",
    safeguard3Title: "Verify Inbound Caller Claims",
    safeguard3Desc: "If a caller claims your card is blocked, hang up and dial the bank number printed on your card.",
    btnBack: "Back",
    btnNext: "Next Step",
    btnFinished: "Done!",
    btnUnderstood: "I Understand"
  },
  es: {
    appTitle: "Guía de Seguridad en Línea",
    appSubtitle: "Instrucciones sencillas, claras y tranquilizadoras para protegerse a usted y a su familia en internet.",
    byLine: "Publicaciones para la seguridad comunitaria y la tranquilidad digital.",
    translateBtn: "Cambiar Idioma",
    searchLangPlaceholder: "Buscar idiomas...",
    noLanguagesFound: "Ningún idioma coincide con su búsqueda",
    tabChecklist: "Lista de Seguridad",
    tabChecklistDesc: "Rutinas diarias para mantener seguros sus archivos, cuentas bancarias y contraseñas.",
    tabTutorials: "Lecciones Interactivas",
    tabTutorialsDesc: "Juegos interactivos seguros para poner a prueba sus habilidades de seguridad sin riesgo.",
    tabAssistant: "Asistente de Seguridad",
    tabAssistantDesc: "Haga preguntas o describa mensajes recibidos. Nuestro asistente de IA le dará consejos claros.",
    tabDatabase: "Verificar Enlaces",
    tabDatabaseDesc: "Pegue enlaces sospechosos para verificar al instante si han sido reportados como estafas.",
    tabRecovery: "Recuperación de Estafas",
    tabRecoveryDesc: "Pasos calmados y recursos de informes oficiales para su comunidad local.",
    safeguardsTitle: "Nuestras 3 Salvaguardas de Oro",
    safeguard1Title: "Nunca pague con tarjetas de regalo",
    safeguard1Desc: "Ningún banco real, gobierno o técnico de computadoras le pedirá que pague con tarjetas de regalo.",
    safeguard2Title: "Nunca otorgue acceso remoto",
    safeguard2Desc: "Nunca permita que una llamada se conecte a su computadora. Cuelgue y busque ayuda local.",
    safeguard3Title: "Verifique las llamadas recibidas",
    safeguard3Desc: "Si alguien llama diciendo que su cuenta está bloqueada, cuelgue y llame al número de su tarjeta.",
    btnBack: "Atrás",
    btnNext: "Siguiente Paso",
    btnFinished: "¡Listo!",
    btnUnderstood: "Entendido"
  },
  fr: {
    appTitle: "Guide de Sécurité en Ligne",
    appSubtitle: "Des instructions simples, claires et rassurantes pour vous protéger, vous et votre famille, sur internet.",
    byLine: "Édition pour la sécurité communautaire et la tranquillité d'esprit numérique.",
    translateBtn: "Changer de Langue",
    searchLangPlaceholder: "Rechercher une langue...",
    noLanguagesFound: "Aucune langue ne correspond à votre recherche",
    tabChecklist: "Liste de Sécurité",
    tabChecklistDesc: "Des routines quotidiennes pour sécuriser vos fichiers, vos comptes et vos mots de passe.",
    tabTutorials: "Leçons Interactives",
    tabTutorialsDesc: "Des jeux interactifs pour tester vos compétences en sécurité en ligne sans aucun risque.",
    tabAssistant: "Assistant de Sécurité",
    tabAssistantDesc: "Posez des questions ou décrivez des messages. Notre IA vous répondra clairement.",
    tabDatabase: "Vérifier les Liens",
    tabDatabaseDesc: "Collez des liens suspects pour vérifier s'ils figurent dans notre base de données de fraudes.",
    tabRecovery: "Aide au Recouvrement",
    tabRecoveryDesc: "Des étapes calmes et des ressources officielles de signalement pour votre région.",
    safeguardsTitle: "Nos 3 Règles d'Or de Sécurité",
    safeguard1Title: "Ne payez jamais en cartes-cadeaux",
    safeguard1Desc: "Aucune banque, aucun gouvernement ou technicien ne vous demandera de payer en cartes-cadeaux.",
    safeguard2Title: "Pas d'accès à distance",
    safeguard2Desc: "Ne laissez jamais un appelant se connecter à votre ordinateur. Raccrochez et appelez un technicien local.",
    safeguard3Title: "Vérifiez les appels entrants",
    safeguard3Desc: "Si l'on prétend que votre carte est bloquée, raccrochez et composez le numéro au dos de votre carte.",
    btnBack: "Retour",
    btnNext: "Étape Suivante",
    btnFinished: "Terminé !",
    btnUnderstood: "Compris"
  },
  de: {
    appTitle: "Online-Sicherheitsleitfaden",
    appSubtitle: "Einfache, klare und beruhigende Anweisungen zum Schutz von Ihnen und Ihrer Familie im Internet.",
    byLine: "Verlag für Gemeinschaftssicherheit und digitale Seelenruhe.",
    translateBtn: "Sprache Ändern",
    searchLangPlaceholder: "Sprachen suchen...",
    noLanguagesFound: "Keine Sprachen entsprechen Ihrer Suche",
    tabChecklist: "Sicherheits-Checkliste",
    tabChecklistDesc: "Tägliche Routinen, um Ihre Dateien, Bankkonten und Passwörter sicher aufzubewahren.",
    tabTutorials: "Interaktive Lektionen",
    tabTutorialsDesc: "Sichere interaktive Spiele, mit denen Sie Ihre Sicherheitskompetenzen risikofrei testen können.",
    tabAssistant: "Sicherheits-Assistent",
    tabAssistantDesc: "Stellen Sie Fragen oder beschreiben Sie Nachrichten. Unser KI-Helfer gibt Ihnen klare Ratschläge.",
    tabDatabase: "Links Überprüfen",
    tabDatabaseDesc: "Fügen Sie verdächtige Links ein, um sofort zu prüfen, ob sie als Betrug gemeldet wurden.",
    tabRecovery: "Betrugs-Hilfe",
    tabRecoveryDesc: "Ruhige Schritte und offizielle Meldestellen für Ihre lokale Gemeinschaft.",
    safeguardsTitle: "Unsere 3 Goldenen Schutzregeln",
    safeguard1Title: "Niemals mit Geschenkkarten bezahlen",
    safeguard1Desc: "Keine echte Bank, Behörde oder Computertechniker verlangt jemals eine Bezahlung mit Geschenkkarten.",
    safeguard2Title: "Niemals Fernzugriff gewähren",
    safeguard2Desc: "Lassen Sie niemals Fremde auf Ihren Computer zugreifen. Legen Sie auf und rufen Sie lokalen Support an.",
    safeguard3Title: "Anrufer-Identität überprüfen",
    safeguard3Desc: "Wenn ein Anrufer behauptet, Ihre Karte sei gesperrt, legen Sie auf und wählen Sie die Nummer auf der Karte.",
    btnBack: "Zurück",
    btnNext: "Nächster Schritt",
    btnFinished: "Fertig!",
    btnUnderstood: "Verstanden"
  },
  it: {
    appTitle: "Guida alla Sicurezza Online",
    appSubtitle: "Istruzioni semplici, chiare e rassicuranti per proteggere te e la tua famiglia su internet.",
    byLine: "Editoria per la sicurezza della comunità e la massima tranquillità digitale.",
    translateBtn: "Cambia Lingua",
    searchLangPlaceholder: "Cerca lingue...",
    noLanguagesFound: "Nessuna lingua corrisponde alla ricerca",
    tabChecklist: "Lista di Controllo",
    tabChecklistDesc: "Abitudini quotidiane per mantenere protetti file personali, conti bancari e password.",
    tabTutorials: "Lezioni Interattive",
    tabTutorialsDesc: "Giochi interattivi sicuri per mettere alla prova le tue abilità di sicurezza senza rischi.",
    tabAssistant: "Assistente Sicurezza",
    tabAssistantDesc: "Fai domande o descrivi messaggi. Il nostro assistente IA ti fornirà consigli immediati e trasparenti.",
    tabDatabase: "Verifica Collegamenti",
    tabDatabaseDesc: "Incolla link sospetti per controllare all'istante se sono segnalati nel nostro database.",
    tabRecovery: "Soccorso Truffe",
    tabRecoveryDesc: "Passi sereni e canali ufficiali di segnalazione per la tua comunità locale.",
    safeguardsTitle: "I Nostri 3 Standard d'Oro",
    safeguard1Title: "Mai pagare con carte regalo",
    safeguard1Desc: "Nessuna banca reale, governo o tecnico chiederà mai di essere pagato tramite carte regalo.",
    safeguard2Title: "Mai concedere accesso remoto",
    safeguard2Desc: "Non consentire mai il controllo remoto del tuo computer. Riaggancia e chiedi assistenza locale.",
    safeguard3Title: "Verifica le chiamate ricevute",
    safeguard3Desc: "Se sostengono che la tua carta sia bloccata, riaggancia e chiama il numero stampato sulla tessera.",
    btnBack: "Indietro",
    btnNext: "Passo Successivo",
    btnFinished: "Fatto!",
    btnUnderstood: "Capito"
  },
  zh: {
    appTitle: "网络安全指南",
    appSubtitle: "简单、清晰且令人安心的步骤，旨在保护您和您的家人在网络世界中的安全。",
    byLine: "致力于社区安全和数字生活的无忧无虑。",
    translateBtn: "切换语言",
    searchLangPlaceholder: "搜索语言...",
    noLanguagesFound: "未找到相匹配的的语言",
    tabChecklist: "安全清单",
    tabChecklistDesc: "日常简单习惯，确保您的个人文件、银行账户和密码100%安全。",
    tabTutorials: "互动课程",
    tabTutorialsDesc: "安全的互动小游戏，让您在零风险的情况下测试网络安全技能。",
    tabAssistant: "安全助理",
    tabAssistantDesc: "提出您的疑问或输入收到的可疑信息。我们的AI助理将为您提供极其清晰的防骗建议。",
    tabDatabase: "验证网址",
    tabDatabaseDesc: "粘贴可疑网址链接，立即查询其是否属于已被曝光的欺诈黑名单。",
    tabRecovery: "防骗补救",
    tabRecoveryDesc: "冷静应对步骤，以及专为您的地区整理的官方和信用局报案渠道。",
    safeguardsTitle: "我们的 3 条黄金法则",
    safeguard1Title: "绝不使用礼品卡进行支付",
    safeguard1Desc: "任何合法的银行、政府机构或电脑客服技术人员都绝对不会要求您购买充值卡/礼品卡来结账。",
    safeguard2Title: "绝不提供远程访问权限",
    safeguard2Desc: "严禁任何来电人员远程操控您的电脑或手机。请立即挂断，并联系本地正规门店。",
    safeguard3Title: "主动核实来电真伪",
    safeguard3Desc: "若有来电称您的卡片被冻结或扣款，请立刻挂断，并拨打您银行卡片背面所印的官方客服电话。",
    btnBack: "返回",
    btnNext: "下一步",
    btnFinished: "完成！",
    btnUnderstood: "我已明白"
  }
};

export function getTranslation(code: string): TranslationSet {
  return TRANSLATIONS[code] || TRANSLATIONS.en;
}
