const books = [
  {title:'Manifesto do Partido Comunista',author:'Karl Marx & Friedrich Engels',people:['marx','engels'],year:'1848',genre:'Programa político',description:'Um chamado à organização dos trabalhadores e uma análise das classes e das mudanças históricas.',read:'https://www.marxists.org/portugues/marx/1848/ManifestoDoPartidoComunista/index.htm',pdf:'https://www.marxists.org/portugues/marx/1848/ManifestoDoPartidoComunista/manifesto.pdf',epub:'https://www.marxists.org/portugues/marx/1848/ManifestoDoPartidoComunista/manifesto.epub',excerpt:'A história de todas as sociedades até hoje existentes é a história das lutas de classes. Publicado em 1848, o Manifesto apresenta uma leitura histórica da sociedade e um convite à ação coletiva.'},
  {title:'Salário, preço e lucro',author:'Karl Marx',people:['marx'],year:'1865',genre:'Economia política',description:'Uma exposição concisa sobre salários, lucro e a relação entre trabalho e capital.',read:'https://www.marxists.org/portugues/marx/1865/salario/index.htm',pdf:null,epub:'https://www.marxists.org/portugues/marx/1865/salario/Salario_Preco_Lucro.epub',excerpt:'Marx discute como se formam os salários e os preços e por que a luta por melhores salários segue relevante para os trabalhadores.'},
  {title:'O 18 de Brumário de Luís Bonaparte',author:'Karl Marx',people:['marx'],year:'1852',genre:'História',description:'Uma análise da política francesa e das condições sociais que levaram ao golpe de Luís Bonaparte.',read:'https://www.marxists.org/portugues/marx/1852/brumario/index.htm',pdf:null,epub:null,excerpt:'Nesta análise histórica, Marx acompanha as disputas políticas na França e examina como interesses e classes se articulam em momentos de crise.'},
  {title:'A Guerra Civil em França',author:'Karl Marx',people:['marx'],year:'1871',genre:'História',description:'O relato e a interpretação de Marx sobre a Comuna de Paris de 1871.',read:'https://www.marxists.org/portugues/marx/1871/guerra_civil/index.htm',pdf:'https://www.marxists.org/portugues/tematica/livros/por/pdf/45.pdf',epub:null,excerpt:'Marx reflete sobre a Comuna de Paris, a experiência de autogoverno popular que marcou a história política do século XIX.'},
  {title:'O Capital · Livro I',author:'Karl Marx',people:['marx'],year:'1867',genre:'Economia política',description:'A investigação de Marx sobre a produção capitalista, o trabalho assalariado e a formação do valor.',read:'https://www.marxists.org/portugues/marx/1867/capital/livro1/',pdf:null,epub:null,excerpt:'O Livro I examina o processo de produção do capital, das mercadorias e da mais-valia. Esta edição pode ser lida online; a tradução portuguesa identifica direitos reservados, por isso não há downloads oferecidos aqui.'},
  {title:'A origem da família, da propriedade privada e do Estado',author:'Friedrich Engels',people:['engels'],year:'1884',genre:'Sociedade',description:'Engels investiga a formação histórica das instituições familiares, da propriedade e do Estado.',read:'https://www.marxists.org/portugues/marx/1884/origem/index.htm',pdf:null,epub:'https://www.marxists.org/portugues/marx/1884/origem/Origem_da_Familia_da_Propriedade_Privada_e_do_Estado.epub',excerpt:'A partir de estudos históricos e antropológicos de seu tempo, Engels relaciona transformações na família e na propriedade ao surgimento do Estado.'},
  {title:'Do socialismo utópico ao socialismo científico',author:'Friedrich Engels',people:['engels'],year:'1880',genre:'Filosofia',description:'Uma introdução às diferenças entre as primeiras correntes socialistas e o socialismo científico.',read:'https://www.marxists.org/portugues/marx/1880/socialismo/index.htm',pdf:null,epub:'https://www.gutenberg.org/ebooks/39257.epub.images',excerpt:'Engels apresenta o percurso das ideias socialistas e explica os conceitos de materialismo histórico e luta de classes.'},
  {title:'O Estado e a Revolução',author:'Vladimir Lênin',people:['outros'],year:'1917',genre:'Leninismo',description:'Uma discussão sobre Estado e revolução a partir da leitura que Lênin faz de Marx e Engels.',read:'https://www.marxists.org/portugues/lenin/1917/08/estadoerevolucao/index.htm',pdf:'https://www.marxists.org/portugues/lenin/1917/08/estado-e-a-revolucao.pdf',epub:null,excerpt:'Escrito em 1917, o livro examina a origem e o papel do Estado e discute as tarefas políticas da revolução. Leia também as críticas e o contexto histórico.'},
  {title:'O socialismo e o homem em Cuba',author:'Ernesto Che Guevara',people:['outros'],year:'1965',genre:'Revolução cubana',description:'Carta ensaística de Guevara sobre transformação social, trabalho e formação de uma nova consciência em Cuba.',read:'https://www.marxists.org/portugues/guevara/1965/03/homem_cuba.htm',pdf:'https://www.marxists.org/portugues/guevara/1965/03/90.pdf',epub:null,excerpt:'Guevara reflete sobre a construção do socialismo em Cuba, o papel das pessoas na transformação social e os desafios da nova sociedade.'},
  {title:'Reforma ou Revolução?',author:'Rosa Luxemburgo',people:['outros'],year:'1900',genre:'Estratégia política',description:'Uma intervenção no debate entre reformas sociais e transformação revolucionária.',read:'https://www.marxists.org/portugues/luxemburgo/1900/ref_rev/',pdf:null,epub:null,excerpt:'Luxemburgo discute a relação entre a luta cotidiana por reformas e a mudança estrutural da sociedade, em diálogo crítico com Eduard Bernstein.'},
  {title:'A Revolução Permanente',author:'Leon Trotsky',people:['outros'],year:'1930',genre:'Trotskismo',description:'Exposição da teoria de Trotsky sobre a continuidade e a dimensão internacional das revoluções.',read:'https://www.marxists.org/portugues/trotsky/1930/permanente/index.htm',pdf:'https://www.marxists.org/portugues/trotsky/1930/permanente/revolucao-permanente.pdf',epub:null,excerpt:'Trotsky apresenta uma interpretação própria das tarefas e do desenvolvimento das revoluções em países de desenvolvimento desigual.'},
  {title:'Sobre os Fundamentos do Leninismo',author:'J. V. Stálin',people:['outros'],year:'1924',genre:'Marxismo-leninismo',description:'Uma apresentação do leninismo feita por Stálin, importante para estudar a tradição soviética e seus debates.',read:'https://www.marxists.org/portugues/stalin/1924/leninismo/cap01.htm',pdf:null,epub:null,excerpt:'Stálin descreve o leninismo como desenvolvimento do marxismo no período do imperialismo e das revoluções proletárias. É uma fonte primária situada em seu contexto político.'},
  {title:'Sobre a Contradição',author:'Mao Zedong',people:['outros'],year:'1937',genre:'Maoismo',description:'Ensaio filosófico de Mao sobre contradição, dialética e análise de situações históricas concretas.',read:'https://www.marxists.org/portugues/mao/1937/08/contra.htm',pdf:null,epub:null,excerpt:'Mao examina como contradições se desenvolvem em diferentes processos e propõe distinguir contradições principais e secundárias. Leia como fonte primária de uma tradição marxista específica.'},
  {title:'Socialism: An Economic and Sociological Analysis',author:'Ludwig von Mises',people:['outros'],critical:true,year:'1922',genre:'Crítica ao socialismo',description:'Uma crítica liberal austríaca ao planejamento socialista e ao cálculo econômico, apresentada pelo próprio Mises.',read:'https://mises.org/library/book/socialism-economic-and-sociological-analysis',pdf:'https://cdn.mises.org/files/2026-11/Socialism%20An%20Economic%20and%20Sociological%20Analysis.pdf',epub:'https://cdn.mises.org/Socialism%20An%20Economic%20and%20Sociological%20Analysis_4.epub',excerpt:'Mises desenvolve o argumento de que a ausência de preços de mercado para bens de capital dificulta o cálculo econômico em uma economia socialista. A obra é uma crítica influente e controversa, útil para comparar argumentos.'},
  {title:'Economic Calculation in the Socialist Commonwealth',author:'Ludwig von Mises',people:['outros'],critical:true,year:'1920',genre:'Crítica ao planejamento',description:'Ensaio que apresenta o argumento de Mises sobre cálculo econômico em uma economia socialista.',read:'https://mises.org/library/book/economic-calculation-socialist-commonwealth',pdf:'https://cdn.mises.org/economic_calculation_in_the_socialist_commonwealth.pdf',epub:null,excerpt:'Mises argumenta que sem propriedade privada e preços de mercado para bens de produção, a comparação de custos e usos alternativos se torna impossível. É um texto-chave em um debate com respostas de economistas socialistas.'},
  {title:'The Road to Serfdom',author:'Friedrich A. Hayek',people:['outros'],critical:true,year:'1944',genre:'Crítica ao planejamento',description:'Uma crítica de Hayek ao planejamento econômico centralizado e aos riscos que ele associa à liberdade política.',read:'https://mises.org/library/book/road-serfdom',pdf:'https://cdn.mises.org/Road%20to%20serfdom.pdf',epub:null,excerpt:'Hayek argumenta que o planejamento central pode concentrar poder e ameaçar liberdades. Compare sua tese com respostas socialistas e análises históricas.'},
  {title:'Alton Locke, Tailor and Poet',author:'Charles Kingsley',people:['outros'],year:'1850',genre:'Socialismo cristão',description:'Romance social sobre trabalho e pobreza, escrito por um participante do movimento cristão-social britânico.',read:'https://www.gutenberg.org/ebooks/8374',pdf:null,epub:'https://www.gutenberg.org/ebooks/8374.epub.images',excerpt:'A narrativa acompanha um jovem trabalhador e aborda as condições de vida e trabalho na Inglaterra industrial. A obra permite conhecer uma vertente histórica do socialismo cristão.'},
  {title:'Rerum novarum: sobre a condição dos operários',author:'Papa Leão XIII',people:['outros'],year:'1891',genre:'Doutrina social cristã',description:'Encíclica que responde à questão operária e formula princípios da doutrina social católica.',read:'https://www.vatican.va/content/leo-xiii/pt/encyclicals/documents/hf_l-xiii_enc_15051891_rerum-novarum.html',pdf:null,epub:null,excerpt:'Publicada em 1891, a encíclica trata das condições dos trabalhadores, dos deveres de patrões e empregados e do papel de associações. É uma referência da doutrina social católica, distinta do socialismo marxista.'}
];
const grid = document.querySelector('#book-grid');
let activeFilter = 'todos';
const escapeHtml = s => s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const formatAction = (url, label, title) => url ? `<a href="${url}" target="_blank" rel="noreferrer" aria-label="Abrir ${label} para ${escapeHtml(title)}">↓ ${label}</a>` : `<span class="format-unavailable" title="Este formato não foi localizado para esta edição">${label} indisponível</span>`;
function render(){
  const term = document.querySelector('#search').value.trim().toLocaleLowerCase('pt-BR');
  const shown = books.filter(b => (activeFilter==='todos'||(activeFilter==='criticas'?b.critical:activeFilter==='christian'?b.genre.toLocaleLowerCase('pt-BR').includes('crist'):b.people.includes(activeFilter))) && `${b.title} ${b.author} ${b.genre}`.toLocaleLowerCase('pt-BR').includes(term));
  grid.innerHTML = shown.map(b=>`<article class="book-card"><div class="book-cover" data-genre="${escapeHtml(b.genre)}" role="img" aria-label="Capa ilustrativa de ${escapeHtml(b.title)}"><span class="cover-mark">MARGEM · CADERNOS</span><span class="cover-symbol" aria-hidden="true">${coverSymbol(b.genre)}</span><strong>${escapeHtml(b.title)}</strong><small>${escapeHtml(b.author)} · ${b.year}</small><span class="cover-rule"></span></div><div class="book-info"><div class="book-top"><span class="genre">${escapeHtml(b.genre)} · ${b.year}</span><span class="price">R$ 0,00</span></div><h3>${escapeHtml(b.title)}</h3><span class="book-author">${escapeHtml(b.author)}</span><p>${escapeHtml(b.description)}</p><div class="book-actions">${formatAction(b.epub,'EPUB',b.title)}${formatAction(b.pdf,'PDF',b.title)}<button class="read-btn" data-book="${books.indexOf(b)}">Ler aqui ↗</button></div></div></article>`).join('') || '<p class="empty-state">Nenhuma leitura encontrada. Tente outra busca.</p>';
  grid.querySelectorAll('.read-btn').forEach(btn=>btn.addEventListener('click',()=>openReader(books[Number(btn.dataset.book)])));
}
function coverSymbol(genre){return ({'Programa político':'✦','Economia política':'◉','História':'✺','Sociedade':'⌘','Filosofia':'◇','Leninismo':'☼','Revolução cubana':'★','Estratégia política':'✳','Trotskismo':'↗','Marxismo-leninismo':'✦','Maoismo':'☼','Crítica ao socialismo':'⇄','Crítica ao planejamento':'⇄','Socialismo cristão':'✝','Doutrina social cristã':'✝'})[genre]||'✧'}
function openReader(book){
  document.querySelector('#reader-title').textContent=book.title;
  document.querySelector('#reader-author').textContent=`${book.author} · ${book.year}`;
  document.querySelector('#reader-body').textContent=book.excerpt;
  const link=document.querySelector('#reader-link');link.href=book.read;
  document.querySelector('#reader').showModal();
}
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{activeFilter=btn.dataset.filter;document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x===btn));document.querySelectorAll('.author-card').forEach(x=>{const selected=x.dataset.author===activeFilter; x.classList.toggle('selected',selected);x.setAttribute('aria-pressed',String(selected))});render()}));
document.querySelectorAll('.author-card').forEach(card=>card.addEventListener('click',()=>{const f=card.dataset.author;activeFilter=f;document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x.dataset.filter===f));document.querySelectorAll('.author-card').forEach(x=>{x.classList.toggle('selected',x===card);x.setAttribute('aria-pressed',String(x===card))});render();document.querySelector('#acervo').scrollIntoView({behavior:'smooth'})}));
document.querySelector('#search').addEventListener('input',render);
document.querySelector('.reader-close').addEventListener('click',()=>document.querySelector('#reader').close());
document.querySelector('#reader').addEventListener('click',e=>{if(e.target===e.currentTarget)e.currentTarget.close()});
render();

const routineStoreKey = 'margemRoutine';
const quizQuestions = [
  {question:'Quando o materialismo histórico explica uma mudança social, o que ele observa primeiro?',options:['As ideias de uma pessoa influente, isoladas da sociedade.','As condições de produção e as relações entre grupos sociais.','A natureza humana como algo igual em todas as épocas.','A vontade individual como motor único da história.'],correct:1},
  {question:'Na análise marxista, o que significa luta de classes?',options:['Conflito entre pessoas que têm gostos culturais distintos.','Qualquer competição individual por prestígio.','Disputa entre grupos com posições e interesses diferentes nas relações de produção.','Uma guerra que acontece apenas entre países.'],correct:2},
  {question:'Em termos gerais, o que é mais-valia?',options:['A diferença entre o valor produzido pelo trabalho e o valor pago pela força de trabalho.','O valor total de uma mercadoria no mercado.','Um imposto cobrado pelo Estado sobre os salários.','O dinheiro que sobra depois de pagar as contas pessoais.'],correct:0},
  {question:'Qual é uma ideia central do Manifesto do Partido Comunista?',options:['A história caminha sem conflitos rumo a um equilíbrio permanente.','A política não tem relação com a economia ou a sociedade.','As classes sociais são naturais e não se transformam.','As sociedades mudam por conflitos históricos entre classes com interesses distintos.'],correct:3},
  {question:'Como Marx analisa as formas políticas em obras históricas como O 18 de Brumário?',options:['Tratando decisões de governantes como fatos sem contexto social.','Explicando os acontecimentos apenas por acidentes e acaso.','Relacionando disputas políticas às classes, instituições e condições históricas concretas.','Separando completamente Estado e relações sociais.'],correct:2}
];
const routinePlans = {
  iniciante:{name:'Primeiros passos',tag:'Começando',intro:'Construa uma base com textos curtos e perguntas simples. A meta é criar o hábito, sem correr.',days:[
    ['Leia a apresentação e o começo do texto.','15 min · anote uma ideia que chamou atenção'],['Continue até uma pausa natural.','15 min · destaque uma palavra nova'],['Leia um trecho curto e marque a tese principal.','15 min · escreva uma pergunta'],['Releia suas anotações dos últimos dias.','10 min · explique uma ideia com suas palavras'],['Leia a introdução ou o primeiro capítulo.','15 min · procure uma diferença entre as correntes'],['Avance mais um trecho no seu ritmo.','15 min · conecte a leitura a um exemplo atual'],['Volte ao trecho que mais marcou você.','10 min · registre o que ficou mais claro']
  ]},
  intermediario:{name:'Leitura em contexto',tag:'Em desenvolvimento',intro:'Você já reconhece conceitos centrais. Agora, conecte teoria, história e exemplos concretos.',days:[
    ['Leia a abertura e identifique os conceitos centrais.','20 min · defina dois termos com suas palavras'],['Avance e resuma o argumento em três linhas.','20 min · relacione tese e exemplo'],['Leia com atenção aos argumentos e evidências.','20 min · anote uma tese e uma dúvida'],['Compare suas anotações de dois textos.','15 min · encontre uma conexão e uma diferença'],['Leia a introdução e situe o contexto histórico.','20 min · identifique o período e os atores'],['Continue e observe os grupos em disputa.','20 min · anote quem age e em quais condições'],['Revise as notas e escolha um trecho para reler.','15 min · formule uma pergunta para a próxima semana']
  ]},
  avancado:{name:'Estudo crítico',tag:'Leitor avançado',intro:'Você já domina noções básicas. A rotina propõe leitura atenta, comparação de argumentos e síntese.',days:[
    ['Releia as seções sobre conceitos e argumento.','25 min · reconstrua o encadeamento da tese'],['Leia um capítulo e observe as forças descritas.','25 min · separe descrição e interpretação'],['Leia um texto histórico e situe sua conjuntura.','25 min · registre o contexto'],['Compare duas análises sobre o mesmo tema.','20 min · escreva uma hipótese de leitura'],['Observe as evidências e os limites do texto.','25 min · anote uma questão de método'],['Confronte o texto com outra perspectiva.','25 min · identifique continuidade e diferença'],['Organize suas notas em uma síntese curta.','20 min · liste uma conclusão e duas perguntas']
  ]}
};
const routineRoot = document.querySelector('#routine-app');
let routineAnswers = [];
function todayKey(date = new Date()){
  return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
}
function readRoutine(){
  try{return JSON.parse(localStorage.getItem(routineStoreKey))}catch{return null}
}
function saveRoutine(data){
  try{localStorage.setItem(routineStoreKey,JSON.stringify(data))}catch{}
}
function renderQuiz(step=0){
  const item=quizQuestions[step];
  routineRoot.innerHTML=`<div class="routine-kicker">Quiz de leitura · ${step+1} de ${quizQuestions.length}</div><div class="quiz-progress"><span>SEU PONTO DE PARTIDA</span><div class="quiz-progress-bar"><span style="width:${(step+1)/quizQuestions.length*100}%"></span></div></div><h3 class="quiz-question">${item.question}</h3><div class="quiz-options">${item.options.map((option,i)=>`<button class="quiz-option ${routineAnswers[step]===i?'chosen':''}" data-answer="${i}"><b>${String.fromCharCode(65+i)}</b>${option}</button>`).join('')}</div><div class="quiz-controls"><button class="quiz-back" ${step===0?'disabled':''}>← Voltar</button><button class="quiz-next" ${routineAnswers[step]===undefined?'disabled':''}>${step===quizQuestions.length-1?'Ver minha rotina':'Próxima'} →</button></div><p class="routine-note">É só uma orientação de leitura, não uma prova. Responda pelo que você já conhece.</p>`;
  routineRoot.querySelectorAll('.quiz-option').forEach(btn=>btn.addEventListener('click',()=>{routineAnswers[step]=Number(btn.dataset.answer);renderQuiz(step)}));
  routineRoot.querySelector('.quiz-back').addEventListener('click',()=>{if(step>0)renderQuiz(step-1)});
  routineRoot.querySelector('.quiz-next').addEventListener('click',()=>{
    if(routineAnswers[step]===undefined)return;
    if(step<quizQuestions.length-1)renderQuiz(step+1);
    else{
      const score=routineAnswers.reduce((total,answer,index)=>total+(answer===quizQuestions[index].correct?2:0),0);
      const level=score<=4?'iniciante':score<=7?'intermediario':'avancado';
      saveRoutine({level,started:todayKey(),completed:[]});
      renderRoutine();
    }
  });
}
function streakFor(completed){
  const done=new Set(completed||[]);let streak=0;const cursor=new Date();
  while(done.has(todayKey(cursor))){streak++;cursor.setDate(cursor.getDate()-1)}
  if(!streak){cursor.setDate(cursor.getDate()-1);while(done.has(todayKey(cursor))){streak++;cursor.setDate(cursor.getDate()-1)}}
  return streak;
}
function renderRoutine(){
  const state=readRoutine();
  if(!state||!routinePlans[state.level]){
    routineRoot.innerHTML='<div class="routine-empty"><span class="routine-empty-mark">M.</span><h3>Qual é seu ponto de partida?</h3><p>São cinco perguntas rápidas. No fim, você recebe uma trilha de leitura de sete dias e uma meta diária que pode marcar aqui.</p><button class="routine-start">Fazer o quiz ↗</button></div>';
    routineRoot.querySelector('.routine-start').addEventListener('click',()=>{routineAnswers=[];renderQuiz()});return;
  }
  const plan=routinePlans[state.level];
  const start=new Date(`${state.started}T12:00:00`);const now=new Date();
  const dayCount=Math.max(0,Math.floor((new Date(`${todayKey(now)}T12:00:00`)-start)/86400000));
  const dayIndex=dayCount%plan.days.length;const readingPool=books.filter(book=>!book.critical&&!book.genre.toLowerCase().includes('crist'));const book=readingPool[dayIndex%readingPool.length];const task=plan.days[dayIndex];const current=[book.title,task[0],`${task[1]} · ${book.author}`];
  const done=Array.isArray(state.completed)?state.completed:[];const today=todayKey();const completed=done.includes(today);
  const week=plan.days.map((item,i)=>{const suggested=readingPool[i%readingPool.length];return `<div class="plan-day"><span>DIA ${String(i+1).padStart(2,'0')}</span><div><strong>${suggested.title}</strong><small>${item[0]} · ${item[1]}</small></div></div>`}).join('');
  routineRoot.innerHTML=`<div class="routine-result"><div><span class="level-tag">${plan.tag}</span><h3>${plan.name}</h3><p>${plan.intro}</p><div class="plan-list">${week}</div><button class="routine-reset">Refazer o quiz ↻</button></div><aside class="goal-card"><span class="routine-kicker">SUA META DE HOJE · DIA ${dayIndex+1}</span><h4>${current[0]}</h4><p>${current[1]}</p><div class="goal-meta"><span>${current[2]}</span><span>GRÁTIS</span></div><button class="goal-button ${completed?'completed':''}" aria-pressed="${completed}">${completed?'Meta concluída ✓':'Marcar meta como concluída'}</button><div class="goal-streak"><span>DIAS CONCLUÍDOS EM SEQUÊNCIA</span><strong>${streakFor(done)} ${streakFor(done)===1?'DIA':'DIAS'}</strong></div></aside></div>`;
  routineRoot.querySelector('.routine-reset').addEventListener('click',()=>{routineAnswers=[];renderQuiz()});
  routineRoot.querySelector('.goal-button').addEventListener('click',()=>{
    const updated=new Set(done);if(updated.has(today))updated.delete(today);else updated.add(today);
    saveRoutine({...state,completed:[...updated].sort()});renderRoutine();
  });
}
renderRoutine();

const politicalAxes=[
  ['Economia','A economia deve ter forte planejamento público para reduzir desigualdades.'],['Bem-estar','Serviços essenciais devem ser garantidos universalmente pelo Estado.'],['Propriedade','Cooperativas e propriedade coletiva devem ter papel maior na economia.'],['Democracia','Decisões políticas importantes devem envolver participação cidadã direta.'],['Liberdades civis','Liberdades de expressão e associação devem ser protegidas mesmo em tempos de crise.'],['Autoridade','Manter a ordem social pode justificar limites maiores à contestação pública.'],['Tradição','Instituições e costumes tradicionais merecem ser preservados quando possível.'],['Mudança social','É melhor reformar gradualmente as instituições do que substituí-las rapidamente.'],['Internacionalismo','A cooperação entre países deve ter prioridade sobre a autonomia nacional.'],['Migração e fronteiras','A política deve priorizar fronteiras abertas e circulação de pessoas.'],['Ecologia','Proteger o ambiente deve ter prioridade mesmo quando isso reduz o crescimento econômico.'],['Tecnologia','A inovação tecnológica deve avançar com poucas restrições públicas.']
];
const politicalFamilies=[
  {name:'Social-democracia',vectors:[1,1,.25,.3,.8,.2,.15,.8,.5,.4,.7,.1]},
  {name:'Socialismo democrático',vectors:[1,1,1,.65,.8,.1,.05,.35,.7,.5,.8,.1]},
  {name:'Socialismo libertário',vectors:[.6,.55,.9,1,1,0,0,.2,.75,.8,.75,.2]},
  {name:'Liberalismo',vectors:[.1,.4,.05,.55,.95,.15,.35,.65,.6,.7,.4,.85]},
  {name:'Conservadorismo',vectors:[.25,.3,.05,.25,.55,.75,.95,.7,.2,.15,.25,.3]},
  {name:'Ecologia política',vectors:[.6,.65,.45,.65,.8,.15,.3,.7,.7,.55,1,.25]},
  {name:'Comunismo de Estado',vectors:[.95,.9,.95,.1,.25,.95,.3,.15,.5,.25,.55,.15]}
];
const politicalRoot=document.querySelector('#political-quiz');
let politicalAnswers=Array(politicalAxes.length).fill(null);
let politicalStep=0;
function renderPoliticalQuiz(showResult=false){
  if(showResult){
    const normalized=politicalAnswers.map(value=>value/4);
    const matches=politicalFamilies.map(family=>({name:family.name,score:Math.round((1-Math.sqrt(family.vectors.reduce((sum,v,i)=>sum+(v-normalized[i])**2,0)/family.vectors.length))*100)})).sort((a,b)=>b.score-a.score);
    politicalRoot.innerHTML=`<div class="political-result"><span class="level-tag">SEU MAPA · APROXIMAÇÃO</span><h3>Alguns pontos de contato</h3><p>Com base nessas respostas, estas tradições ficaram mais próximas das suas posições. O número mede semelhança aproximada com os vetores deste questionário.</p><div class="family-results">${matches.slice(0,4).map(item=>`<div class="family-result"><div><strong>${item.name}</strong><span>${item.score}%</span></div><div class="axis-track"><i style="width:${item.score}%"></i></div></div>`).join('')}</div><h4>Suas respostas por eixo</h4><div class="axis-results">${politicalAxes.map(([name],i)=>`<div class="axis-result"><span>${name}</span><div class="axis-track"><i style="width:${politicalAnswers[i]*25}%"></i></div><b>${['Discordo','Discordo em parte','Neutro','Concordo em parte','Concordo'][politicalAnswers[i]]}</b></div>`).join('')}</div><button class="political-restart">Refazer o mapa ↻</button></div>`;
    politicalRoot.querySelector('.political-restart').addEventListener('click',()=>{politicalAnswers=Array(12).fill(null);politicalStep=0;renderPoliticalQuiz()});return;
  }
  const [axis,statement]=politicalAxes[politicalStep];
  politicalRoot.innerHTML=`<div class="routine-kicker">EIXO ${String(politicalStep+1).padStart(2,'0')} · ${axis.toUpperCase()}</div><div class="quiz-progress"><span>${politicalStep+1} DE 12</span><div class="quiz-progress-bar"><span style="width:${(politicalStep+1)/12*100}%"></span></div></div><h3 class="quiz-question">${statement}</h3><div class="political-scale">${['Discordo','Discordo em parte','Neutro','Concordo em parte','Concordo'].map((label,i)=>`<button class="political-choice ${politicalAnswers[politicalStep]===i?'chosen':''}" data-value="${i}">${label}</button>`).join('')}</div><div class="quiz-controls"><button class="political-back" ${politicalStep===0?'disabled':''}>← Voltar</button><button class="political-next" ${politicalAnswers[politicalStep]===null?'disabled':''}>${politicalStep===11?'Ver resultado':'Próximo'} →</button></div>`;
  politicalRoot.querySelectorAll('.political-choice').forEach(button=>button.addEventListener('click',()=>{politicalAnswers[politicalStep]=Number(button.dataset.value);renderPoliticalQuiz()}));
  politicalRoot.querySelector('.political-back').addEventListener('click',()=>{if(politicalStep>0){politicalStep--;renderPoliticalQuiz()}});
  politicalRoot.querySelector('.political-next').addEventListener('click',()=>{if(politicalAnswers[politicalStep]===null)return;if(politicalStep===11)renderPoliticalQuiz(true);else{politicalStep++;renderPoliticalQuiz()}});
}
renderPoliticalQuiz();

const currents = {
  marxismo:{title:'Marxismo',subtitle:'Uma tradição de crítica social e análise histórica.',body:'Marxismo é o nome dado a um conjunto de ideias desenvolvidas a partir dos trabalhos de Karl Marx e Friedrich Engels e das tradições que os interpretaram. Entre seus temas estão as classes sociais, o trabalho, as formas de produção, o Estado e as mudanças históricas. Marxistas discordam sobre estratégia, democracia, economia e o significado dos próprios textos.',reading:'Manifesto do Partido Comunista',url:'https://www.marxists.org/portugues/marx/1848/ManifestoDoPartidoComunista/index.htm'},
  leninismo:{title:'Leninismo',subtitle:'Uma interpretação revolucionária desenvolvida por Lênin.',body:'O leninismo destaca a organização política, a análise do imperialismo e o debate sobre Estado e revolução. Lênin formulou essas ideias em meio às condições do Império Russo e às disputas do movimento socialista do início do século XX. Depois de 1917, diferentes correntes passaram a reivindicar ou contestar esse legado.',reading:'O Estado e a Revolução',url:'https://www.marxists.org/portugues/lenin/1917/08/estadoerevolucao/index.htm'},
  trotskismo:{title:'Trotskismo',subtitle:'Uma corrente associada às ideias de Leon Trotsky.',body:'O trotskismo reúne tradições que se inspiram nas críticas de Trotsky à burocratização soviética, na teoria da revolução permanente e na defesa de uma revolução internacional. Grupos trotskistas têm diferenças entre si; o termo cobre movimentos políticos diversos, não uma organização única.',reading:'A Revolução Permanente',url:'https://www.marxists.org/portugues/trotsky/1930/permanente/index.htm'},
  stalinismo:{title:'Stalinismo',subtitle:'Termo disputado para políticas e formas de poder da era Stalin.',body:'“Stalinismo” é usado por críticos e historiadores para descrever políticas, práticas de governo e uma tradição política associadas a Josef Stalin na União Soviética. A palavra é controversa: alguns defensores se identificam como marxistas-leninistas e rejeitam o rótulo. Para estudar o tema, compare fontes oficiais, críticas, arquivos e relatos históricos.',reading:'Sobre os Fundamentos do Leninismo',url:'https://www.marxists.org/portugues/stalin/1924/leninismo/cap01.htm'},
  maoismo:{title:'Maoismo',subtitle:'Uma tradição revolucionária desenvolvida na China do século XX.',body:'O maoismo parte da experiência revolucionária chinesa e dos escritos de Mao Zedong. Seus temas incluem a mobilização camponesa, a guerra prolongada, a contradição e campanhas de transformação social. A aplicação dessas ideias e o legado político de Mao são intensamente debatidos por apoiadores, críticos e historiadores.',reading:'Sobre a Contradição',url:'https://www.marxists.org/portugues/mao/1937/08/contra.htm'},
  conselhismo:{title:'Comunismo de conselhos',subtitle:'Autogestão dos trabalhadores e crítica à centralização partidária.',body:'O comunismo de conselhos enfatiza conselhos de trabalhadores como órgãos de decisão e costuma criticar partidos que governam em nome da classe trabalhadora. Desenvolveu-se em debates sobre as revoluções europeias do começo do século XX e não é sinônimo de todas as formas de socialismo libertário.',reading:'Os Conselhos Operários',url:'https://www.marxists.org/portugues/pannekoe/1936/mes/conselhos.htm'}
};
function renderCurrent(key){
  const item=currents[key];
  document.querySelectorAll('.topic-tab').forEach(tab=>{const selected=tab.dataset.current===key;tab.classList.toggle('active',selected);tab.setAttribute('aria-selected',String(selected))});
  document.querySelector('#current-content').innerHTML=`<span class="topic-number">GUIA RÁPIDO · ${key.toUpperCase()}</span><h3>${item.title}</h3><h4>${item.subtitle}</h4><p>${item.body}</p><a class="text-link" href="${item.url}" target="_blank" rel="noreferrer">Leitura de entrada: ${item.reading} ↗</a>`;
}
document.querySelectorAll('.topic-tab').forEach(tab=>tab.addEventListener('click',()=>renderCurrent(tab.dataset.current)));
renderCurrent('marxismo');
const christianGrid=document.querySelector('.christian-grid');
document.querySelectorAll('[data-christian-tab]').forEach(tab=>tab.addEventListener('click',()=>{
  const readings=tab.dataset.christianTab==='readings';
  christianGrid.classList.toggle('reading-view',readings);christianGrid.classList.toggle('intro-view',!readings);
  document.querySelectorAll('[data-christian-tab]').forEach(item=>{const selected=item===tab;item.classList.toggle('active',selected);item.setAttribute('aria-selected',String(selected))});
}));

const historyGuides=[
  {date:'1871',title:'Comuna de Paris',summary:'Em março de 1871, uma insurreição popular estabeleceu um governo municipal autônomo em Paris. A Comuna durou cerca de dois meses, até ser derrotada pelas forças do governo francês. Marx a analisou como uma experiência política decisiva; outros autores a interpretaram de maneiras diferentes.',question:'Como guerra, autogoverno e conflito de classes aparecem nas fontes?',reading:'A guerra civil na França · Karl Marx',url:'https://www.marxists.org/portugues/marx/1871/guerra_civil/index.htm',tone:'ANTES DE 1917'},
  {date:'1917',title:'Revolução Russa e Outubro',summary:'A queda do czar em fevereiro abriu um período de governo provisório e disputa política. Em outubro, os bolcheviques tomaram o poder em Petrogrado com apoio de setores dos sovietes. A revolução e a guerra civil que se seguiu mudaram o país e influenciaram movimentos no mundo todo.',question:'Quais grupos disputaram o poder entre fevereiro e outubro?',reading:'O Outubro Vermelho de 1917 · guia histórico',url:'https://www.marxists.org/portugues/tematica/livros/abc-marxismo/a07.htm',tone:'RÚSSIA · 1917'},
  {date:'1953—1959',title:'Revolução Cubana',summary:'A luta contra a ditadura de Fulgencio Batista culminou na vitória dos revolucionários em janeiro de 1959. O processo reuniu diferentes grupos e passou por mudanças políticas profundas; depois, o governo declarou seu caráter socialista. As interpretações sobre suas conquistas, custos e legado seguem em debate.',question:'Como a revolução mudou de uma coalizão contra Batista para um projeto socialista?',reading:'O socialismo e o homem em Cuba · Che Guevara',url:'https://www.marxists.org/portugues/guevara/1965/03/homem_cuba.htm',tone:'CUBA · 1953—1959'},
  {date:'1949',title:'Revolução Chinesa',summary:'Após décadas de guerra e conflito entre forças nacionalistas e comunistas, a República Popular da China foi proclamada em outubro de 1949. A vitória comunista foi marcada pela guerra civil, pela ocupação japonesa e pela mobilização camponesa. O percurso posterior do país não foi linear e incluiu campanhas de enorme impacto social.',question:'Que papel tiveram a guerra, o campesinato e a organização política?',reading:'Sobre a Contradição · Mao Zedong',url:'https://www.marxists.org/portugues/mao/1937/08/contra.htm',tone:'CHINA · 1949'}
];
document.querySelector('#history-grid').innerHTML=historyGuides.map((item,i)=>`<article class="history-card"><div class="history-card-top"><span>${item.tone}</span><span>${String(i+1).padStart(2,'0')}</span></div><span class="history-date">${item.date}</span><h3>${item.title}</h3><p>${item.summary}</p><div class="history-question"><b>PERGUNTA PARA INVESTIGAR</b><span>${item.question}</span></div><a class="text-link" href="${item.url}" target="_blank" rel="noreferrer">${item.reading} ↗</a></article>`).join('');

const leninModel=document.querySelector('#lenin-model');
leninModel.addEventListener('load',()=>{
  for(const material of leninModel.model.materials){
    const pbr=material.pbrMetallicRoughness;
    pbr.setBaseColorFactor([0.72,0.49,0.27,1]);
    pbr.setMetallicFactor(0.62);
    pbr.setRoughnessFactor(0.38);
  }
});
let cameraUpdatePending=false;
let lastPointer={x:window.innerWidth/2,y:window.innerHeight/2};
window.addEventListener('pointermove',event=>{
  if(event.pointerType==='touch')return;
  lastPointer={x:event.clientX,y:event.clientY};
  if(cameraUpdatePending)return;
  cameraUpdatePending=true;
  requestAnimationFrame(()=>{
    const x=Math.max(-1,Math.min(1,(lastPointer.x/window.innerWidth-.5)*2));
    const y=Math.max(-1,Math.min(1,(lastPointer.y/window.innerHeight-.5)*2));
    leninModel.setAttribute('camera-orbit',`${90+x*35}deg ${75-y*7}deg 120%`);
    cameraUpdatePending=false;
  });
},{passive:true});

const donationPop=document.querySelector('#donation-pop');
const donationClose=donationPop.querySelector('.donation-close');
try{
  donationPop.hidden=sessionStorage.getItem('margem-donation-dismissed-v2')==='yes';
}catch{}
donationClose.addEventListener('click',()=>{
  donationPop.hidden=true;
  try{sessionStorage.setItem('margem-donation-dismissed-v2','yes')}catch{}
});
