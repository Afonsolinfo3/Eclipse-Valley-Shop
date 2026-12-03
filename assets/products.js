/* =========================================================
   CATÁLOGO ECLIPSE VALLEY
   Para adicionar/editar um produto, mexa só aqui.
   price = valor exibido | link = link de pagamento PagSeguro
   page  = página de detalhes do produto
   ========================================================= */

window.EV_CATEGORIES = [
  { id: 'vips',    label: 'VIPs',     icon: 'crown' },
  { id: 'extras',  label: 'Extras',   icon: 'bolt' },
  { id: 'mansoes', label: 'Imóveis',  icon: 'home' },
  { id: 'carros',  label: 'Veículos', icon: 'car' }
];

window.EV_PRODUCTS = [
  {
    id: 'acesso', page: 'acesso.html', category: 'vips', badge: 'VIP', tag: 'Lançamento',
    name: 'Acesso Antecipado', price: '49,90', link: 'https://pag.ae/81MT4gH4p',
    img: 'img/antecipado.webp', fit: 'contain',
    short: 'Seja o primeiro de todos a viver uma experiência ÚNICA!',
    desc: 'Seja o primeiro de todos a viver uma experiência única dentro da Eclipse Valley.',
    features: ['Entrada antecipada na cidade', 'Vantagem econômica inicial', 'Cargo especial no Discord', 'Recompensas VIP', 'Menos concorrência', 'Experiência premium']
  },
  {
    id: 'vip-lua', page: 'vip-lua.html', category: 'vips', badge: 'VIP', tier: 'lua', tag: 'Entrada',
    name: 'VIP Lua', price: '9,90', link: '',
    img: 'img/vip-lua.webp', fit: 'contain',
    short: 'O VIP de entrada para começar com vantagem.',
    desc: 'O jeito mais barato de ter VIP na Eclipse Valley: salário extra e as facilidades do dia a dia por 30 dias.',
    features: ['30 dias de VIP', 'Salário VIP de $3.000 a cada 40 min online', 'Sem taxa para retirar veículo da garagem', 'Transferir veículo para outro jogador', '/roupas em qualquer lugar', 'Rota de caminhoneiro a cada 6h (normal: 24h)']
  },
  {
    id: 'vip-bronze', page: 'vip-bronze.html', category: 'vips', badge: 'VIP', tier: 'bronze',
    name: 'VIP Bronze', price: '19,90', link: 'https://pag.ae/81MyTzFcM',
    img: 'img/vip-bronze.webp', fit: 'contain',
    short: 'VIP básico para iniciar sua jornada premium.',
    desc: 'VIP básico para iniciar sua jornada premium dentro da Eclipse Valley.',
    features: ['30 dias de VIP', 'Salário VIP de $5.500 a cada 40 min online', 'Sem taxa para retirar veículo da garagem', 'Transferir veículo para outro jogador', '/roupas em qualquer lugar', 'Rota de caminhoneiro a cada 6h (normal: 24h)']
  },
  {
    id: 'vip-prata', page: 'vip-prata.html', category: 'vips', badge: 'VIP', tier: 'prata',
    name: 'VIP Prata', price: '34,90', link: '',
    img: 'img/vip-prata.webp', fit: 'contain',
    short: 'Mais salário, mais vaga e placa personalizada.',
    desc: 'Tudo do Bronze com salário maior, uma vaga extra na garagem e placa personalizada.',
    features: ['30 dias de VIP', 'Salário VIP de $7.500 a cada 40 min online', 'Tudo do VIP Bronze', '+1 vaga na garagem', '+1 placa personalizada']
  },
  {
    id: 'vip-gold', page: 'vip-gold.html', category: 'vips', badge: 'VIP', tier: 'gold', tag: 'Mais vendido',
    name: 'VIP Ouro', price: '49,90', link: 'https://pag.ae/81My_FyS6',
    img: 'img/vip-ouro.webp', fit: 'contain',
    short: 'Benefícios premium e recompensas exclusivas.',
    desc: 'Benefícios premium e recompensas exclusivas para elevar sua experiência dentro da Eclipse Valley.',
    features: ['30 dias de VIP', 'Salário VIP de $9.500 a cada 40 min online', 'Tudo do VIP Prata', '+2 vagas na garagem', '+2 placas personalizadas', '1 chip, 1 mochila de couro e 50 gemas']
  },
  {
    id: 'vip-piloto', page: 'vip-piloto.html', category: 'vips', badge: 'VIP', tier: 'piloto',
    name: 'VIP Piloto', price: '69,90', link: '',
    img: 'img/vip-piloto.webp', fit: 'contain',
    short: 'Para quem vive acelerando: VIP + carro VIP.',
    desc: 'VIP nível Prata com gemas para escolher um carro VIP na loja da cidade, mais vagas, placas, kits de reparo e nitro.',
    features: ['30 dias de VIP (nível Prata)', 'Salário VIP de $7.500 a cada 40 min online', '250 gemas para escolher 1 carro VIP na /loja', '+2 vagas na garagem', '+2 placas personalizadas', '5 kits de reparo e 3 nitros']
  },
  {
    id: 'vip-empresario', page: 'vip-empresario.html', category: 'vips', badge: 'VIP', tier: 'empresario',
    name: 'VIP Empresário', price: '79,90', link: '',
    img: 'img/vip-empresario.webp', fit: 'contain',
    short: 'Para quem quer crescer nos negócios da cidade.',
    desc: 'VIP nível Ouro com personagem extra, troca de nome e espaço na garagem para quem leva o RP a sério.',
    features: ['30 dias de VIP (nível Ouro)', 'Salário VIP de $9.500 a cada 40 min online', '+1 personagem na conta', '1 troca de nome', '+2 vagas na garagem e +2 placas', '1 chip e 1 mochila de couro']
  },
  {
    id: 'vip-eclipse', page: 'vip-eclipse.html', category: 'vips', badge: 'VIP', tier: 'eclipse', tag: 'Mais completo',
    name: 'VIP Eclipse', price: '99,90', link: 'https://pag.ae/81Mz1G_G6',
    img: 'img/vip-eclipse.webp', fit: 'contain',
    short: 'O VIP mais alto da Eclipse Valley.',
    desc: 'O VIP mais completo da Eclipse Valley, com o maior salário da cidade e acesso aos melhores benefícios.',
    features: ['30 dias de VIP', 'Maior salário VIP: $15.000 a cada 40 min online', 'Tudo do VIP Ouro', '250 gemas para escolher 1 carro VIP na /loja + 100 gemas de bônus', '+3 vagas na garagem e +3 placas', '1 chip e 1 mochila de couro']
  },
  {
    id: 'org', page: 'org.html', category: 'extras', badge: 'ORG',
    name: 'Criar Organização', price: '149,90', link: 'https://pag.ae/81MT4LoYK',
    img: 'img/org.webp',
    short: 'Crie sua própria organização dentro da cidade.',
    desc: 'Crie sua própria organização dentro da cidade e domine a Eclipse Valley com sua equipe.',
    features: ['Organização personalizada', 'Nome exclusivo para sua facção', 'Sistema exclusivo liberado', 'Benefícios especiais dentro da cidade']
  },
  {
    id: 'coins', page: 'coins.html', category: 'extras', badge: 'COINS',
    name: '60 Coins', price: '59,90', link: 'https://pag.ae/81MT53-M4',
    img: 'img/coins.webp', fit: 'contain',
    short: 'Pacote de moedas premium para usar na cidade.',
    desc: 'Pacote de moedas premium para utilizar dentro da Eclipse Valley e desbloquear conteúdos exclusivos.',
    features: ['60 moedas premium', 'Itens exclusivos na cidade', 'Compra rápida e segura', 'Entrega semi-automática']
  },
  {
    id: 'cirurgia', page: 'cirurgia.html', category: 'extras', badge: 'ITEM',
    name: 'Cirurgia', price: '24,90', link: 'https://pag.ae/81MT5iSsK',
    img: 'img/cirurgia.webp', fit: 'contain',
    short: 'Altere a aparência do seu personagem.',
    desc: 'Item exclusivo para alterar características do personagem dentro da Eclipse Valley.',
    features: ['Alteração de aparência', 'Item raro e exclusivo', 'Entrega rápida', 'Uso premium na cidade']
  },
  {
    id: 'garagem', page: 'garagem.html', category: 'extras', badge: 'GARAGEM',
    name: 'Garagem Premium', price: '89,90', link: 'https://pag.ae/81MT5G-B4',
    img: 'img/garagem.webp',
    short: 'Desbloqueie slots e veículos VIP exclusivos.',
    desc: 'Desbloqueie vagas extras e benefícios exclusivos para armazenar seus veículos premium dentro da Eclipse Valley.',
    features: ['Mais vagas na garagem', 'Armazene veículos exclusivos', 'Benefício permanente até wipe', 'Entrega rápida após confirmação']
  },
  {
    id: 'mansao-premium', page: 'mansao-premium.html', category: 'mansoes', badge: 'MANSÃO',
    name: 'Mansão Premium', price: '499,90', link: 'https://pag.ae/81MzsXejt',
    img: 'img/mansao-premium.webp',
    short: 'Mansão exclusiva e luxuosa. Disponível até o wipe.',
    desc: 'Uma mansão exclusiva e luxuosa dentro da Eclipse Valley. Disponível até o wipe.',
    features: ['Mansão exclusiva', 'Garagem premium', 'Interior luxuoso', 'Disponível até wipe']
  },
  {
    id: 'mansao-sunset', page: 'mansao-sunset.html', category: 'mansoes', badge: 'MANSÃO',
    name: 'Mansão Sunset', price: '349,90', link: 'https://pag.ae/81MztoFHM',
    img: 'img/mansao-sunset.webp',
    short: 'Vista exclusiva, garagem premium e localização privilegiada.',
    desc: 'Vista exclusiva, garagem premium e localização privilegiada dentro da cidade.',
    features: ['Vista panorâmica', 'Garagem premium', 'Interior exclusivo', 'Disponível até wipe']
  },
  {
    id: 'cabana', page: 'cabana.html', category: 'mansoes', badge: 'CABANA', tag: 'Exclusivo',
    name: 'Cabana na Floresta', price: '998,99', link: 'https://pag.ae/81MztLkb8',
    img: 'img/cabana.webp',
    short: 'A residência mais luxuosa e exclusiva da Eclipse Valley.',
    desc: 'A residência mais luxuosa e exclusiva da Eclipse Valley.',
    features: ['Casa extremamente rara', 'Ambiente luxuoso', 'Localização exclusiva', 'Disponível até wipe']
  },
  {
    id: 'blindado', page: 'blindado.html', category: 'carros', badge: 'CARRO',
    name: 'Blindado FULL', price: '199,90', link: 'https://pag.ae/81MT7JuM5',
    img: 'img/blindado.webp',
    short: 'Veículo FULL blindado extremamente resistente.',
    desc: 'Veículo FULL blindado extremamente resistente e exclusivo da Eclipse Valley.',
    features: ['Resistente a explosões', 'Blindagem premium', 'Veículo exclusivo', 'Disponível até wipe']
  },
  {
    id: 'corolla', page: 'corolla.html', category: 'carros', badge: 'CARRO',
    name: 'Corolla Blindado', price: '149,90', link: 'https://pag.ae/81MT75TnL',
    img: 'img/corolla.webp',
    short: 'Rápido, resistente e extremamente elegante.',
    desc: 'Carro rápido, resistente e extremamente elegante para dominar a cidade.',
    features: ['Blindagem reforçada', 'Alta velocidade', 'Modelo exclusivo', 'Disponível até wipe']
  },
  {
    id: 'skyline', page: 'skyline.html', category: 'carros', badge: 'CARRO', tag: 'Mais veloz',
    name: 'Nissan Skyline GTR', price: '119,90', link: 'https://pag.ae/81MT81cS5',
    img: 'img/skyline.webp',
    short: 'Performance absurda e visual icônico.',
    desc: 'O carro mais veloz e eficaz da Eclipse Valley. Performance absurda e visual icônico.',
    features: ['Alta performance', 'Velocidade extrema', 'Modelo exclusivo', 'Disponível até wipe']
  }
];

window.EV_LINKS = {
  discord: 'https://discord.gg/92c9KYz3wU',
  suporte: 'https://discord.gg/yVp5GGFu8x',
  webhook: 'https://discord.com/api/webhooks/1503614219851923557/feGBiiQh8ldTRlBLEuBxBIx5GOE6D6u4G2qYj0VMDCANayx8BtI5sWtihsQqjOuKFZYU'
};
