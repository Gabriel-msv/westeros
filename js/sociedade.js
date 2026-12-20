/* ============================================================================
 * js/sociedade.js — camada de dados sociais das localidades.
 * Carrega depois de mapa.js e reino.js. Não substitui NPCs, comércio ou saves:
 * associa os personagens e as casas existentes a uma estrutura social comum.
 * ========================================================================== */
(function(){
  'use strict';

  const profiles = [
    {name:'Porto Real',urban:'misto-denso',districts:['Colina de Aegon','Baixada das Pulgas','Distrito mercantil','Cais'],port:'comercial-grande',economy:['comercio','administracao','artesanato','porto'],roles:['mercador','artesao','trabalhador','guarda','nobre','religioso'],mix:['residencia','residencia','residencia','loja','oficina','armazem','servico']},
    {name:'Pedra do Dragão',urban:'escalonado-fortificado',districts:['Castelo','Alojamentos','Cais rochoso'],port:'militar-pequeno',economy:['militar','pesca','administracao'],roles:['guarda','soldado','servidor','pescador'],mix:['residencia','residencia','alojamento','armazem','servico']},
    {name:'Descendente',urban:'organico-costeiro',districts:['Núcleo residencial','Mercado local'],port:'pequeno-condicional',economy:['pesca','agricultura','comercio-local'],roles:['pescador','agricultor','mercador','artesao'],mix:['residencia','residencia','residencia','loja','oficina']},
    {name:'Winterfell',urban:'nucleo-fortificado-organizado',districts:['Castelo','Pátio de serviço','Aldeia de Winterfell','Oficinas'],port:null,economy:['administracao','militar','artesanato','agricultura'],roles:['servidor','guarda','ferreiro','carpinteiro','agricultor','mercador'],mix:['residencia','residencia','alojamento','oficina','servico','residencia']},
    {name:'Porto Branco',urban:'comercial-linear',districts:['Porto','Mercado de pescado','Residencial','Estaleiros'],port:'comercial-pesqueiro',economy:['porto','pesca','comercio','construcao-naval'],roles:['pescador','marinheiro','mercador','carpinteiro','barqueiro'],mix:['residencia','residencia','loja','oficina','armazem','servico']},
    {name:'Forte do Pavor',urban:'disperso-militar',districts:['Fortaleza','Alojamentos','Pátio'],port:null,economy:['militar','administracao'],roles:['guarda','soldado','servidor'],mix:['alojamento','residencia','armazem','servico']},
    {name:'Fosso Cailin',urban:'linear-pantanoso',districts:['Torres','Passagens elevadas','Alojamentos'],port:'fluvial-condicional',economy:['militar','controle-de-rota'],roles:['guarda','soldado','barqueiro','servidor'],mix:['alojamento','residencia','armazem','servico']},
    {name:'Muralha / Castle Black',urban:'militar-funcional',districts:['Portão','Pátio de treinamento','Alojamentos','Armazéns'],port:null,economy:['militar','suprimentos'],roles:['guarda','soldado','ferreiro','intendente','meistre'],mix:['alojamento','alojamento','oficina','armazem','servico']},
    {name:'Vilavelha / Torralta',urban:'planejado-comercial',districts:['Cidadela','Porto','Mercados','Templos','Residencial'],port:'comercial-grande',economy:['comercio','conhecimento','religiao','porto','artesanato'],roles:['estudioso','religioso','mercador','artesao','marinheiro'],mix:['residencia','loja','oficina','armazem','servico','residencia']},
    {name:'Jardim de Cima',urban:'planejado-jardins',districts:['Castelo','Jardins','Serviços','Residencial'],port:null,economy:['agricultura','administracao','comercio'],roles:['nobre','jardineiro','agricultor','servidor','mercador'],mix:['residencia','residencia','servico','loja','alojamento']},
    {name:'Monte Chifre',urban:'fortificado-rural',districts:['Castelo','Pátio','Aldeia','Campos'],port:null,economy:['agricultura','militar','artesanato'],roles:['soldado','agricultor','ferreiro','carpinteiro'],mix:['residencia','residencia','oficina','alojamento','armazem']},
    {name:'Rochedo Casterly',urban:'vertical-fortificado',districts:['Rochedo','Castelo','Alojamentos','Armazéns'],port:null,economy:['mineracao','administracao','militar'],roles:['nobre','guarda','mineiro','servidor','mercador'],mix:['residencia','alojamento','armazem','servico','oficina']},
    {name:'Lannisporto',urban:'comercial-organizado',districts:['Porto','Mercado','Residencial','Armazéns'],port:'comercial-grande',economy:['comercio','porto','artesanato','construcao-naval'],roles:['mercador','marinheiro','artesao','pescador','carregador'],mix:['residencia','loja','loja','oficina','armazem','servico']},
    {name:'Dente de Ouro',urban:'passagem-fortificada',districts:['Fortaleza','Portão','Alojamentos'],port:null,economy:['militar','pedagio','comercio-de-rota'],roles:['guarda','soldado','mercador','estalajadeiro'],mix:['alojamento','residencia','loja','armazem','servico']},
    {name:'Ninho das Águias',urban:'vertical-isolado',districts:['Castelo elevado','Pátios','Alojamentos'],port:null,economy:['administracao','militar','abastecimento'],roles:['nobre','guarda','servidor','meistre'],mix:['residencia','alojamento','servico','armazem']},
    {name:'Porta da Lua',urban:'defensivo-montanhoso',districts:['Portão','Pátio militar','Alojamentos'],port:null,economy:['militar','controle-de-acesso'],roles:['guarda','soldado','estalajadeiro','mercador'],mix:['alojamento','residencia','loja','servico']},
    {name:'Vila Gulltown',urban:'portuario-planejado',districts:['Porto','Mercado','Residencial','Armazéns'],port:'comercial',economy:['comercio','porto','pesca','artesanato'],roles:['mercador','marinheiro','pescador','artesao','barqueiro'],mix:['residencia','loja','loja','oficina','armazem','servico']},
    {name:'Correntexa',urban:'ribeirinho-fortificado',districts:['Castelo','Cais fluvial','Mercado','Residencial'],port:'fluvial',economy:['rio','agricultura','comercio','militar'],roles:['barqueiro','pescador','mercador','soldado','agricultor'],mix:['residencia','loja','oficina','armazem','servico']},
    {name:'Harrenhal',urban:'ruina-dispersa',districts:['Castelo em ruínas','Áreas habitáveis','Acampamentos'],port:null,economy:['sobrevivencia','servicos-limitados'],roles:['trabalhador','guarda','viajante','artesao'],mix:['ruina','residencia','alojamento','armazem']},
    {name:'As Gêmeas',urban:'linear-ponte-fortificada',districts:['Torres gêmeas','Ponte','Pátios','Hospedagem'],port:'fluvial-condicional',economy:['pedagio','comercio-de-rota','militar'],roles:['guarda','soldado','mercador','estalajadeiro','barqueiro'],mix:['alojamento','loja','residencia','armazem','servico']},
    {name:'Poço da Donzela',urban:'organico-ribeirinho',districts:['Núcleo residencial','Mercado','Cais'],port:'fluvial-pequeno',economy:['rio','pesca','comercio-local','agricultura'],roles:['pescador','agricultor','mercador','barqueiro','artesao'],mix:['residencia','residencia','loja','oficina','servico']},
    {name:'Ponta da Tempestade',urban:'fortificado-costeiro',districts:['Castelo','Pátio militar','Alojamentos','Cais'],port:'militar-condicional',economy:['militar','pesca','administracao'],roles:['guarda','soldado','marinheiro','pescador','servidor'],mix:['alojamento','residencia','armazem','oficina','servico']},
    {name:'Ninho do Corvo',urban:'fortificado-irregular',districts:['Fortaleza','Aldeia','Pátio','Armazéns'],port:null,economy:['militar','agricultura','comercio-local'],roles:['guarda','soldado','agricultor','mercador','artesao'],mix:['residencia','alojamento','loja','oficina','armazem']},
    {name:'Lance do Sol / Cidade da Sombra',urban:'organico-desertico',districts:['Palácio','Mercado sombreado','Residencial','Jardins'],port:'costeiro-condicional',economy:['comercio','artesanato','agricultura-irrigada','administracao'],roles:['mercador','artesao','nobre','servidor','agricultor'],mix:['residencia','loja','oficina','servico','residencia']},
    {name:'Jardins da Água',urban:'palaciano-ajardinado',districts:['Palácio','Jardins','Alojamentos','Serviços'],port:null,economy:['administracao','agricultura-irrigada','servicos'],roles:['nobre','jardineiro','servidor','guarda'],mix:['residencia','residencia','servico','alojamento']},
    {name:'Tombastelo',urban:'fortificado-desertico',districts:['Castelo','Pátio','Aldeia','Cisternas'],port:null,economy:['militar','comercio-de-rota','agricultura-seca'],roles:['guarda','soldado','mercador','artesao','agricultor'],mix:['residencia','alojamento','loja','oficina','armazem']},
    {name:'Pyke',urban:'vertical-rochoso',districts:['Rochedos habitados','Pontes','Desembarques','Fortaleza'],port:'desembarque-rochoso',economy:['pesca','navegacao','saque','militar'],roles:['marinheiro','pescador','guerreiro','barqueiro','artesao'],mix:['residencia','alojamento','armazem','oficina','servico']},
    {name:'Ancoradouro Duro',urban:'posto-remoto',districts:['Ruínas','Abrigos','Paliçada'],port:null,economy:['sobrevivencia','expedicao'],roles:['patrulheiro','viajante','caçador'],mix:['ruina','alojamento','armazem']},
    {name:'Seagard',urban:'costeiro-fortificado',districts:['Castelo','Porto pesqueiro','Mercado','Residencial'],port:'pesqueiro-militar',economy:['pesca','porto','militar','comercio'],roles:['pescador','marinheiro','guarda','mercador','barqueiro'],mix:['residencia','loja','oficina','armazem','alojamento']},
    {name:'Última Lareira',urban:'aldeia-nortenha-dispersa',districts:['Salão','Casas','Estábulos','Armazéns'],port:null,economy:['criação','agricultura-fria','abastecimento'],roles:['criador','agricultor','carpinteiro','estalajadeiro'],mix:['residencia','residencia','alojamento','armazem','oficina']},
    {name:'Karhold',urban:'fortificado-nortenho',districts:['Castelo','Alojamentos','Aldeia','Armazéns'],port:null,economy:['militar','criação','agricultura-fria'],roles:['guarda','soldado','criador','agricultor','ferreiro'],mix:['residencia','alojamento','oficina','armazem','servico']},
    {name:'Ponte Amarga',urban:'linear-estrada',districts:['Ponte','Hospedagem','Mercado de rota','Residencial'],port:'fluvial-condicional',economy:['comercio-de-rota','pedagio','agricultura'],roles:['mercador','estalajadeiro','guarda','barqueiro','agricultor'],mix:['residencia','loja','servico','alojamento','armazem']},
    {name:'Yronwood',urban:'fortificado-desertico',districts:['Castelo','Cisternas','Mercado','Alojamentos'],port:null,economy:['militar','comercio-de-rota','agricultura-seca'],roles:['guarda','mercador','artesao','agricultor','servidor'],mix:['residencia','loja','oficina','alojamento','armazem']}
  ];

  const roleBusiness = {f:'oficina',m:'loja',e:'estalagem',pr:'santuario',h:'estabulo',bt:'cais',lord:'residencia-nobre',gate:'guarita'};
  const roleSchedule = {
    f:{work:[8,18],rest:[19,7]},m:{work:[7,20],rest:[21,6]},
    e:{work:[6,24],rest:[1,5]},pr:{work:[7,19],rest:[21,6]},
    h:{work:[7,18],rest:[20,6]},bt:{work:[6,20],rest:[21,5]},
    lord:{work:[9,17],rest:[22,6]},gate:{work:[0,24],rest:[0,24]}
  };
  const hash = (a,b=0)=>{let h=2166136261;for(const c of String(a))h=Math.imul(h^c.charCodeAt(0),16777619);return (h>>>0)+b};
  const choose = (items,seed)=>items[hash(seed)%items.length];
  const profilesByName = new Map(profiles.map(p=>[p.name,p]));

  function initialize(){
    if(!Array.isArray(window.TW)||!Array.isArray(window.NP))return false;
    window.TW.forEach((town,index)=>{
      const profile=profiles[index];
      if(!profile||town.n!==profile.name){
        console.warn('[Sociedade] Perfil não associado; índice/nome divergente:',index,town.n);
        return;
      }
      town.socialProfile=profile;
      town.socialBuildings=town.socialBuildings||[];
      // A consulta ao tile central inicializa a planta e a lista determinística de casas.
      try{window.tile(town.x,town.y)}catch(error){console.warn('[Sociedade] Não foi possível inicializar casas de',town.n,error)}
      const sites=Array.isArray(town.houseSites)?town.houseSites:[];
      town.socialBuildings=sites.map(([dx,dy],siteIndex)=>{
        const type=choose(profile.mix,town.i+':'+siteIndex);
        const id='house:'+town.i+':'+siteIndex;
        const kind=['residencia','residencia-nobre','alojamento'].includes(type)?'residencial':
          ['loja','oficina','estalagem','santuario','cais'].includes(type)?'comercial-servico':
          type==='ruina'?'abandonado':'apoio';
        return{id,type,kind,x:town.x+dx,y:town.y+dy,ownerNpcId:null,residents:[],interiorType:type,status:type==='ruina'?'abandonado':'ativo'};
      });
    });

    window.NP.forEach((npc,index)=>{
      const town=window.TW[npc.ti];
      if(!town)return;
      const profile=town.socialProfile;
      npc.id=npc.id||('npc:'+npc.ti+':'+(npc.key||npc.k+':'+index));
      npc.occupation=npc.occupation||npc.k;
      npc.businessType=roleBusiness[npc.k]||null;
      npc.schedule=npc.schedule||roleSchedule[npc.k]||{work:[8,18],rest:[20,6]};
      const buildings=town.socialBuildings||[];
      const home=buildings.filter(b=>b.kind==='residencial');
      const workplace=buildings.filter(b=>b.type===npc.businessType);
      const selectedHome=home.length?choose(home,npc.id):null;
      const selectedWork=workplace.length?workplace.reduce((best,b)=>!best||Math.hypot(b.x-npc.x,b.y-npc.y)<Math.hypot(best.x-npc.x,best.y-npc.y)?b:best,null):null;
      npc.residenceId=selectedHome?.id||null;
      npc.workplaceId=selectedWork?.id||null;
      if(selectedHome&&!selectedHome.residents.includes(npc.id))selectedHome.residents.push(npc.id);
      if(selectedWork){selectedWork.ownerNpcId=selectedWork.ownerNpcId||npc.id;npc.workplace={x:selectedWork.x,y:selectedWork.y}}
      else if(npc.businessType){npc.workplace={x:npc.x,y:npc.y};npc.businessId='business:'+npc.ti+':'+npc.k}
      if(profile&&!profile.roles.includes(npc.k))npc.socialOutlier=true;
    });
    window.SOCIEDADE={profiles,profilesByName,roleBusiness,roleSchedule,version:1,ready:true};
    window.dispatchEvent(new CustomEvent('westeros:sociedade-ready',{detail:{towns:window.TW.length,npcs:window.NP.length}}));
    return true;
  }

  if(!initialize())window.addEventListener('load',initialize,{once:true});
  window.SOCIEDADE={profiles,profilesByName,roleBusiness,roleSchedule,version:1,ready:false,initialize};
})();