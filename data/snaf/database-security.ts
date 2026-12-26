import { Question } from "../types";

/**
 * Domain: Database Management and Platform Security (27% of the exam)
 * Source: SNAF Module 4 §4.1 (Table administration), §4.2 (Application and access
 * control), §4.4 (CMDB) and Module 8 (Securing a ServiceNow Instance).
 */
export const databaseSecurityQuestions: Question[] = [
  // ------------------------------------------------------- Tables & dictionary
  {
    id: 1401,
    domain: "Database Management and Platform Security",
    type: "single",
    question:
      "Which module contains the definitions for EVERY field in ALL tables of the instance?",
    question_pt: "Qual módulo contém as definições de TODOS os campos de TODAS as tabelas da instância?",
    options: [
      "System Definition > Tables",
      "System Definition > Dictionary",
      "System Definition > Number Maintenance",
      "System Security > Access Control",
    ],
    correct: 1,
    explanation:
      "The System Dictionary (All > System Definition > Dictionary) is the comprehensive repository that defines every table and field in the ServiceNow database. Tables & Columns lists all existing tables with their columns, attributes and indexes.",
    explanation_pt:
      "O System Dictionary (All > System Definition > Dictionary) é o repositório abrangente que define todas as tabelas e campos do banco de dados do ServiceNow. Tables & Columns lista todas as tabelas existentes com suas colunas, atributos e índices.",
    source: "SNAF Module 4 · 4.1 Table administration",
  },
  {
    id: 1402,
    domain: "Database Management and Platform Security",
    type: "single",
    question:
      "The user-friendly term 'Location' on the sys_user form corresponds to which field NAME in the database?",
    question_pt: "O termo amigável 'Location' no formulário sys_user corresponde a qual NOME de campo no banco de dados?",
    options: ["location", "city", "u_location", "sys_location"],
    correct: 1,
    explanation:
      "Each field has a label (user-friendly), a name (system-friendly, unique) and a value. They do not always match: the field name 'city' in the sys_user table corresponds to the label 'Location'. Another classic example is the incident 'Channel' label whose system name is contact_type. Scripts use the NAME, not the label.",
    explanation_pt:
      "Cada campo tem um label (amigável ao usuário), um name (amigável ao sistema, único) e um value. Nem sempre coincidem: o field name 'city' na tabela sys_user corresponde ao label 'Location'. Outro exemplo clássico é o label 'Channel' do incident, cujo nome de sistema é contact_type. Scripts usam o NAME, não o label.",
    source: "SNAF Module 4 · 4.1 Field label / Field name / Field attributes",
  },
  {
    id: 1403,
    domain: "Database Management and Platform Security",
    type: "single",
    question:
      "What does a reference field actually STORE, and what is its limitation?",
    question_pt: "O que um campo reference realmente ARMAZENA e qual é sua limitação?",
    options: [
      "The display value of the referenced record; it can point to any table",
      "The sys_id of the referenced record; it can point to only one table",
      "A copy of the referenced record; it has to be refreshed manually",
      "A URL to the referenced record; it works only inside the same scope",
    ],
    options_pt: [
      "O display value do registro referenciado; pode apontar para qualquer tabela",
      "O sys_id do registro referenciado; pode apontar para apenas uma tabela",
      "Uma cópia do registro referenciado; precisa ser atualizada manualmente",
      "Uma URL do registro referenciado; só funciona dentro do mesmo escopo",
    ],
    correct: 1,
    explanation:
      "A reference field stores the sys_id of a record from another table, establishing a relationship between them (for example Caller on Incident references sys_user). A reference field can only refer to records from ONE specific table — to create a field that can refer to records on any table, use the Document ID element type.",
    explanation_pt:
      "Um reference field armazena o sys_id de um registro de outra tabela, estabelecendo uma relação entre elas (por exemplo, Caller no Incident referencia sys_user). Um reference field só pode apontar para registros de UMA tabela específica — para um campo que aponte para registros de qualquer tabela, use o tipo Document ID.",
    source: "SNAF Module 4 · 4.1 Reference fields",
  },
  {
    id: 1404,
    domain: "Database Management and Platform Security",
    type: "multiple",
    question:
      "Which field types are used to manage ONE-TO-MANY relationships? (Choose 3)",
    question_pt: "Quais tipos de campo são usados para gerenciar relacionamentos UM-PARA-MUITOS? (Escolha 3)",
    options: [
      "Reference fields",
      "Glide List",
      "Document ID fields",
      "Many-to-many collection tables",
    ],
    options_pt: [
      "Campos Reference",
      "Glide List",
      "Campos Document ID",
      "Tabelas de coleção muitos-para-muitos",
    ],
    correct: [0, 1, 2],
    explanation:
      "One-to-many relationships are managed through three relationship field types: Reference fields (select one record on a defined table, e.g. Caller on Incident), Glide List (select MULTIPLE records on a defined table, e.g. Watch list on Incident) and Document ID fields (select a record from ANY table in the instance).",
    explanation_pt:
      "Relações um-para-muitos são gerenciadas por três tipos de campo: Reference fields (selecionar um registro em uma tabela definida, ex. Caller em Incident), Glide List (selecionar VÁRIOS registros em uma tabela definida, ex. Watch list em Incident) e Document ID fields (selecionar um registro de QUALQUER tabela da instância).",
    source: "SNAF Module 4 · 4.1 Table relationships (notes)",
  },
  {
    id: 1405,
    domain: "Database Management and Platform Security",
    type: "single",
    question:
      "Groups can have many roles and roles can be assigned to many groups. What kind of table relationship is this, and how do you recognize such a table?",
    question_pt: "Grupos podem ter muitas roles e roles podem ser atribuídas a muitos grupos. Que tipo de relacionamento é esse e como reconhecer uma tabela assim?",
    options: [
      "One-to-many; the table holds a single reference field to populate",
      "Many-to-many; the table holds two reference fields to populate",
      "Extension; the table inherits all of the fields of both parents",
      "Database view; the table joins the two tables for reporting",
    ],
    options_pt: [
      "Um-para-muitos; a tabela tem um único campo reference para preencher",
      "Muitos-para-muitos; a tabela tem dois campos reference para preencher",
      "Extensão; a tabela herda todos os campos de ambos os pais",
      "Database view; a tabela une as duas tabelas para relatórios",
    ],
    correct: 1,
    explanation:
      "Group Roles is a many-to-many (M2M) relationship: two or more tables related bi-directionally so related records are visible from both sides. The trick to recognizing an M2M table is that creating a new record shows just two reference fields (try sys_user_has_role). Useful system elements: sys_collections.list and sys_m2m.list.",
    explanation_pt:
      "Group Roles é uma relação muitos-para-muitos (M2M): duas ou mais tabelas relacionadas de forma bidirecional, com os registros visíveis dos dois lados. O truque para reconhecer uma tabela M2M é que criar um novo registro mostra apenas dois campos de referência (veja sys_user_has_role). Elementos úteis: sys_collections.list e sys_m2m.list.",
    source: "SNAF Module 4 · 4.1 Table relationships",
  },
  {
    id: 1406,
    domain: "Database Management and Platform Security",
    type: "single",
    question:
      "What are Database Views used for in ServiceNow?",
    question_pt: "Para que servem as Database Views no ServiceNow?",
    options: [
      "To restrict which fields of a table each role can read",
      "To join tables together for reporting purposes",
      "To store the imported data before it is transformed",
      "To create a new physical table with copied data",
    ],
    options_pt: [
      "Restringir quais campos de uma tabela cada role pode ler",
      "Unir tabelas para fins de relatório",
      "Armazenar os dados importados antes de serem transformados",
      "Criar uma nova tabela física com dados copiados",
    ],
    correct: 1,
    explanation:
      "Database views are used for reporting purposes and define table joins. For example, a database view can join the Incident table with the Metric Definition and Metric Instance tables to report on incident metrics. Create them at System Definition > Database Views.",
    explanation_pt:
      "Database views são usadas para fins de relatório e definem joins entre tabelas. Por exemplo, uma database view pode unir a tabela Incident com Metric Definition e Metric Instance para relatar métricas de incidentes. Crie-as em System Definition > Database Views.",
    source: "SNAF Module 4 · 4.1 Table relationships (notes)",
  },
  {
    id: 1407,
    domain: "Database Management and Platform Security",
    type: "single",
    question:
      "The Incident table extends the Task table. Which statement is correct?",
    question_pt: "A tabela Incident estende a tabela Task. Qual afirmação está correta?",
    options: [
      "Task is the child class and inherits the fields of the Incident table",
      "Incident is the child class and inherits the fields of the Task table",
      "Incident and Task are sibling classes that share a common parent table",
      "Incident copies the Task fields once but does not inherit later changes",
    ],
    options_pt: [
      "Task é a classe filha e herda os campos da tabela Incident",
      "Incident é a classe filha e herda os campos da tabela Task",
      "Incident e Task são classes irmãs que compartilham uma tabela pai",
      "Incident copia os campos de Task uma vez, mas não herda alterações posteriores",
    ],
    correct: 1,
    explanation:
      "A table that extends another is the CHILD class; the table it extends is the PARENT class. The child inherits the fields of the parent (Number, Location) and can create fields unique to itself (Caller). Table and field PROPERTIES are also inherited — whether a field is mandatory, plus business rules, access controls, UI Policies and Client Scripts.",
    explanation_pt:
      "Uma tabela que estende outra é a classe FILHA; a tabela estendida é a classe PAI. A filha herda os campos do pai (Number, Location) e pode criar campos próprios (Caller). PROPRIEDADES de tabela e campo também são herdadas — se um campo é obrigatório, além de business rules, access controls, UI Policies e Client Scripts.",
    source: "SNAF Module 4 · 4.1 Table relationships: Extended tables",
  },
  {
    id: 1408,
    domain: "Database Management and Platform Security",
    type: "single",
    question:
      "How would you distinguish a BASE class table from a PARENT class table?",
    question_pt: "Como diferenciar uma tabela BASE class de uma tabela PARENT class?",
    options: [
      "Base tables always have child tables; parent tables never have child tables",
      "Base tables do not extend another table; parent tables have child tables",
      "Base tables are always custom tables; parent tables are always core tables",
      "Base tables cannot be extended; parent tables can be extended only once",
    ],
    options_pt: [
      "Tabelas base sempre têm tabelas filhas; tabelas parent nunca têm tabelas filhas",
      "Tabelas base não estendem outra tabela; tabelas parent têm tabelas filhas",
      "Tabelas base são sempre customizadas; tabelas parent são sempre core",
      "Tabelas base não podem ser estendidas; tabelas parent só podem ser estendidas uma vez",
    ],
    correct: 1,
    explanation:
      "A base class (base table) is not an extension of another table — it has no parent and serves as the foundation of its hierarchy. A parent table is one that has child tables extending from it, and can itself be a child of another table. Task is simultaneously a CORE table (ships with ServiceNow), a BASE table (extends nothing) and a PARENT table (Incident, Problem, Change extend it).",
    explanation_pt:
      "Uma base class (base table) não é extensão de outra tabela — não possui pai e é a fundação de sua hierarquia. Uma parent table é aquela que tem tabelas filhas se estendendo dela, e pode ela mesma ser filha de outra tabela. Task é simultaneamente CORE (vem com o ServiceNow), BASE (não estende nada) e PARENT (Incident, Problem e Change a estendem).",
    source: "SNAF Module 4 · 4.1 Table types: Base tables",
  },
  {
    id: 1409,
    domain: "Database Management and Platform Security",
    type: "single",
    question:
      "You see a table named u_team_celebrations. What does this tell you?",
    question_pt: "Você vê uma tabela chamada u_team_celebrations. O que isso indica?",
    options: [
      "It is a core table shipped with the platform",
      "It is a CUSTOM table created in the GLOBAL application scope",
      "It is a custom table created in a scoped application",
      "It is a many-to-many relationship table",
    ],
    options_pt: [
      "É uma tabela core entregue com a plataforma",
      "É uma tabela CUSTOMIZADA criada no application scope GLOBAL",
      "É uma tabela customizada criada em uma aplicação com escopo",
      "É uma tabela de relacionamento muitos-para-muitos",
    ],
    correct: 1,
    explanation:
      "Core tables are created by ServiceNow and have no such prefix (cmdb_ci, task, sys_user). Custom tables are created by customers: the u_ prefix indicates the GLOBAL application scope, while x_ indicates a SCOPED application.",
    explanation_pt:
      "Tabelas core são criadas pelo ServiceNow e não têm esse prefixo (cmdb_ci, task, sys_user). Tabelas customizadas são criadas pelo cliente: o prefixo u_ indica o escopo GLOBAL, enquanto x_ indica uma aplicação ESCOPADA.",
    source: "SNAF Module 4 · 4.1 Table types: Core vs. custom",
  },
  {
    id: 1410,
    domain: "Database Management and Platform Security",
    type: "single",
    question:
      "Which tool provides a GRAPHICAL representation of the tables related to a specific table, and which roles are required to use it?",
    question_pt: "Qual ferramenta fornece uma representação GRÁFICA das tabelas relacionadas a uma tabela específica e quais roles são necessárias para usá-la?",
    options: [
      "Schema Map; personalize_dictionary or admin",
      "Dependency View; itil or asset",
      "CI Class Manager; cmdb_read",
      "Table Builder; personalize_list",
    ],
    options_pt: [
      "Schema Map; personalize_dictionary ou admin",
      "Dependency View; itil ou asset",
      "CI Class Manager; cmdb_read",
      "Table Builder; personalize_list",
    ],
    correct: 0,
    explanation:
      "The Schema Map gives a graphical representation of the tables related to a specific table and is available to users with the personalize_dictionary or admin roles. Open a table at System Definition > Tables and use the Show Schema Map related link. Tables shown with blue bars extend the table; tables with red bars are referenced by it.",
    explanation_pt:
      "O Schema Map oferece uma representação gráfica das tabelas relacionadas a uma tabela específica e está disponível para usuários com as roles personalize_dictionary ou admin. Abra uma tabela em System Definition > Tables e use o related link Show Schema Map. Tabelas com barras azuis estendem a tabela; tabelas com barras vermelhas são referenciadas por ela.",
    source: "SNAF Module 4 · 4.1 Schema Map",
  },
  {
    id: 1411,
    domain: "Database Management and Platform Security",
    type: "single",
    question:
      "Where would an administrator change the prefix of Problem record numbers from PRB to PRBLM?",
    question_pt: "Onde um administrador alteraria o prefixo dos números de registros de Problem de PRB para PRBLM?",
    options: [
      "All > System Definition > Number Maintenance",
      "All > System Definition > Dictionary",
      "All > System Properties > My Company",
      "All > System Security > High Security Settings",
    ],
    correct: 0,
    explanation:
      "Record numbers can be automatically incremented and their format per table customized through the Number Maintenance application (All > System Definition > Number Maintenance). Records themselves are uniquely identified by a 32-character sys_id.",
    explanation_pt:
      "Números de registro podem ser incrementados automaticamente e seu formato por tabela customizado no aplicativo Number Maintenance (All > System Definition > Number Maintenance). Os registros em si são identificados de forma única por um sys_id de 32 caracteres.",
    source: "SNAF Module 4 · 4.1 Table components (notes)",
  },
  {
    id: 1412,
    domain: "Database Management and Platform Security",
    type: "single",
    question:
      "When is table extension available, and what should you check before relying on it?",
    question_pt: "Quando a extensão de tabelas está disponível e o que você deve verificar antes de contar com ela?",
    options: [
      "At any time, for any table; no check is needed beforehand",
      "Only when creating a table; check that the parent is extensible",
      "Only through an update set; check that the set is marked Complete",
      "Only after elevating to security_admin; check the table's ACLs first",
    ],
    options_pt: [
      "A qualquer momento, para qualquer tabela; nenhuma verificação é necessária",
      "Somente ao criar uma tabela; verifique se a tabela pai é extensível",
      "Somente por um update set; verifique se ele está marcado como Complete",
      "Somente após elevar para security_admin; verifique antes as ACLs da tabela",
    ],
    correct: 1,
    explanation:
      "Table extension derives fields from one table and replicates them in another. This process is only available when CREATING a new table (via the 'Extends table' field), and not all tables are extensible — the parent must have the extensible flag set to true (as Task does).",
    explanation_pt:
      "A extensão de tabelas deriva os campos de uma tabela e os replica em outra. Esse processo só está disponível ao CRIAR uma nova tabela (pelo campo 'Extends table'), e nem toda tabela é extensível — a tabela pai precisa ter o flag extensible como true (como a Task tem).",
    source: "SNAF Module 4 · 4.1 Table types: Base tables (notes)",
  },

  // ---------------------------------------------------------------- Security / ACL
  {
    id: 1413,
    domain: "Database Management and Platform Security",
    type: "multiple",
    question:
      "ServiceNow provides multiple LAYERS of security before a user can perform CRUD operations on a table. Which are they? (Choose 3)",
    question_pt: "O ServiceNow oferece várias CAMADAS de segurança antes que um usuário possa executar operações CRUD em uma tabela. Quais são? (Escolha 3)",
    options: [
      "Users, Groups and Roles (authentication and role assignment)",
      "Application and module access controlled by roles",
      "Access control via system properties and table/field ACLs",
      "Update set previews",
    ],
    options_pt: [
      "Users, Groups e Roles (autenticação e atribuição de roles)",
      "Acesso a aplicações e módulos controlado por roles",
      "Controle de acesso por propriedades de sistema e ACLs de tabela/campo",
      "Previews de update set",
    ],
    correct: [0, 1, 2],
    explanation:
      "The layers are: (1) Users, Groups and Roles — no login means no access (except public pages); (2) Application and module access controlled by roles at the menu/module level; (3) Access control via globally defined system properties (deny by default) and table/field level ACLs providing fine-grained CRUD control.",
    explanation_pt:
      "As camadas são: (1) Users, Groups e Roles — sem login não há acesso (exceto páginas públicas); (2) acesso a applications e modules controlado por roles no nível de menu/módulo; (3) controle de acesso via propriedades de sistema definidas globalmente (negar por padrão) e ACLs de tabela/campo com controle granular de CRUD.",
    source: "SNAF Module 4 · 4.2 User permissions summary",
  },
  {
    id: 1414,
    domain: "Database Management and Platform Security",
    type: "single",
    question:
      "An administrator with the admin role opens an ACL record but cannot edit it and sees no New button. What must they do?",
    question_pt: "Um administrador com a role admin abre um registro de ACL, mas não consegue editá-lo e não vê o botão New. O que ele deve fazer?",
    options: [
      "Ask ServiceNow Support to unlock the ACL table for editing",
      "Use Elevate role in the user menu and select security_admin",
      "Use the scope picker to switch the application scope to Global",
      "Activate the High Security plugin in the Application Manager",
    ],
    options_pt: [
      "Pedir ao Suporte do ServiceNow que desbloqueie a tabela de ACLs para edição",
      "Usar Elevate role no user menu e selecionar security_admin",
      "Usar o seletor de escopo para mudar o application scope para Global",
      "Ativar o plugin High Security no Application Manager",
    ],
    correct: 1,
    explanation:
      "Even system administrators cannot edit access controls without elevating. Open the user menu > Elevate role, select the elevated role (security_admin) and select Update. An upward arrow appears next to your avatar while elevated.",
    explanation_pt:
      "Nem mesmo administradores de sistema podem editar access controls sem elevar a role. Abra o user menu > Elevate role, selecione a role elevada (security_admin) e clique em Update. Uma seta para cima aparece ao lado do avatar enquanto a role está elevada.",
    source: "SNAF Module 4 · 4.2 Elevate role",
  },
  {
    id: 1415,
    domain: "Database Management and Platform Security",
    type: "single",
    question:
      "How long do elevated privileges last?",
    question_pt: "Quanto tempo duram os privilégios elevados?",
    options: [
      "For 24 hours, counted from the moment of elevation",
      "Only for the duration of the user session",
      "Until the next instance upgrade",
      "Permanently, once granted by an administrator",
    ],
    options_pt: [
      "Por 24 horas, contadas a partir da elevação",
      "Somente durante a sessão do usuário",
      "Até o próximo upgrade da instância",
      "Permanentemente, uma vez concedidos por um administrador",
    ],
    correct: 1,
    explanation:
      "An elevated privilege role lasts only for the duration of your user session. It ends automatically at session timeout or logout, and also when you end your session — which includes using 'Impersonate user'. You can also end it manually by unchecking the role and selecting Update.",
    explanation_pt:
      "Uma role de privilégio elevado dura apenas o tempo da sua sessão. Termina automaticamente no timeout da sessão ou logout, e também quando você encerra a sessão — o que inclui usar 'Impersonate user'. Também é possível encerrar manualmente desmarcando a role e clicando em Update.",
    source: "SNAF Module 4 · 4.2 Elevate role",
  },
  {
    id: 1416,
    domain: "Database Management and Platform Security",
    type: "single",
    question:
      "In the base system, who inherently has the security_admin role?",
    question_pt: "No sistema base, quem possui inerentemente a role security_admin?",
    options: [
      "Every user who has been granted the admin role",
      "Only the default System Administrator",
      "Every member of the ServiceNow Administrators group",
      "No one — it must be requested from ServiceNow",
    ],
    options_pt: [
      "Todo usuário que recebeu a role admin",
      "Somente o System Administrator padrão",
      "Todos os membros do grupo ServiceNow Administrators",
      "Ninguém — ela deve ser solicitada ao ServiceNow",
    ],
    correct: 1,
    explanation:
      "In the base system only the default System Administrator inherently has the security_admin role. Other users granted the admin role must also be explicitly granted security_admin to maintain ACLs and high security settings. Not all administrators should have it. Admins also cannot impersonate a security_admin to elevate their own permissions.",
    explanation_pt:
      "No sistema base, apenas o System Administrator padrão possui inerentemente a role security_admin. Outros usuários com a role admin precisam receber explicitamente a security_admin para manter ACLs e configurações de alta segurança. Nem todos os administradores devem tê-la. Admins também não podem impersonar um security_admin para elevar suas próprias permissões.",
    source: "SNAF Module 4 · 4.2 Access Control List (ACL) (notes)",
  },
  {
    id: 1417,
    domain: "Database Management and Platform Security",
    type: "single",
    question:
      "At which levels can an access control be set?",
    question_pt: "Em quais níveis um access control pode ser definido?",
    options: [
      "Row level and/or column level",
      "Application-level and portal-level",
      "Instance-level and database-level",
      "Role-level and group-level",
    ],
    options_pt: [
      "Nível de linha e/ou nível de coluna",
      "Nível de aplicação e nível de portal",
      "Nível de instância e nível de banco de dados",
      "Nível de role e nível de grupo",
    ],
    correct: 0,
    explanation:
      "An access control is a security rule executed when attempting to access any ServiceNow table. It may be set at the row-level (access to the record) and/or the column-level (access to the field). ACLs restrict CRUD plus ServiceNow-specific operations.",
    explanation_pt:
      "Um access control é uma regra de segurança executada ao tentar acessar qualquer tabela do ServiceNow. Pode ser definido em nível de linha (acesso ao registro) e/ou nível de coluna (acesso ao campo). ACLs restringem CRUD e também operações específicas do ServiceNow.",
    source: "SNAF Module 4 · 4.2 What is an access control?",
  },
  {
    id: 1418,
    domain: "Database Management and Platform Security",
    type: "multiple",
    question:
      "Besides CRUD, which ServiceNow-SPECIFIC operations can be restricted by Access Control rules? (Choose 4)",
    question_pt: "Além de CRUD, quais operações ESPECÍFICAS do ServiceNow podem ser restringidas por regras de Access Control? (Escolha 4)",
    options: [
      "Execute (running scripts on a record or UI page)",
      "Edit_ci_relations (defining relationships between CMDB tables)",
      "Save_as_template (which fields are saved when a template is created)",
      "Personalize_choices (right-click a choice field and Configure Choices)",
      "Impersonate (acting as another user)",
    ],
    options_pt: [
      "Execute (executar scripts em um registro ou UI page)",
      "Edit_ci_relations (definir relacionamentos entre tabelas do CMDB)",
      "Save_as_template (quais campos são salvos quando um template é criado)",
      "Personalize_choices (clicar com o botão direito em um campo choice e usar Configure Choices)",
      "Impersonate (agir como outro usuário)",
    ],
    correct: [0, 1, 2, 3],
    explanation:
      "ServiceNow-specific ACL operations include execute, edit_ci_relations, save_as_template, report_on and personalize_choices — in addition to create, read, write and delete. Note that in ACLs ServiceNow uses 'write' instead of 'update'.",
    explanation_pt:
      "Operações específicas do ServiceNow em ACLs incluem execute, edit_ci_relations, save_as_template, report_on e personalize_choices — além de create, read, write e delete. Observe que em ACLs o ServiceNow usa 'write' em vez de 'update'.",
    source: "SNAF Module 4 · 4.2 What is an access control? (notes)",
  },
  {
    id: 1419,
    domain: "Database Management and Platform Security",
    type: "single",
    question:
      "How many access control rules are created by default when a CUSTOM table is created, and what else is created?",
    question_pt: "Quantas regras de access control são criadas por padrão quando uma tabela CUSTOMIZADA é criada e o que mais é criado?",
    options: [
      "Two rules (read and write), plus a group that is assigned to them",
      "Four rules (create, delete, read, write), plus a role",
      "One wildcard rule (*), plus a user criteria record for the table",
      "None — ACLs must always be created manually",
    ],
    options_pt: [
      "Duas regras (read e write), mais um grupo associado a elas",
      "Quatro regras (create, delete, read, write), mais uma role",
      "Uma regra curinga (*), mais um registro de user criteria para a tabela",
      "Nenhuma — ACLs sempre devem ser criadas manualmente",
    ],
    correct: 1,
    explanation:
      "When a custom table is created, the system creates FOUR access control rules by default — create, delete, read and write — and a role is also created and associated with them. To see the ACLs of a table, type <table name>.CONFIG in the Filter navigator and open the Access Controls related list.",
    explanation_pt:
      "Quando uma tabela customizada é criada, o sistema cria QUATRO access control rules por padrão — create, delete, read e write — e também cria uma role associada a elas. Para ver as ACLs de uma tabela, digite <nome_da_tabela>.CONFIG no Filter navigator e abra a related list Access Controls.",
    source: "SNAF Module 4 · 4.2 System-created access controls",
  },
  {
    id: 1420,
    domain: "Database Management and Platform Security",
    type: "multiple",
    question:
      "Each access control rule specifies three things. Which are they? (Choose 3)",
    question_pt: "Cada regra de access control especifica três coisas. Quais são? (Escolha 3)",
    options: [
      "A valid operation — a valid action the system can take (CRUD)",
      "The object being secured (table, or table AND field)",
      "The permissions required to access the object (roles, conditional expressions, scripts)",
      "The update set that will carry the rule",
    ],
    options_pt: [
      "Uma operação válida — uma ação válida que o sistema pode executar (CRUD)",
      "O objeto que está sendo protegido (tabela, ou tabela E campo)",
      "As permissões exigidas para acessar o objeto (roles, expressões condicionais, scripts)",
      "O update set que vai transportar a regra",
    ],
    correct: [0, 1, 2],
    explanation:
      "An ACL rule specifies the OPERATION (a valid action such as create/read/write/delete), the OBJECT being secured (table, or table and field) and the PERMISSIONS required — which can be Roles, Conditional Expressions and/or Scripts. If a rule specifies more than one permission, the user must satisfy ALL of them.",
    explanation_pt:
      "Uma regra de ACL especifica a OPERATION (ação válida como create/read/write/delete), o OBJECT protegido (tabela, ou tabela e campo) e as PERMISSIONS exigidas — que podem ser Roles, Conditional Expressions e/ou Scripts. Se uma regra especifica mais de uma permissão, o usuário precisa satisfazer TODAS.",
    source: "SNAF Module 4 · 4.2 Access control definition: Permission requirements",
  },
  {
    id: 1421,
    domain: "Database Management and Platform Security",
    type: "single",
    question:
      "Which ACL rule type is evaluated FIRST and controls whether the user can access the table at all?",
    question_pt: "Qual tipo de regra de ACL é avaliado PRIMEIRO e controla se o usuário pode acessar a tabela?",
    options: ["table.field", "table.*", "table.--None--", "parent_table.*"],
    correct: 2,
    explanation:
      "table.--None-- is evaluated first: it applies to the entire table and all of its records and controls whether the user can access the table at all. Every operation must pass this check first. Think of the house analogy: house.--None-- is the front door of the whole house.",
    explanation_pt:
      "table.--None-- é avaliada primeiro: aplica-se à tabela inteira e a todos os seus registros, controlando se o usuário pode acessar a tabela. Toda operação precisa passar por essa verificação antes. Analogia da casa: house.--None-- é a porta da frente da casa inteira.",
    source: "SNAF Module 4 · 4.2 Access control definition: Rule types",
  },
  {
    id: 1422,
    domain: "Database Management and Platform Security",
    type: "single",
    question:
      "What is the correct EVALUATION ORDER of ACL rule types?",
    question_pt: "Qual é a ORDEM DE AVALIAÇÃO correta dos tipos de regra de ACL?",
    options: [
      "table.* → table.field → table.--None--",
      "table.--None-- → table.field → table.*",
      "table.field → table.--None-- → table.*",
      "All three are evaluated at once and any pass grants access",
    ],
    options_pt: [
      "table.* → table.field → table.--None--",
      "table.--None-- → table.field → table.*",
      "table.field → table.--None-- → table.*",
      "As três são avaliadas ao mesmo tempo e qualquer aprovação concede acesso",
    ],
    correct: 1,
    explanation:
      "The evaluation order is: table.--None-- (whole table), then table.field (most specific field rule, which overrides the wildcard for its named field), then table.* (catch-all applying to any field without its own table.field rule).",
    explanation_pt:
      "A ordem de avaliação é: table.--None-- (tabela inteira), depois table.field (regra mais específica de campo, que sobrepõe o wildcard para aquele campo), e por fim table.* (curinga que se aplica a qualquer campo sem regra table.field própria).",
    source: "SNAF Module 4 · 4.2 Access control definition: Rule types",
  },
  {
    id: 1423,
    domain: "Database Management and Platform Security",
    type: "single",
    question:
      "A user passes the field-level ACL for incident.short_description but FAILS the incident table-level rule. What is the result?",
    question_pt: "Um usuário passa na ACL de campo de incident.short_description, mas NÃO passa na regra em nível de tabela de incident. Qual é o resultado?",
    options: [
      "The user can read short_description but no other field",
      "The user is denied access to all fields in the table",
      "The user is granted access because one rule passed",
      "The system falls back to the parent table rule and grants access",
    ],
    options_pt: [
      "O usuário pode ler short_description, mas nenhum outro campo",
      "O acesso do usuário a todos os campos da tabela é negado",
      "O usuário recebe acesso porque uma regra passou",
      "O sistema recorre à regra da tabela pai e concede acesso",
    ],
    correct: 1,
    explanation:
      "A user must pass BOTH table and field ACL rules. If a user fails a table access control rule, they are denied access to all fields in the table, even if they would pass a field ACL. Rules are matched most specific to most general: table rules first, then field rules.",
    explanation_pt:
      "O usuário precisa passar TANTO na regra de tabela quanto na de campo. Se falhar na regra de tabela, o acesso a todos os campos é negado, mesmo que ele passasse na ACL de campo. As regras são avaliadas do mais específico ao mais geral: primeiro tabela, depois campo.",
    source: "SNAF Module 4 · 4.2 Table access control evaluation",
  },
  {
    id: 1424,
    domain: "Database Management and Platform Security",
    type: "single",
    question:
      "Which statement about Deny Unless and Allow If decision types is correct?",
    question_pt: "Qual afirmação sobre os tipos de decisão Deny Unless e Allow If está correta?",
    options: [
      "Allow If rules are evaluated first; Deny Unless rules run only if no Allow rule matched",
      "Deny Unless rules are evaluated first and are more restrictive than Allow If rules",
      "Both types are evaluated at the same time and the most permissive wins",
      "Deny Unless rules apply only to fields; Allow If rules apply only to tables",
    ],
    options_pt: [
      "Regras Allow If são avaliadas primeiro; Deny Unless só roda se nenhuma regra Allow corresponder",
      "Regras Deny Unless são avaliadas primeiro e são mais restritivas que as regras Allow If",
      "Ambos os tipos são avaliados ao mesmo tempo e o mais permissivo prevalece",
      "Regras Deny Unless se aplicam apenas a campos; regras Allow If, apenas a tabelas",
    ],
    correct: 1,
    explanation:
      "Deny Unless rules focus on denying access unless specific conditions are met and must be satisfied before any Allow rules are considered. Allow rules are evaluated only when (a) there are no matching deny ACLs, or (b) there are matching deny ACLs and the user satisfies the criteria for ALL of them. The benefit: a new company-wide condition can be added as one Deny Unless rule instead of editing hundreds of ACLs.",
    explanation_pt:
      "Regras Deny Unless focam em negar acesso a menos que condições específicas sejam atendidas, e precisam ser satisfeitas antes que qualquer regra Allow seja considerada. Regras Allow só são avaliadas quando (a) não há ACLs deny correspondentes, ou (b) há ACLs deny e o usuário atende aos critérios de TODAS elas. Vantagem: uma nova condição corporativa pode ser adicionada como uma única regra Deny Unless em vez de editar centenas de ACLs.",
    source: "SNAF Module 4 · 4.2 Access control decision types",
  },
  {
    id: 1425,
    domain: "Database Management and Platform Security",
    type: "single",
    question:
      "On the Access Control form, what is the difference between 'Applies to' and 'Data Condition'?",
    question_pt: "No formulário de Access Control, qual é a diferença entre 'Applies to' e 'Data Condition'?",
    options: [
      "They are two names for the same condition builder, kept for backward compatibility",
      "'Applies to' selects which records the ACL covers; 'Data Condition' checks field values",
      "'Applies to' checks field values once the ACL runs; 'Data Condition' selects the table",
      "'Applies to' is only used by Deny Unless rules; 'Data Condition' only by Allow If rules",
    ],
    options_pt: [
      "São dois nomes para o mesmo construtor de condições, mantidos por compatibilidade",
      "'Applies to' seleciona quais registros a ACL cobre; 'Data Condition' verifica valores de campos",
      "'Applies to' verifica valores de campos quando a ACL roda; 'Data Condition' seleciona a tabela",
      "'Applies to' só é usado em regras Deny Unless; 'Data Condition', só em regras Allow If",
    ],
    correct: 1,
    explanation:
      "Both use a condition builder, but 'Applies to' acts as a top-level record gatekeeper — only records that meet this condition have the ACL applied. 'Data Condition' evaluates specific field values once the ACL is triggered.",
    explanation_pt:
      "Ambos usam o condition builder, mas 'Applies to' funciona como um filtro de nível superior — apenas registros que atendem à condição têm a ACL aplicada. 'Data Condition' avalia valores de campos específicos depois que a ACL é acionada.",
    source: "SNAF Module 4 · Lab 4.2.1 (notes)",
  },
  {
    id: 1426,
    domain: "Database Management and Platform Security",
    type: "single",
    question:
      "There is a read ACL on sys_user for roles table_admin and table_user, plus a read ACL on sys_user.home_phone granted only to table_admin, and NO sys_user.* rule. What can a user with table_user read?",
    question_pt: "Existe uma ACL de leitura em sys_user para as roles table_admin e table_user, além de uma ACL de leitura em sys_user.home_phone concedida somente a table_admin, e NENHUMA regra sys_user.*. O que um usuário com table_user pode ler?",
    options: [
      "All fields, including home_phone, because the table rule passed",
      "All fields except home_phone",
      "No fields, because the field rule denies access to the whole table",
      "Only home_phone, because it is the only field with its own rule",
    ],
    options_pt: [
      "Todos os campos, inclusive home_phone, porque a regra de tabela passou",
      "Todos os campos, exceto home_phone",
      "Nenhum campo, porque a regra de campo nega o acesso à tabela inteira",
      "Somente home_phone, porque é o único campo com regra própria",
    ],
    correct: 1,
    explanation:
      "The --None-- (table level) rule granted all rows and fields to both roles. Adding a .home_phone rule that names only table_admin makes that field rule the most specific match for home_phone, removing home_phone access from table_user. This is why wildcard (*) rules must list ALL roles that need access.",
    explanation_pt:
      "A regra --None-- (nível de tabela) concedia todas as linhas e campos às duas roles. Adicionar uma regra .home_phone que nomeia apenas table_admin torna essa regra a correspondência mais específica para o campo, removendo o acesso de table_user ao home_phone. Por isso regras com wildcard (*) precisam listar TODAS as roles que necessitam de acesso.",
    source: "SNAF Module 4 · 4.2 Using the wildcard",
  },
  {
    id: 1427,
    domain: "Database Management and Platform Security",
    type: "single",
    question:
      "How do ACL rules defined on a PARENT table behave for tables that extend it?",
    question_pt: "Como as regras de ACL definidas em uma tabela PAI se comportam nas tabelas que a estendem?",
    options: [
      "They are ignored by the child tables, which always need their own ACLs",
      "They apply to any table that extends the parent, including field rules",
      "They apply only to records created before the child table was extended",
      "They must be copied manually to each one of the child tables",
    ],
    options_pt: [
      "São ignoradas pelas tabelas filhas, que sempre precisam de ACLs próprias",
      "Aplicam-se a qualquer tabela que estenda a tabela pai, inclusive as regras de campo",
      "Aplicam-se apenas a registros criados antes de a tabela filha ser estendida",
      "Devem ser copiadas manualmente para cada uma das tabelas filhas",
    ],
    correct: 1,
    explanation:
      "ACL rules for parent tables apply to any table that extends the parent, and the same is true for rules on fields of a parent table. This is why the evaluation goes from the most specific table (for example incident) to more general ones (task) and then wildcard rules.",
    explanation_pt:
      "Regras de ACL de tabelas pai se aplicam a qualquer tabela que as estenda, e o mesmo vale para regras em campos da tabela pai. Por isso a avaliação vai da tabela mais específica (por exemplo incident) para as mais gerais (task) e depois para regras wildcard.",
    source: "SNAF Module 4 · 4.2 Table access control evaluation (notes)",
  },
  {
    id: 1428,
    domain: "Database Management and Platform Security",
    type: "single",
    question:
      "What happens if a user does NOT meet the permissions of the first matching access control rule?",
    question_pt: "O que acontece se um usuário NÃO atender às permissões da primeira regra de access control correspondente?",
    options: [
      "Access is denied immediately and no other rule is evaluated",
      "The system evaluates the next matching rule in the order",
      "The system grants read-only access as a fallback",
      "The system prompts the user to elevate their role",
    ],
    options_pt: [
      "O acesso é negado imediatamente e nenhuma outra regra é avaliada",
      "O sistema avalia a próxima regra correspondente na ordem",
      "O sistema concede acesso somente leitura como alternativa",
      "O sistema pede que o usuário eleve sua role",
    ],
    correct: 1,
    explanation:
      "If a user does not meet the permissions of the first matching rule, the system evaluates the permissions of the next matching access control rule according to the processing order. Access is denied only if the user fails to meet the permissions of every matching rule.",
    explanation_pt:
      "Se o usuário não atende às permissões da primeira regra correspondente, o sistema avalia as permissões da próxima regra correspondente, seguindo a ordem de processamento. O acesso só é negado se o usuário falhar em todas as regras correspondentes.",
    source: "SNAF Module 4 · 4.2 Table access control evaluation (notes)",
  },
  {
    id: 1429,
    domain: "Database Management and Platform Security",
    type: "single",
    question:
      "Which statement about the admin role and Access Controls is TRUE?",
    question_pt: "Qual afirmação sobre a role admin e os Access Controls é VERDADEIRA?",
    options: [
      "Admins are subject to every ACL, just like any other user of the instance",
      "Admins pass through all role checks and can override Access Controls",
      "Admins can only override read ACLs, never write ACLs",
      "Admins must elevate to security_admin to read data protected by ACLs",
    ],
    options_pt: [
      "Admins estão sujeitos a todas as ACLs, como qualquer outro usuário da instância",
      "Admins passam por todas as verificações de role e podem sobrepor os Access Controls",
      "Admins só podem sobrepor ACLs de leitura, nunca de escrita",
      "Admins precisam elevar para security_admin para ler dados protegidos por ACLs",
    ],
    correct: 1,
    explanation:
      "Users with the admin role have extensive access to all platform features and full control over data: admins can override Access Controls and pass through all role checks. Because of this reach, the admin role must be granted carefully. Elevating to security_admin is only required to MAINTAIN ACLs and high security settings.",
    explanation_pt:
      "Usuários com a role admin têm acesso amplo a todos os recursos e controle total sobre os dados: admins podem sobrepor Access Controls e passar por todas as verificações de role. Por esse alcance, a role admin deve ser concedida com cautela. Elevar para security_admin é necessário apenas para MANTER ACLs e configurações de alta segurança.",
    source: "SNAF Module 4 · 4.2 Access Control List (ACL) (notes)",
  },

  // ------------------------------------------------------------------- CMDB
  {
    id: 1430,
    domain: "Database Management and Platform Security",
    type: "multiple",
    question:
      "Which roles are named as typical permissions required to access CMDB tables and data? (Choose 4)",
    question_pt: "Quais roles são citadas como permissões típicas exigidas para acessar tabelas e dados do CMDB? (Escolha 4)",
    options: ["asset", "itil", "itil_admin", "cmdb_read", "catalog_admin"],
    correct: [0, 1, 2, 3],
    explanation:
      "Access to the CMDB tables and underlying data requires certain permissions such as the asset, itil, itil_admin and cmdb_read roles. Key system tables are cmdb, cmdb_ci and cmdb_rel_ci.",
    explanation_pt:
      "O acesso às tabelas do CMDB e aos dados subjacentes requer permissões como as roles asset, itil, itil_admin e cmdb_read. As tabelas de sistema principais são cmdb, cmdb_ci e cmdb_rel_ci.",
    source: "SNAF Module 4 · 4.4 The CMDB and configuration items",
  },
  {
    id: 1431,
    domain: "Database Management and Platform Security",
    type: "single",
    question:
      "Which CMDB table stores every relationship between a PAIR of configuration items?",
    question_pt: "Qual tabela do CMDB armazena todos os relacionamentos entre um PAR de configuration items?",
    options: ["cmdb", "cmdb_ci", "cmdb_rel_ci", "cmdb_ci_hardware"],
    correct: 2,
    explanation:
      "cmdb_rel_ci (CI Relationship) is a many-to-many table where every relationship between a pair of CIs is stored. cmdb holds all CIs, and cmdb_ci is the Base Configuration Item table from which the technical CI classes are extended.",
    explanation_pt:
      "cmdb_rel_ci (CI Relationship) é uma tabela muitos-para-muitos onde cada relação entre um par de CIs é armazenada. cmdb contém todos os CIs, e cmdb_ci é a tabela Base Configuration Item, a partir da qual as classes técnicas de CI são estendidas.",
    source: "SNAF Module 4 · 4.4 The CMDB and configuration items",
  },
  {
    id: 1432,
    domain: "Database Management and Platform Security",
    type: "single",
    question:
      "What is a Configuration Item (CI)?",
    question_pt: "O que é um Configuration Item (CI)?",
    options: [
      "A physical hardware asset that is tracked in the asset register",
      "Any component that must be managed in order to deliver services",
      "A record on the Task table that describes an infrastructure change",
      "A relationship between two hardware devices",
    ],
    options_pt: [
      "Um ativo físico de hardware controlado no registro de ativos",
      "Qualquer componente que precisa ser gerenciado para entregar serviços",
      "Um registro na tabela Task que descreve uma mudança de infraestrutura",
      "Um relacionamento entre dois dispositivos de hardware",
    ],
    correct: 1,
    explanation:
      "Configuration items can be tangible or intangible devices or applications in the CMDB, such as firewalls, computers, email services and services. A CI is any component that needs to be managed to deliver services. The CMDB provides a logical model of the company's infrastructure.",
    explanation_pt:
      "Configuration items podem ser dispositivos ou aplicações tangíveis ou intangíveis no CMDB, como firewalls, computadores, serviços de e-mail e serviços. Um CI é qualquer componente que precisa ser gerenciado para entregar serviços. O CMDB fornece um modelo lógico da infraestrutura da empresa.",
    source: "SNAF Module 4 · 4.4 The CMDB and configuration items",
  },
  {
    id: 1433,
    domain: "Database Management and Platform Security",
    type: "single",
    question:
      "Which tool displays the entire CMDB class hierarchy in a tree view, with class definitions, attributes and suggested relationships?",
    question_pt: "Qual ferramenta exibe toda a hierarquia de classes do CMDB em árvore, com definições de classe, atributos e relacionamentos sugeridos?",
    options: [
      "Dependency View",
      "CI Class Manager",
      "Schema Map",
      "CMDB Workspace 360",
    ],
    correct: 1,
    explanation:
      "The CI Class Manager displays the entire CMDB class hierarchy in tree view and consolidates class definitions in a central location — metadata, reconciliation rules, mandatory and recommended fields, audit templates, CMDB Health, identification rules and the list of CIs in the class.",
    explanation_pt:
      "O CI Class Manager exibe toda a hierarquia de classes do CMDB em árvore e consolida as definições de classe em um único lugar — metadados, regras de reconciliação, campos obrigatórios e recomendados, templates de auditoria, CMDB Health, regras de identificação e a lista de CIs da classe.",
    source: "SNAF Module 4 · 4.4 CI Class Manager",
  },
  {
    id: 1434,
    domain: "Database Management and Platform Security",
    type: "single",
    question:
      "In the CI Class Manager Attributes tab, what is the difference between the Derived and Added tabs?",
    question_pt: "Na aba Attributes do CI Class Manager, qual é a diferença entre as abas Derived e Added?",
    options: [
      "Derived shows attributes inherited from parents; Added shows class-specific ones",
      "Derived shows attributes calculated by scripts; Added shows imported attributes",
      "Derived shows deprecated attributes; Added shows those new since the last upgrade",
      "Derived and Added show the same attributes, but sorted in a different order",
    ],
    options_pt: [
      "Derived mostra atributos herdados dos pais; Added mostra os específicos da classe",
      "Derived mostra atributos calculados por scripts; Added mostra atributos importados",
      "Derived mostra atributos obsoletos; Added mostra os novos desde o último upgrade",
      "Derived e Added mostram os mesmos atributos, mas em ordem diferente",
    ],
    correct: 0,
    explanation:
      "In the Attributes tab, All includes every attribute (derived and added); Derived shows only attributes inherited from parent classes; Added shows only attributes created specifically for this CI class (which are then inherited by any future child tables). Attributes are the columns/fields of the class table.",
    explanation_pt:
      "Na aba Attributes, All inclui todos os atributos (derivados e adicionados); Derived mostra apenas os herdados das classes pai; Added mostra apenas os criados especificamente para essa classe de CI (que serão herdados por futuras tabelas filhas). Atributos são as colunas/campos da tabela da classe.",
    source: "SNAF Module 4 · 4.4 CI Class Manager: Attributes tab",
  },
  {
    id: 1435,
    domain: "Database Management and Platform Security",
    type: "single",
    question:
      "Which roles are required to READ and to WRITE class information in the CI Class Manager?",
    question_pt: "Quais roles são necessárias para LER e para ESCREVER informações de classe no CI Class Manager?",
    options: [
      "Reading: itil; Writing: itil_admin and personalize_dictionary",
      "Reading: cmdb_read; Writing: admin and security_admin",
      "Reading: asset; Writing: security_admin",
      "Reading: any authenticated user; Writing: itil and asset",
    ],
    options_pt: [
      "Leitura: itil; Escrita: itil_admin e personalize_dictionary",
      "Leitura: cmdb_read; Escrita: admin e security_admin",
      "Leitura: asset; Escrita: security_admin",
      "Leitura: qualquer usuário autenticado; Escrita: itil e asset",
    ],
    correct: 0,
    explanation:
      "For the Basic Info of a class: reading requires the itil role; writing requires the itil_admin and personalize_dictionary roles. For Attributes: editing requires personalize_dictionary and itil_admin; reading requires personalize_dictionary and itil.",
    explanation_pt:
      "Para as Basic Info de uma classe: a leitura requer a role itil; a escrita requer itil_admin e personalize_dictionary. Para Attributes: a edição requer personalize_dictionary e itil_admin; a leitura requer personalize_dictionary e itil.",
    source: "SNAF Module 4 · 4.4 CI Class Manager (continued)",
  },
  {
    id: 1436,
    domain: "Database Management and Platform Security",
    type: "single",
    question:
      "What does the Dependency View provide, and how many levels of relationships does it display by default?",
    question_pt: "O que o Dependency View oferece e quantos níveis de relacionamento ele exibe por padrão?",
    options: [
      "A list of all the CIs that belong to the same class; five levels",
      "A graphical map of the relationships between CIs; three levels",
      "A report with the health scores of each CI in the CMDB; one level",
      "A schema of all the CMDB tables and their fields; unlimited levels",
    ],
    options_pt: [
      "Uma lista de todos os CIs que pertencem à mesma classe; cinco níveis",
      "Um mapa gráfico dos relacionamentos entre CIs; três níveis",
      "Um relatório com as pontuações de saúde de cada CI do CMDB; um nível",
      "Um schema de todas as tabelas do CMDB e seus campos; níveis ilimitados",
    ],
    correct: 1,
    explanation:
      "Dependency Views provide an interactive graphical interface to visualize relationships between configuration items. A map has one starting point called the root CI (highlighted with a pulsing darker frame) and by default displays THREE levels of relationships, both upstream and downstream; administrators can configure the number of levels.",
    explanation_pt:
      "Dependency Views oferecem uma interface gráfica interativa para visualizar relações entre configuration items. Um mapa tem um ponto de partida chamado root CI (destacado com moldura escura pulsante) e por padrão exibe TRÊS níveis de relações, upstream e downstream; administradores podem configurar o número de níveis.",
    source: "SNAF Module 4 · 4.4 Configuration items: Dependency view",
  },
  {
    id: 1437,
    domain: "Database Management and Platform Security",
    type: "single",
    question:
      "What are 'suggested relationships' used for in the CI Class Manager?",
    question_pt: "Para que servem os 'suggested relationships' no CI Class Manager?",
    options: [
      "They create the relationships automatically during Discovery",
      "They define which relationship types a CI class allows",
      "They suggest which CIs should be retired from the CMDB",
      "They recommend which users should be the owners of each CI",
    ],
    options_pt: [
      "Criam os relacionamentos automaticamente durante o Discovery",
      "Definem quais tipos de relacionamento uma classe de CI permite",
      "Sugerem quais CIs devem ser retirados do CMDB",
      "Recomendam quais usuários devem ser donos de cada CI",
    ],
    correct: 1,
    explanation:
      "Most relationships are defined automatically (by Discovery), but manual relationships can also be created. Suggested relationships determine which types of relationships are allowed for a specific CI class — for example 'Runs on::Runs' may be relevant for applications and servers but not for services. New relationship rules are created at All > Configuration > Relationships > Suggested Relationships. Extending a CMDB table also inherits relationships from the parent.",
    explanation_pt:
      "A maioria das relações é definida automaticamente (pelo Discovery), mas relações manuais também podem ser criadas. Suggested relationships determinam quais tipos de relação são permitidos para uma classe de CI — por exemplo 'Runs on::Runs' pode fazer sentido para aplicações e servidores, mas não para serviços. Novas regras são criadas em All > Configuration > Relationships > Suggested Relationships. Estender uma tabela do CMDB também herda as relações do pai.",
    source: "SNAF Module 4 · 4.4 CI Class Manager: Suggested relationships",
  },
  {
    id: 1438,
    domain: "Database Management and Platform Security",
    type: "single",
    question:
      "What is the Common Service Data Model (CSDM)?",
    question_pt: "O que é o Common Service Data Model (CSDM)?",
    options: [
      "A plugin that automatically populates the CMDB with discovered devices",
      "A CMDB framework that defines where service data should be placed",
      "A reporting dashboard that shows the completeness and health of the CMDB",
      "A replacement for the cmdb_ci table introduced in the latest release",
    ],
    options_pt: [
      "Um plugin que preenche automaticamente o CMDB com dispositivos descobertos",
      "Um framework do CMDB que define onde os dados de serviço devem ficar",
      "Um dashboard que mostra a completude e a saúde do CMDB",
      "Um substituto da tabela cmdb_ci introduzido na versão mais recente",
    ],
    correct: 1,
    explanation:
      "CSDM = Common Service (a standard shared set of service-related definitions across products) + Data Model (a CMDB framework across products supporting multiple configuration strategies). It is a blueprint that ensures the data required by your applications maps correctly to the appropriate CMDB tables.",
    explanation_pt:
      "CSDM = Common Service (um conjunto padrão e compartilhado de definições de serviço entre produtos) + Data Model (um framework de CMDB entre produtos que suporta múltiplas estratégias de configuração). É um blueprint que garante que os dados exigidos por suas aplicações sejam mapeados corretamente para as tabelas adequadas do CMDB.",
    source: "SNAF Module 4 · 4.4 Common Service Data Model (CSDM)",
  },
  {
    id: 1439,
    domain: "Database Management and Platform Security",
    type: "single",
    question:
      "Which CSDM domain contains the base data referenced by all other domains and must be populated BEFORE using any ServiceNow products?",
    question_pt: "Qual domínio do CSDM contém os dados base referenciados por todos os outros domínios e deve ser preenchido ANTES de usar qualquer produto do ServiceNow?",
    options: [
      "Ideation & Strategy",
      "Foundation",
      "Service Delivery",
      "Manage Portfolio",
    ],
    correct: 1,
    explanation:
      "Foundation is the base data referenced by all other domains and must be populated before using any ServiceNow products. The other domains are Ideation & Strategy (SPM), Design & Planning, Build & Integration (SDLC/Agile), Service Delivery, Service Consumption and Manage Portfolio (a cross-domain layer).",
    explanation_pt:
      "Foundation é a base de dados referenciada por todos os outros domínios e precisa ser populada antes de usar qualquer produto ServiceNow. Os demais domínios são Ideation & Strategy (SPM), Design & Planning, Build & Integration (SDLC/Agile), Service Delivery, Service Consumption e Manage Portfolio (camada transversal).",
    source: "SNAF Module 4 · 4.4 Why CSDM domains matter",
  },
  {
    id: 1440,
    domain: "Database Management and Platform Security",
    type: "single",
    question:
      "Which CSDM domain represents internal/external consumers requesting business services via catalogs, managed by BRMs and CSMs?",
    question_pt: "Qual domínio do CSDM representa consumidores internos/externos que solicitam serviços de negócio por catálogos, gerenciado por BRMs e CSMs?",
    options: [
      "Service Consumption",
      "Build & Integration",
      "Design & Planning",
      "Foundation",
    ],
    correct: 0,
    explanation:
      "Service Consumption covers internal/external consumers requesting business services via catalogs, managed by Business Relationship Managers and Customer Service Managers. Build & Integration is used by dev teams during SDLC/Agile and represents logical development details, not operational CIs.",
    explanation_pt:
      "Service Consumption abrange consumidores internos/externos solicitando serviços de negócio via catálogos, gerenciados por Business Relationship Managers e Customer Service Managers. Build & Integration é usado por times de desenvolvimento durante o SDLC/Agile e representa detalhes lógicos de desenvolvimento, não CIs operacionais.",
    source: "SNAF Module 4 · 4.4 Why CSDM domains matter",
  },

  // --------------------------------------------------------------- Module 8
  {
    id: 1441,
    domain: "Database Management and Platform Security",
    type: "single",
    question:
      "Under the Shared Responsibility Model, who is responsible for determining how data is collected, stored, used, shared, archived and destroyed?",
    question_pt: "No Shared Responsibility Model, quem é responsável por determinar como os dados são coletados, armazenados, usados, compartilhados, arquivados e destruídos?",
    options: [
      "ServiceNow, as the data processor",
      "The customer, as the owner of that data",
      "The hyperscaler hosting the instance",
      "The ServiceNow Security Office (SSO)",
    ],
    options_pt: [
      "O ServiceNow, como processador dos dados",
      "O cliente, como dono desses dados",
      "O hyperscaler que hospeda a instância",
      "O ServiceNow Security Office (SSO)",
    ],
    correct: 1,
    explanation:
      "Security responsibilities are shared between customers, ServiceNow, infrastructure providers and hyperscalers. As part of the model, CUSTOMERS are responsible for determining how data is collected, stored, used, shared, archived and destroyed, and for maintaining the accuracy and confidentiality of that data.",
    explanation_pt:
      "As responsabilidades de segurança são compartilhadas entre clientes, ServiceNow, provedores de infraestrutura e hyperscalers. Como parte do modelo, os CLIENTES são responsáveis por determinar como os dados são coletados, armazenados, usados, compartilhados, arquivados e destruídos, e por manter a precisão e confidencialidade desses dados.",
    source: "SNAF Module 8 · 8.1 Shared Responsibility Model",
  },
  {
    id: 1442,
    domain: "Database Management and Platform Security",
    type: "single",
    question:
      "Why is it critical to keep the Security Contact updated in ServiceNow Support, and what is the best practice?",
    question_pt: "Por que é fundamental manter o Security Contact atualizado no Suporte do ServiceNow e qual é a boa prática?",
    options: [
      "It is used for license renewals; keep one contact and review it once a year",
      "It receives security communications; keep two contacts and review quarterly",
      "It receives the monthly hardening score; keep one contact in each department",
      "It authorizes plugin activation requests; keep all of the admins as contacts",
    ],
    options_pt: [
      "É usado para renovação de licenças; mantenha um contato e revise uma vez por ano",
      "Recebe comunicações de segurança; mantenha dois contatos e revise trimestralmente",
      "Recebe a pontuação mensal de hardening; mantenha um contato em cada departamento",
      "Autoriza pedidos de ativação de plugins; mantenha todos os admins como contatos",
    ],
    correct: 1,
    explanation:
      "The security contact field lets the ServiceNow Security Office (SSO) communicate directly with customer security personnel about security issues. Contacts should be familiar with ServiceNow, be able to reach business owners and leadership promptly, and prioritize security notifications. Best practice: keep at least two appropriate information security personnel on record (include an email distribution list and an individual) and review quarterly.",
    explanation_pt:
      "O campo de contato de segurança permite que o ServiceNow Security Office (SSO) se comunique diretamente com o pessoal de segurança do cliente sobre questões de segurança. Os contatos devem conhecer o ServiceNow, conseguir acionar rapidamente donos de negócio e liderança, e priorizar notificações de segurança. Boa prática: manter pelo menos duas pessoas de segurança da informação (incluindo uma lista de distribuição e um indivíduo) e revisar trimestralmente.",
    source: "SNAF Module 8 · 8.1 Maintaining a security contact",
  },
  {
    id: 1443,
    domain: "Database Management and Platform Security",
    type: "single",
    question:
      "Regarding AUTHENTICATION under the Shared Responsibility Model, which statement is correct?",
    question_pt: "Sobre AUTENTICAÇÃO no Shared Responsibility Model, qual afirmação está correta?",
    options: [
      "ServiceNow configures SSO and MFA on behalf of each customer",
      "Customers configure authentication; MFA is on by default for local logins",
      "Customers configure SSO only; MFA is off by default for local logins",
      "ServiceNow manages local logins, and customers are not able to disable them",
    ],
    options_pt: [
      "O ServiceNow configura SSO e MFA em nome de cada cliente",
      "Os clientes configuram a autenticação; MFA vem ativado por padrão para logins locais",
      "Os clientes configuram apenas SSO; MFA vem desativado por padrão para logins locais",
      "O ServiceNow gerencia os logins locais, e os clientes não conseguem desativá-los",
    ],
    correct: 1,
    explanation:
      "Customers configure their instance using supported authentication methods: Multi-Provider SSO with SAML or OpenID Connect, smartcard authentication (PIV, CAC) for high-security environments, OAuth and enforced MFA, and disabling local logins where appropriate. MFA is enabled by default for all local logins, and customers must manage exceptions and monitor that the default is maintained.",
    explanation_pt:
      "Os clientes configuram sua instância usando métodos de autenticação suportados: Multi-Provider SSO com SAML ou OpenID Connect, autenticação por smartcard (PIV, CAC) para ambientes de alta segurança, OAuth e MFA obrigatório, além de desabilitar logins locais quando apropriado. O MFA está habilitado por padrão para todos os logins locais, e cabe ao cliente gerenciar exceções e monitorar a manutenção desse padrão.",
    source: "SNAF Module 8 · 8.1 Authentication",
  },
  {
    id: 1444,
    domain: "Database Management and Platform Security",
    type: "single",
    question:
      "What distinguishes an INTERACTIVE from a NON-INTERACTIVE user account, and how should each authenticate?",
    question_pt: "O que diferencia uma conta de usuário INTERATIVA de uma NÃO INTERATIVA e como cada uma deve se autenticar?",
    options: [
      "Interactive accounts are for integrations and use API keys; non-interactive ones are for people and use MFA",
      "Interactive accounts are for people and use MFA; non-interactive ones are for integrations and use API keys or OAuth",
      "Both kinds are for people, but non-interactive accounts are limited to read-only access and need no MFA at all",
      "Both kinds are for integrations, but non-interactive accounts must always be members of the admin group to work",
    ],
    options_pt: [
      "Contas interativas são para integrações e usam API keys; as não interativas são para pessoas e usam MFA",
      "Contas interativas são para pessoas e usam MFA; as não interativas são para integrações e usam API keys ou OAuth",
      "Ambas são para pessoas, mas as não interativas são limitadas a somente leitura e não precisam de MFA",
      "Ambas são para integrações, mas as não interativas devem sempre ser membros do grupo admin para funcionar",
    ],
    correct: 1,
    explanation:
      "Interactive user accounts should use MFA and role-based access control, ensuring least privilege and tying actions to individuals for accountability. Non-interactive accounts, intended for integrations and automation, should authenticate via API keys or OAuth tokens, have roles restricted to their purpose and use IP restrictions where possible. The Machine Identity Console lists accounts with Web Service Access Enabled = true and/or that have accessed an API.",
    explanation_pt:
      "Contas interativas devem usar MFA e controle de acesso baseado em roles, garantindo o menor privilégio e vinculando ações a indivíduos para responsabilização. Contas não interativas, destinadas a integrações e automações, devem autenticar via API keys ou tokens OAuth, ter roles restritas ao seu propósito e usar restrições de IP quando possível. O Machine Identity Console lista contas com Web Service Access Enabled = true e/ou que acessaram uma API.",
    source: "SNAF Module 8 · 8.1 Authorization",
  },
  {
    id: 1445,
    domain: "Database Management and Platform Security",
    type: "single",
    question:
      "During a suspected security INCIDENT, who leads the investigation and what is ServiceNow's role?",
    question_pt: "Durante a suspeita de um INCIDENTE de segurança, quem lidera a investigação e qual é o papel do ServiceNow?",
    options: [
      "ServiceNow leads the investigation; the customer only classifies the behavior",
      "The customer leads the investigation; ServiceNow supports it with backend logs",
      "The hyperscaler leads the investigation; ServiceNow relays it to the customer",
      "Security Center investigates automatically; no human involvement is needed",
    ],
    options_pt: [
      "O ServiceNow lidera a investigação; o cliente apenas classifica o comportamento",
      "O cliente lidera a investigação; o ServiceNow apoia com logs de backend",
      "O hyperscaler lidera a investigação; o ServiceNow a repassa ao cliente",
      "O Security Center investiga automaticamente; não é necessário envolvimento humano",
    ],
    correct: 1,
    explanation:
      "Customers must lead investigations based on their internal processes, security needs and regulatory obligations. ServiceNow, as the data processor, supports incident response by querying backend logs upon request; Support can help review samples to clarify log types but does not have the resources to analyze every event, and customers are responsible for classifying behavior as malicious or benign.",
    explanation_pt:
      "Os clientes devem liderar as investigações com base em seus processos internos, necessidades de segurança e obrigações regulatórias. O ServiceNow, como operador de dados, apoia a resposta a incidentes consultando logs de backend mediante solicitação; o Suporte pode ajudar a revisar amostras para esclarecer tipos de log, mas não tem recursos para analisar todos os eventos, e cabe ao cliente classificar o comportamento como malicioso ou benigno.",
    source: "SNAF Module 8 · 8.1 Incident management",
  },
  {
    id: 1446,
    domain: "Database Management and Platform Security",
    type: "single",
    question:
      "What is the ServiceNow Security Center (SSC), and what does it cost?",
    question_pt: "O que é o ServiceNow Security Center (SSC) e quanto custa?",
    options: [
      "A paid add-on subscription aimed at security operations teams",
      "An included application for monitoring instance security, at no extra cost",
      "A managed service in which ServiceNow runs the customer's instance security",
      "A plugin that must be requested through Now Support and licensed per user",
    ],
    options_pt: [
      "Uma assinatura adicional paga, voltada a equipes de operações de segurança",
      "Uma aplicação incluída para monitorar a segurança da instância, sem custo extra",
      "Um serviço gerenciado em que o ServiceNow cuida da segurança da instância do cliente",
      "Um plugin que deve ser solicitado pelo Now Support e licenciado por usuário",
    ],
    correct: 1,
    explanation:
      "ServiceNow Security Center is an application included with the ServiceNow AI Platform at NO additional cost. It helps customer admins uphold their security responsibilities and manage and monitor the security of their instance. Required roles: admin or sn_vsc.security_center_viewer. Find it at All > Security Center or All > Admin Center > Security Center.",
    explanation_pt:
      "O ServiceNow Security Center é uma aplicação incluída na ServiceNow AI Platform SEM custo adicional. Ajuda os administradores do cliente a cumprir suas responsabilidades de segurança e a gerenciar e monitorar a segurança da instância. Roles necessárias: admin ou sn_vsc.security_center_viewer. Acesse em All > Security Center ou All > Admin Center > Security Center.",
    source: "SNAF Module 8 · 8.2 Security Center",
  },
  {
    id: 1447,
    domain: "Database Management and Platform Security",
    type: "single",
    question:
      "You want to identify which security settings do NOT meet ServiceNow's recommended standards. Which Security Center feature should you review first?",
    question_pt: "Você quer identificar quais configurações de segurança NÃO atendem aos padrões recomendados pelo ServiceNow. Qual recurso do Security Center deve revisar primeiro?",
    options: [
      "Security Event Notifications",
      "Hardening compliance score",
      "The Metrics console",
      "Customer Actions",
    ],
    correct: 1,
    explanation:
      "The Hardening section shows how closely your instance security properties adhere to ServiceNow suggested configurations. Review the Critical and High non-compliant settings first, then change them from All Settings. The hardening compliance score is a whole number from 1–100%; each setting has an impact score between 0 and 1, so the score changes with every modification.",
    explanation_pt:
      "A seção Hardening mostra o quanto as propriedades de segurança da sua instância aderem às configurações sugeridas pelo ServiceNow. Revise primeiro as configurações não conformes Critical e High, e depois altere-as em All Settings. O hardening compliance score é um número inteiro de 1 a 100%; cada configuração tem um impacto entre 0 e 1, então o score muda a cada modificação.",
    source: "SNAF Module 8 · 8.2 Hardening / How to improve the Hardening Compliance Score",
  },
  {
    id: 1448,
    domain: "Database Management and Platform Security",
    type: "single",
    question:
      "What does the Security Center SCANNER do, and what can be done with its findings?",
    question_pt: "O que o SCANNER do Security Center faz e o que pode ser feito com seus achados?",
    options: [
      "It scans the network for unmanaged devices; findings are turned into CIs",
      "It scans the instance for misconfigurations; findings can become tasks",
      "It scans all attachments for viruses; findings are moved to quarantine",
      "It scans update sets before they are committed; findings block the commit",
    ],
    options_pt: [
      "Varre a rede em busca de dispositivos não gerenciados; os achados viram CIs",
      "Varre a instância em busca de configurações incorretas; os achados podem virar tarefas",
      "Varre todos os anexos em busca de vírus; os achados vão para quarentena",
      "Varre os update sets antes do commit; os achados bloqueiam o commit",
    ],
    correct: 1,
    explanation:
      "The Scanner scans your instance against a set of security checks for misconfigurations, over-provisioned access controls and other insecure behavior. Explore Findings, Comparison, Checks, Suites and Results. Suites are collections of checks executed together (base system or your own). Scan findings can be converted into security tasks, assigned to a user, tracked and marked resolved.",
    explanation_pt:
      "O Scanner varre a instância contra um conjunto de verificações de segurança em busca de configurações incorretas, access controls excessivamente permissivos e outros comportamentos inseguros. Explore Findings, Comparison, Checks, Suites e Results. Suites são coleções de checks executadas juntas (do sistema base ou próprias). Findings podem ser convertidas em security tasks, atribuídas a um usuário, acompanhadas e marcadas como resolvidas.",
    source: "SNAF Module 8 · 8.2 Scanner",
  },
  {
    id: 1449,
    domain: "Database Management and Platform Security",
    type: "single",
    question:
      "Which Security Center console tool monitors over fifty security metrics (implemented as Analytics Hub visualizations) to identify threats or insecure behaviors?",
    question_pt: "Qual ferramenta do console do Security Center monitora mais de cinquenta métricas de segurança (implementadas como visualizações do Analytics Hub) para identificar ameaças ou comportamentos inseguros?",
    options: ["Hardening", "Metrics", "Best Practices", "Customer Actions"],
    correct: 1,
    explanation:
      "Metrics monitors over fifty different security metrics — implemented as Analytics Hub visualizations — to identify potential security threats or insecure behaviors (for example a spike in failed login attempts). Thresholds can be set to send notifications. Security Center consoles are Security Configuration (Hardening, Scanner, Customer Actions), Security Monitoring (Metrics, Notifications) and Security Posture (Dashboard, Best Practices).",
    explanation_pt:
      "O Metrics monitora mais de cinquenta métricas de segurança — implementadas como visualizações do Analytics Hub — para identificar possíveis ameaças ou comportamentos inseguros (por exemplo, um pico de tentativas de login falhas). Thresholds podem ser definidos para enviar notificações. Os consoles do Security Center são Security Configuration (Hardening, Scanner, Customer Actions), Security Monitoring (Metrics, Notifications) e Security Posture (Dashboard, Best Practices).",
    source: "SNAF Module 8 · 8.2 Metrics",
  },
  {
    id: 1450,
    domain: "Database Management and Platform Security",
    type: "single",
    question:
      "What is the recommended CADENCE for reviewing Security Center with your security team?",
    question_pt: "Qual é a CADÊNCIA recomendada para revisar o Security Center com sua equipe de segurança?",
    options: [
      "Once a year, during the annual audit of the instance",
      "At least quarterly, and ideally every month",
      "Only when a security incident has been confirmed",
      "Every week, because ServiceNow makes it mandatory",
    ],
    options_pt: [
      "Uma vez por ano, durante a auditoria anual da instância",
      "No mínimo trimestralmente e, de preferência, todo mês",
      "Somente quando um incidente de segurança for confirmado",
      "Toda semana, porque o ServiceNow torna isso obrigatório",
    ],
    correct: 1,
    explanation:
      "Establish a regular meeting cadence between the ServiceNow admin team and the security team. The recommended cadence for reviewing Security Center after initial configuration is a MINIMUM of once per quarter, and customers are encouraged to meet and evaluate any SSC items monthly. Test functional impact in sub-production (UAT) before any updates or patches.",
    explanation_pt:
      "Estabeleça uma cadência regular de reuniões entre o time de administração do ServiceNow e o time de segurança. A cadência recomendada para revisar o Security Center após a configuração inicial é de NO MÍNIMO uma vez por trimestre, e recomenda-se que os clientes se reúnam e avaliem itens do SSC mensalmente. Teste o impacto funcional em sub-produção (UAT) antes de qualquer atualização ou patch.",
    source: "SNAF Module 8 · 8.2 Managing the Cadence around Security Center Adoption",
  },
  {
    id: 1451,
    domain: "Database Management and Platform Security",
    type: "single",
    question:
      "How is the Security Center application itself kept up to date?",
    question_pt: "Como a própria aplicação Security Center é mantida atualizada?",
    options: [
      "It is upgraded automatically, but only with each family release",
      "It is a store app, updated through the Application Manager",
      "It is updated by ServiceNow Support when the customer requests it",
      "It cannot be updated at all between two family releases",
    ],
    options_pt: [
      "É atualizada automaticamente, mas somente a cada family release",
      "É uma store app, atualizada pelo Application Manager",
      "É atualizada pelo Suporte do ServiceNow quando o cliente solicita",
      "Não pode ser atualizada de forma alguma entre duas family releases",
    ],
    correct: 1,
    explanation:
      "Security Center is a store application, so it needs updating for new features and bug fixes. Updates are released twice a year in addition to family releases. Test thoroughly in a sub-production environment first, then go to All Available Applications, search for Security Center, sync the applications and install the update.",
    explanation_pt:
      "O Security Center é uma aplicação da store, então precisa ser atualizado para receber novos recursos e correções. As atualizações são lançadas duas vezes por ano, além das family releases. Teste bem em um ambiente de sub-produção primeiro, depois vá em All Available Applications, procure por Security Center, sincronize as aplicações e instale a atualização.",
    source: "SNAF Module 8 · 8.2 Patching and upgrading the Security Center application",
  },
  {
    id: 1452,
    domain: "Database Management and Platform Security",
    type: "single",
    question:
      "Under the Shared Responsibility Model, who is responsible for reviewing AI/ML use cases against regulatory, ethical and business requirements?",
    question_pt: "No Shared Responsibility Model, quem é responsável por avaliar os casos de uso de IA/ML em relação a requisitos regulatórios, éticos e de negócio?",
    options: [
      "ServiceNow, which defines the AI governance policies",
      "The customer, who controls AI/ML use in the instance",
      "The third-party vendor that provides the AI/ML model",
      "The security contact registered for the instance",
    ],
    options_pt: [
      "O ServiceNow, que define as políticas de governança de IA",
      "O cliente, que controla o uso de IA/ML na instância",
      "O fornecedor terceiro que oferece o modelo de IA/ML",
      "O contato de segurança registrado para a instância",
    ],
    correct: 1,
    explanation:
      "ServiceNow maintains documented AI governance policies and procedures. CUSTOMERS are responsible for the use and oversight of AI/ML within their instances: they determine how and when to deploy AI/ML features through configuration and must review AI/ML use cases against regulatory, ethical and business requirements.",
    explanation_pt:
      "O ServiceNow mantém políticas e procedimentos documentados de governança de IA. Os CLIENTES são responsáveis pelo uso e supervisão de IA/ML em suas instâncias: determinam como e quando implantar recursos de IA/ML por configuração e devem avaliar os casos de uso quanto a requisitos regulatórios, éticos e de negócio.",
    source: "SNAF Module 8 · 8.1 AI Security",
  },
];
