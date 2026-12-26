import { Question } from "../types";

/**
 * Domain: Instance Configuration (11% of the exam)
 * Source: SNAF Module 2 (Explore the Power of the ServiceNow Platform),
 * Module 3 §3.3 (UI properties) and Module 7 §7.2 (application scopes).
 */
export const instanceConfigurationQuestions: Question[] = [
  {
    id: 1101,
    domain: "Instance Configuration",
    type: "single",
    question: "What is a baseline implementation in ServiceNow?",
    question_pt: "O que é uma implementação baseline no ServiceNow?",
    options: [
      "An instance with all available plugins and demo data already activated",
      "The set of installed applications before any configuration or customization",
      "The production instance as it stands right after the go-live of a project",
      "A backup of the instance taken automatically before each family upgrade",
    ],
    options_pt: [
      "Uma instância com todos os plugins disponíveis e dados de demonstração já ativados",
      "O conjunto de aplicações instaladas antes de qualquer configuração ou customização",
      "A instância de produção como está logo após o go-live de um projeto",
      "Um backup da instância feito automaticamente antes de cada upgrade de família",
    ],
    correct: 1,
    explanation:
      "A baseline implementation is the set of installed applications on a ServiceNow instance BEFORE any configuration or customization has been done. An instance is a copy of a ServiceNow environment specific to a customer.",
    explanation_pt:
      "Uma baseline implementation é o conjunto de aplicações instaladas em uma instância ServiceNow ANTES de qualquer configuração ou customização. Uma instância é uma cópia de um ambiente ServiceNow específica de um cliente.",
    source: "SNAF Module 2 · 2.1 Baseline implementation",
  },
  {
    id: 1102,
    domain: "Instance Configuration",
    type: "single",
    question:
      "How many instances is every customer organization provisioned with by default?",
    question_pt: "Quantas instâncias cada organização cliente recebe por padrão?",
    options: [
      "One production instance only; others are purchased separately",
      "At least two: one production and one non-production",
      "Three: development, test and production",
      "One instance for each department that uses the platform",
    ],
    options_pt: [
      "Apenas uma instância de produção; as outras são compradas à parte",
      "Pelo menos duas: uma de produção e uma de não produção",
      "Três: desenvolvimento, teste e produção",
      "Uma instância para cada departamento que usa a plataforma",
    ],
    correct: 1,
    explanation:
      "By default every customer organization is provisioned with at least two instances: one production and one non-production (sub-production). Additional non-production instances can be requested for UAT, development, review or QA.",
    explanation_pt:
      "Por padrão, toda organização cliente recebe pelo menos duas instâncias: uma de produção e uma de não-produção (sub-produção). Instâncias não-produtivas adicionais podem ser solicitadas para UAT, desenvolvimento, revisão ou QA.",
    source: "SNAF Module 2 · 2.1 Baseline implementation (notes)",
  },
  {
    id: 1103,
    domain: "Instance Configuration",
    type: "single",
    question:
      "Which architecture does ServiceNow employ as its standard offering?",
    question_pt: "Qual arquitetura o ServiceNow adota como oferta padrão?",
    options: [
      "Single-instance, multi-tenant — customers share one database",
      "Multi-instance, single-tenant — each instance has its own database",
      "Multi-instance, multi-tenant — customers share the application servers",
      "On-premise only — each customer hosts the platform in its own data center",
    ],
    options_pt: [
      "Instância única, multi-tenant — os clientes compartilham um banco de dados",
      "Multi-instância, single-tenant — cada instância tem seu próprio banco de dados",
      "Multi-instância, multi-tenant — os clientes compartilham os servidores de aplicação",
      "Somente on-premise — cada cliente hospeda a plataforma em seu próprio data center",
    ],
    correct: 1,
    explanation:
      "ServiceNow employs a multi-instance, single-tenant architecture. Each instance operates with an isolated database containing its own data, applications and customizations, providing enhanced security and flexibility. Each instance has a unique URL, typically https://<instance_name>.service-now.com.",
    explanation_pt:
      "O ServiceNow utiliza uma arquitetura multi-instance, single-tenant. Cada instância opera com um banco de dados isolado contendo seus próprios dados, aplicações e customizações, o que aumenta segurança e flexibilidade. Cada instância tem uma URL única, normalmente https://<nome_instancia>.service-now.com.",
    source: "SNAF Module 2 · 2.1 Baseline implementation (notes)",
  },
  {
    id: 1104,
    domain: "Instance Configuration",
    type: "single",
    question: "What is the primary purpose of a Personal Developer Instance (PDI)?",
    question_pt: "Qual é a principal finalidade de uma Personal Developer Instance (PDI)?",
    options: [
      "Hosting the customer's production environment for a single developer",
      "Giving developers an independent instance to configure, build and learn",
      "Providing a read-only clone of production that is used for reporting",
      "Running User Acceptance Testing before each release goes to production",
    ],
    options_pt: [
      "Hospedar o ambiente de produção do cliente para um único desenvolvedor",
      "Dar aos desenvolvedores uma instância independente para configurar, criar e aprender",
      "Fornecer um clone somente leitura da produção, usado para relatórios",
      "Executar os testes de aceitação do usuário antes de cada release ir para produção",
    ],
    correct: 1,
    explanation:
      "A Personal Developer Instance (PDI) is an independent instance where developers and others may install, configure, develop and learn. It is obtained free from developer.servicenow.com.",
    explanation_pt:
      "Uma Personal Developer Instance (PDI) é uma instância independente onde desenvolvedores e outros usuários podem instalar, configurar, desenvolver e aprender. É obtida gratuitamente em developer.servicenow.com.",
    source: "SNAF Module 2 · 2.1 Baseline implementation",
  },
  {
    id: 1105,
    domain: "Instance Configuration",
    type: "single",
    question:
      "Which of the following is an example of CONFIGURATION rather than customization?",
    question_pt: "Qual das opções a seguir é um exemplo de CONFIGURAÇÃO, e não de customização?",
    options: [
      "Enhancing a portal widget to display lists with complex access controls",
      "Adding a table for special billing requirements",
      "Extending a table for a new hardware class",
      "Writing a script include to calculate a custom SLA",
    ],
    options_pt: [
      "Aprimorar um widget de portal para exibir listas com controles de acesso complexos",
      "Adicionar uma tabela para requisitos especiais de faturamento",
      "Estender uma tabela para uma nova classe de hardware",
      "Escrever um script include para calcular um SLA personalizado",
    ],
    correct: 2,
    explanation:
      "Configuration is what administrators primarily do and consists mostly of things that can be done without code: updating a list of categories on a form, adding baseline fields to a form, configuring list views, creating a service catalog and catalog items, and extending a table for a new hardware class. Customization adds functionality that does not exist in the platform (enhancing a widget, adding a table for special billing).",
    explanation_pt:
      "Configuração é o que os administradores mais fazem e consiste principalmente em coisas feitas sem código: atualizar a lista de categorias de um formulário, adicionar campos baseline a um formulário, configurar list views, criar um service catalog e catalog items, e estender uma tabela para uma nova classe de hardware. Customização adiciona funcionalidades que não existem na plataforma (melhorar um widget, criar tabela para faturamento especial).",
    source: "SNAF Module 2 · 2.1 Configuration and customization",
  },
  {
    id: 1106,
    domain: "Instance Configuration",
    type: "multiple",
    question:
      "Some changes require SPECIAL HANDLERS in update sets because they represent information stored across multiple tables. Which of the following are tracked with special handlers? (Choose 4)",
    question_pt: "Algumas alterações exigem HANDLERS ESPECIAIS em update sets porque representam informações armazenadas em várias tabelas. Quais das seguintes são rastreadas com handlers especiais? (Escolha 4)",
    options: [
      "Form sections",
      "Choice lists",
      "Incident records",
      "Field labels",
      "System dictionary entries",
    ],
    options_pt: [
      "Seções de formulário",
      "Listas de escolha",
      "Registros de incident",
      "Rótulos de campos",
      "Entradas do dicionário do sistema",
    ],
    correct: [0, 1, 3, 4],
    explanation:
      "Changes tracked with special handlers include Workflows, Form sections, Lists and related lists, Choice lists, System dictionary entries and Field labels. Task/process DATA (such as incident records) is never captured in an update set. Warning: special handlers delete and reinsert records on commit, which can cause data loss — always test in non-production first.",
    explanation_pt:
      "Mudanças rastreadas com special handlers incluem Workflows, Form sections, Lists e related lists, Choice lists, entradas do System dictionary e Field labels. DADOS de tarefa/processo (como registros de incident) nunca são capturados em update set. Atenção: special handlers apagam e reinserem registros no commit, o que pode causar perda de dados — sempre teste em não-produção primeiro.",
    source: "SNAF Module 2 · 2.1 Configuration and customization (notes)",
  },
  {
    id: 1107,
    domain: "Instance Configuration",
    type: "single",
    question:
      "You want to update the logo, colors, fonts and corner shapes of your ServiceNow instance in an upgrade-safe way. Which tool should you use?",
    question_pt: "Você quer atualizar o logotipo, as cores, as fontes e o formato dos cantos da sua instância do ServiceNow de forma segura para upgrades. Qual ferramenta deve usar?",
    options: [
      "CSS customization in UI Scripts",
      "Theme Builder",
      "System Properties > UI Properties",
      "Form Builder",
    ],
    correct: 1,
    explanation:
      "Theme Builder lets administrators create and apply visual themes reflecting the organization's brand, without design or coding skills, in an upgrade-safe way. Navigate to All > Now Experience Framework > Theme Management > Theme Builder. It also offers AI-powered color palette generation, dark mode and icon customization.",
    explanation_pt:
      "O Theme Builder permite que administradores criem e apliquem temas visuais refletindo a marca da organização, sem habilidades de design ou código, de forma upgrade-safe. Navegue até All > Now Experience Framework > Theme Management > Theme Builder. Também oferece geração de paletas com IA, dark mode e customização de ícones.",
    source: "SNAF Module 2 · 2.1 Theme Builder",
  },
  {
    id: 1108,
    domain: "Instance Configuration",
    type: "single",
    question:
      "Where do you personalize the banner image and instance logo for your company?",
    question_pt: "Onde você personaliza a imagem do banner e o logotipo da instância da sua empresa?",
    options: [
      "All > System Properties > My Company",
      "All > System Definition > Dictionary",
      "User menu > Preferences > Display",
      "All > System Security > High Security Settings",
    ],
    correct: 0,
    explanation:
      "To personalize the banner image and instance logo, go to All > System Properties > My Company. Browser tabs can also be modified with visual cues to make it easier to distinguish between instances.",
    explanation_pt:
      "Para personalizar a imagem do banner e o logo da instância, acesse All > System Properties > My Company. As abas do navegador também podem ser modificadas com indicações visuais para facilitar a distinção entre instâncias.",
    source: "SNAF Module 2 · 2.1 Branding your instance",
  },
  {
    id: 1109,
    domain: "Instance Configuration",
    type: "single",
    question:
      "Where do you go to configure basic user settings such as Display, Accessibility, Notifications, Debugging, Language & Region and User Experience?",
    question_pt: "Onde você configura opções básicas do usuário, como Display, Accessibility, Notifications, Debugging, Language & Region e User Experience?",
    options: [
      "All > System Properties > Basic Configuration",
      "The User menu > Preferences",
      "All > System Definition > Client Scripts",
      "Theme Builder > Manager",
    ],
    correct: 1,
    explanation:
      "To configure basic instance settings such as Display, Accessibility, Notifications, Debugging, Language & Region and User Experience, navigate to the User menu and select Preferences. Accessibility toggles are enabled under Preferences > Accessibility.",
    explanation_pt:
      "Para configurar ajustes básicos como Display, Accessibility, Notifications, Debugging, Language & Region e User Experience, navegue até o User menu e selecione Preferences. Os toggles de acessibilidade ficam em Preferences > Accessibility.",
    source: "SNAF Module 2 · 2.1 Branding your instance / Module 0 accessibility",
  },
  {
    id: 1110,
    domain: "Instance Configuration",
    type: "single",
    question:
      "Not all system properties appear under the System Properties categories in the All menu. How do you view the COMPLETE list of properties?",
    question_pt: "Nem todas as propriedades de sistema aparecem nas categorias de System Properties no menu All. Como ver a lista COMPLETA de propriedades?",
    options: [
      "Enter sys_properties.list in the Filter navigator",
      "Navigate to All > System Definition > Tables and open the Properties tab",
      "Open the Application Manager and select All Properties",
      "Run the Property Scanner in Security Center",
    ],
    options_pt: [
      "Digitar sys_properties.list no Filter navigator",
      "Navegar até All > System Definition > Tables e abrir a aba Properties",
      "Abrir o Application Manager e selecionar All Properties",
      "Executar o Property Scanner no Security Center",
    ],
    correct: 0,
    explanation:
      "Not all properties are exposed through the System Property categories in the All menu. To view the complete list, type sys_properties.list into the Filter navigator.",
    explanation_pt:
      "Nem todas as propriedades aparecem nas categorias de System Properties do menu All. Para ver a lista completa, digite sys_properties.list no Filter navigator.",
    source: "SNAF Module 2 · 2.1 Branding your instance (notes)",
  },
  {
    id: 1111,
    domain: "Instance Configuration",
    type: "single",
    question:
      "Which statement correctly distinguishes an Application from a Plugin?",
    question_pt: "Qual afirmação diferencia corretamente uma Application de um Plugin?",
    options: [
      "Applications are developed exclusively by ServiceNow; plugins may also be developed by its partners",
      "Applications may come from ServiceNow or partners; plugins are developed only by ServiceNow",
      "Plugins are always shipped in a custom application scope; applications are always in the Global scope",
      "Plugins are always larger bundles than applications",
    ],
    options_pt: [
      "Applications são desenvolvidas exclusivamente pelo ServiceNow; plugins também podem ser desenvolvidos por parceiros",
      "Applications podem vir do ServiceNow ou de parceiros; plugins são desenvolvidos somente pelo ServiceNow",
      "Plugins sempre são entregues em um application scope próprio; applications sempre estão no escopo Global",
      "Plugins são sempre pacotes maiores do que applications",
    ],
    correct: 1,
    explanation:
      "Applications: available via store.servicenow.com or Open store in the Application Manager; developed by ServiceNow Partners or ServiceNow; usually shipped in a custom application scope; usually larger bundles. Plugins: only available through the All menu (All > Admin Center > Application Manager or v_plugin.list); exclusively developed by ServiceNow; can be in a custom scope or in Global; range from tiny to very large.",
    explanation_pt:
      "Applications: disponíveis via store.servicenow.com ou Open store no Application Manager; desenvolvidas por Parceiros ou pelo ServiceNow; normalmente entregues em um escopo customizado; geralmente pacotes maiores. Plugins: disponíveis apenas pelo menu All (All > Admin Center > Application Manager ou v_plugin.list); desenvolvidos exclusivamente pelo ServiceNow; podem estar em escopo customizado ou Global; variam de minúsculos a muito grandes.",
    source: "SNAF Module 2 · 2.1 Applications and plugins",
  },
  {
    id: 1112,
    domain: "Instance Configuration",
    type: "single",
    question:
      "An administrator activated a plugin in a development instance and now wants to remove it. What is true?",
    question_pt: "Um administrador ativou um plugin em uma instância de desenvolvimento e agora quer removê-lo. O que é verdade?",
    options: [
      "It can be deactivated at any time from the Application Manager by an admin",
      "It cannot be deactivated; access can only be restricted by roles and ACLs",
      "It is deactivated automatically the next time the instance is cloned",
      "It can only be deactivated by ServiceNow Support, within the first 24 hours",
    ],
    options_pt: [
      "Pode ser desativado a qualquer momento por um admin no Application Manager",
      "Não pode ser desativado; só é possível restringir o acesso por roles e ACLs",
      "É desativado automaticamente na próxima vez que a instância for clonada",
      "Só pode ser desativado pelo Suporte do ServiceNow, nas primeiras 24 horas",
    ],
    correct: 1,
    explanation:
      "Once a plugin is activated it cannot be disabled or deactivated. Administrators can instead hide or restrict functionality by limiting access through roles and ACLs, use rollback contexts if the plugin supports them, and must test thoroughly in a non-production instance — there is no undo.",
    explanation_pt:
      "Depois que um plugin é ativado, ele não pode ser desabilitado ou desativado. O administrador pode apenas ocultar ou restringir a funcionalidade limitando acesso via roles e ACLs, usar rollback contexts se o plugin suportar, e deve testar bem em uma instância não-produtiva — não há undo.",
    source: "SNAF Module 2 · 2.1 Applications and plugins (notes)",
  },
  {
    id: 1113,
    domain: "Instance Configuration",
    type: "single",
    question:
      "What is the rule for activating plugins in a PRODUCTION instance?",
    question_pt: "Qual é a regra para ativar plugins em uma instância de PRODUÇÃO?",
    options: [
      "Any administrator may activate published plugins directly in production",
      "Test in non-production, then request activation through Now Support",
      "Activate them directly in production, but only during a maintenance window",
      "Elevate to security_admin, then activate them directly in production",
    ],
    options_pt: [
      "Qualquer administrador pode ativar plugins publicados diretamente em produção",
      "Testar em não produção e depois solicitar a ativação pelo Now Support",
      "Ativá-los diretamente em produção, mas somente durante uma janela de manutenção",
      "Elevar para security_admin e então ativá-los diretamente em produção",
    ],
    correct: 1,
    explanation:
      "Plugins cannot be activated directly in a production instance. The correct process is to test in a non-production instance first and then request production activation via Now Support. Some restricted plugins also require a Request plugin action, and some require a paid subscription.",
    explanation_pt:
      "Plugins não podem ser ativados diretamente em uma instância de produção. O processo correto é testar primeiro em uma instância não-produtiva e depois solicitar a ativação em produção via Now Support. Alguns plugins restritos também exigem a ação Request plugin, e alguns exigem assinatura paga.",
    source: "SNAF Module 2 · 2.1 Applications and plugins (notes)",
  },
  {
    id: 1114,
    domain: "Instance Configuration",
    type: "single",
    question:
      "What is demo data in the context of plugin activation?",
    question_pt: "O que são dados de demonstração (demo data) no contexto da ativação de plugins?",
    options: [
      "A read-only snapshot of production data used to test the plugin",
      "Sample records that showcase the plugin's features and use cases",
      "The audit history generated while the plugin is being activated",
      "A license file that must be uploaded to activate the plugin",
    ],
    options_pt: [
      "Uma cópia somente leitura dos dados de produção usada para testar o plugin",
      "Registros de exemplo que mostram os recursos e casos de uso do plugin",
      "O histórico de auditoria gerado enquanto o plugin é ativado",
      "Um arquivo de licença que precisa ser enviado para ativar o plugin",
    ],
    correct: 1,
    explanation:
      "Some plugins include demo data — sample records designed to showcase the plugin's features and demonstrate common use cases. It is recommended to load demo data when first installing a plugin on a development or test instance. Demo data can also be loaded later by repeating activation and selecting the demo data checkbox.",
    explanation_pt:
      "Alguns plugins incluem demo data — registros de exemplo criados para demonstrar os recursos do plugin e casos de uso comuns. Recomenda-se carregar demo data ao instalar um plugin pela primeira vez em uma instância de desenvolvimento ou teste. Demo data também pode ser carregado depois, repetindo a ativação e marcando o checkbox de demo data.",
    source: "SNAF Module 2 · 2.1 Applications and plugins (notes)",
  },
  {
    id: 1115,
    domain: "Instance Configuration",
    type: "single",
    question:
      "You try to edit a Business Rule and the platform prompts you to change the application scope. Why?",
    question_pt: "Você tenta editar uma Business Rule e a plataforma pede que você mude o application scope. Por quê?",
    options: [
      "The record is locked because another administrator is editing it",
      "An application's files can only be modified from within its scope",
      "Business Rules can only be created and edited in the Global scope",
      "Your admin role has expired and must be elevated once again",
    ],
    options_pt: [
      "O registro está bloqueado porque outro administrador o está editando",
      "Os arquivos de uma aplicação só podem ser modificados dentro do escopo dela",
      "Business Rules só podem ser criadas e editadas no escopo Global",
      "Sua role admin expirou e precisa ser elevada novamente",
    ],
    correct: 1,
    explanation:
      "Application scoping protects applications by defining and restricting access to their files and data. You must switch to the appropriate scope with the Application Scope Picker before editing artifacts belonging to that application. Scope is configured on the custom application record and on each application Table record.",
    explanation_pt:
      "O application scoping protege aplicações definindo e restringindo o acesso a seus arquivos e dados. É necessário mudar para o escopo apropriado com o Application Scope Picker antes de editar artefatos daquela aplicação. O escopo é configurado no registro da aplicação customizada e em cada registro de Table da aplicação.",
    source: "SNAF Module 2 · 2.1 Application Scope",
  },
  {
    id: 1116,
    domain: "Instance Configuration",
    type: "multiple",
    question:
      "What does application scope ENSURE? (Choose 3)",
    question_pt: "O que o application scope GARANTE? (Escolha 3)",
    options: [
      "A scoped application does not interrupt core business services",
      "Other applications cannot interfere with its functioning unless explicitly permitted",
      "Naming conflicts are prevented through a unique namespace identifier",
      "Scoped applications are automatically included in every update set",
    ],
    options_pt: [
      "Uma aplicação com escopo não interrompe os serviços centrais do negócio",
      "Outras aplicações não podem interferir no seu funcionamento, a menos que isso seja explicitamente permitido",
      "Conflitos de nome são evitados por meio de um identificador de namespace único",
      "Aplicações com escopo são incluídas automaticamente em todos os update sets",
    ],
    correct: [0, 1, 2],
    explanation:
      "Application scope ensures a scoped application does not interrupt core business services, that other applications cannot interfere with it unless explicitly permitted, and that naming conflicts are prevented through a unique namespace identifier assigned to each custom application.",
    explanation_pt:
      "O application scope garante que uma aplicação escopada não interrompa serviços críticos do negócio, que outras aplicações não interfiram nela sem permissão explícita e que conflitos de nomes sejam evitados por meio de um namespace único atribuído a cada aplicação customizada.",
    source: "SNAF Module 2 · 2.1 Application Scope (notes)",
  },
  {
    id: 1117,
    domain: "Instance Configuration",
    type: "single",
    question:
      "By default, what scope do custom applications have, and what is the recommendation for new table creation?",
    question_pt: "Por padrão, qual escopo as aplicações personalizadas têm e qual é a recomendação para criar novas tabelas?",
    options: [
      "Global scope by default; new tables should also be created in the Global scope",
      "Private scope by default; new tables should be created in scoped apps",
      "Private scope by default; new tables must be created in Global to be reportable",
      "No scope by default; the scope is assigned when an update set is committed",
    ],
    options_pt: [
      "Escopo Global por padrão; novas tabelas também devem ser criadas no escopo Global",
      "Escopo privado por padrão; novas tabelas devem ser criadas em aplicações com escopo",
      "Escopo privado por padrão; novas tabelas devem ser criadas no Global para gerar relatórios",
      "Sem escopo por padrão; o escopo é atribuído quando um update set recebe commit",
    ],
    correct: 1,
    explanation:
      "By default all custom applications have a PRIVATE scope. Global apps can alter data you may not intend to alter, so ServiceNow recommends using scoped apps for new table creation and transitioning old global apps to scoped apps over time. Global scope identifies applications developed prior to application scoping.",
    explanation_pt:
      "Por padrão, todas as aplicações customizadas têm escopo PRIVADO. Aplicações Global podem alterar dados que você não pretende alterar, então o ServiceNow recomenda usar apps escopadas para criação de novas tabelas e migrar apps globais antigas para escopadas ao longo do tempo. O escopo Global identifica aplicações criadas antes do application scoping.",
    source: "SNAF Module 2 · 2.1 Application Scope / Module 7 · 7.2",
  },
  {
    id: 1118,
    domain: "Instance Configuration",
    type: "single",
    question:
      "A custom table created inside a scoped application receives which name prefix?",
    question_pt: "Uma tabela personalizada criada dentro de uma aplicação com escopo recebe qual prefixo no nome?",
    options: [
      "u_",
      "x_",
      "sys_",
      "cmdb_",
    ],
    correct: 1,
    explanation:
      "Custom tables created in a SCOPED application are prefixed with x_ (namespace identifier). Custom tables created in the GLOBAL application are prefixed with u_. Core tables shipped by ServiceNow have no such prefix (for example task, cmdb_ci).",
    explanation_pt:
      "Tabelas customizadas criadas em uma aplicação ESCOPADA recebem o prefixo x_ (identificador de namespace). Tabelas customizadas criadas na aplicação GLOBAL recebem o prefixo u_. Tabelas core entregues pelo ServiceNow não têm esse prefixo (por exemplo task, cmdb_ci).",
    source: "SNAF Module 4 · 4.1 Table types: Core vs. custom",
  },
  {
    id: 1119,
    domain: "Instance Configuration",
    type: "single",
    question:
      "Which system property controls whether the Insert and Insert and Stay UI actions are shown on task-derived forms?",
    question_pt: "Qual propriedade de sistema controla se as UI actions Insert e Insert and Stay são exibidas em formulários derivados de task?",
    options: [
      "glide.ui.focus_first_element",
      "glide.ui.show_template_bar",
      "glide.ui.task.insert",
      "glide.ui.form_multiple_splits",
    ],
    correct: 2,
    explanation:
      "UI properties controlling form behavior include: glide.ui.focus_first_element (form focus), glide.ui.show_template_bar (template bar), glide.ui.form_multiple_splits (multiple form splits) and glide.ui.task.insert (Insert and Insert and Stay, which are hidden by default on task-derived records such as incidents).",
    explanation_pt:
      "As UI properties que controlam o comportamento do formulário incluem: glide.ui.focus_first_element (foco do formulário), glide.ui.show_template_bar (barra de templates), glide.ui.form_multiple_splits (múltiplas divisões de formulário) e glide.ui.task.insert (Insert e Insert and Stay, ocultos por padrão em registros derivados de task, como incidents).",
    source: "SNAF Module 3 · 3.3 UI properties: Form behavior",
  },
  {
    id: 1120,
    domain: "Instance Configuration",
    type: "single",
    question:
      "Which system property is set to admin so that users with the itil role can no longer personalize forms?",
    question_pt: "Qual propriedade de sistema é definida como admin para que usuários com a role itil não possam mais personalizar formulários?",
    options: [
      "glide.ui.personalize_form.role",
      "glide.ui.form.personalize",
      "glide.ui.itil.personalize",
      "glide.ui.form_role_restrict",
    ],
    correct: 0,
    explanation:
      "To disable form personalization for the itil role, navigate to sys_properties.list, find glide.ui.personalize_form.role and set the value to admin — the property specifies which role can access form personalization.",
    explanation_pt:
      "Para desabilitar a personalização de formulário para a role itil, navegue até sys_properties.list, localize glide.ui.personalize_form.role e defina o valor como admin — a propriedade especifica qual role pode acessar a personalização de formulários.",
    source: "SNAF Module 3 · 3.2 Personalize form view (notes)",
  },
  {
    id: 1121,
    domain: "Instance Configuration",
    type: "single",
    question:
      "A student instance has been inactive for over four hours. What happens and what must the user do?",
    question_pt: "Uma instância de aluno está inativa há mais de quatro horas. O que acontece e o que o usuário deve fazer?",
    options: [
      "It is deleted; the user must request a new instance and import a backup",
      "It hibernates; the user selects Wake and waits a few minutes",
      "It becomes read-only; the user must wait until an administrator logs in",
      "Nothing happens; instances stay active and never hibernate",
    ],
    options_pt: [
      "É excluída; o usuário deve solicitar uma nova instância e importar um backup",
      "Entra em hibernação; o usuário seleciona Wake e aguarda alguns minutos",
      "Fica somente leitura; o usuário deve esperar um administrador fazer login",
      "Nada acontece; as instâncias ficam ativas e nunca hibernam",
    ],
    correct: 1,
    explanation:
      "No activity for 4 hours puts a student instance into hibernation mode. Selecting the Wake button starts the waking process; the 'Waking' page reflects progress and refreshes automatically. Waking takes approximately 10–15 minutes.",
    explanation_pt:
      "Quatro horas sem atividade colocam uma instância de estudante em modo de hibernação. Selecionar o botão Wake inicia o processo de despertar; a página 'Waking' mostra o progresso e atualiza automaticamente. O processo leva aproximadamente 10–15 minutos.",
    source: "SNAF Module 0 · Hibernating instances",
  },
  {
    id: 1122,
    domain: "Instance Configuration",
    type: "single",
    question:
      "Which three security modules do System Administrators typically use to manage instance security settings?",
    question_pt: "Quais três módulos de segurança os System Administrators normalmente usam para gerenciar as configurações de segurança da instância?",
    options: [
      "System Properties > Security; System Security > Access Control (ACL); High Security Settings",
      "System Definition > Dictionary; System Policy > Rules; User Administration > Roles",
      "Admin Center > Application Manager; Security Center > Metrics; System Logs > Transactions",
      "System Update Sets > Local; System Import Sets > Load Data; System Diagnostics > Stats",
    ],
    correct: 0,
    explanation:
      "The three primary security modules are: All > System Properties > Security (global security settings), All > System Security > Access Control (ACL) (table and field permissions) and All > System Security > High Security Settings (advanced security configuration).",
    explanation_pt:
      "Os três módulos principais de segurança são: All > System Properties > Security (configurações globais de segurança), All > System Security > Access Control (ACL) (permissões de tabela e campo) e All > System Security > High Security Settings (configurações avançadas de segurança).",
    source: "SNAF Module 4 · 4.2 User permissions summary (notes)",
  },
];
