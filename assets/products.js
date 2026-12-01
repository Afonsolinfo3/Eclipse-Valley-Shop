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
    id: 'vip-bronze', page: 'vip-bronze.html', category: 'vips', badge: 'VIP', tier: 'bronze',
    name: 'VIP Bronze', price: '19,90', link: 'https://pag.ae/81MyTzFcM',
    img: 'img/vip-bronze.webp', fit: 'contain',
    short: 'VIP básico para iniciar sua jornada premium.',
    desc: 'VIP básico para iniciar sua jornada premium dentro da Eclipse Valley.',
    features: ['Dinheiro inicial exclusivo', 'Veículo VIP inicial', 'Cargo Bronze no Discord', 'Benefícios premium básicos']
  },
  {
    id: 'vip-gold', page: 'vip-gold.html', category: 'vips', badge: 'VIP', tier: 'gold',
    name: 'VIP Gold', price: '49,90', link: 'https://pag.ae/81My_FyS6',
    img: 'img/vip-gold.webp', fit: 'contain',
    short: 'Benefícios premium e recompensas exclusivas.',
    desc: 'Benefícios premium e recompensas exclusivas para elevar sua experiência dentro da Eclipse Valley.',
    features: ['Salário VIP aumentado', 'Veículo exclusivo VIP', 'Cargo Gold no Discord', 'Recompensas premium especiais']
  },
  {
    id: 'vip-platinum', page: 'vip-prata.html', category: 'vips', badge: 'VIP', tier: 'platinum', tag: 'Mais completo',
    name: 'VIP Platinum', price: '99,90', link: 'https://pag.ae/81Mz1G_G6',
    img: 'img/vip-platinum.webp', fit: 'contain',
    short: 'O VIP mais completo da Eclipse Valley.',
    desc: 'O VIP mais completo da Eclipse Valley com acesso aos melhores benefícios da cidade.',
    features: ['Todos os benefícios VIP liberados', 'Veículos exclusivos Platinum', 'Cargo Platinum no Discord', 'Recompensas únicas e premium']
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
