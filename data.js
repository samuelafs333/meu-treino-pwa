window.APP_DATA = {
  warmup: [
    { id: 'w1', text: '3 min de caminhada leve ou bicicleta ergométrica' },
    { id: 'w2', text: '10 rotações lentas de ombro para trás (pescoço solto)' },
    { id: 'w3', text: '10 retrações escapulares em pé (juntar e abaixar escápulas)' }
  ],

  workouts: [
    {
      id: 'A',
      dayShort: 'Seg',
      dayFull: 'Segunda-feira',
      title: 'Costas (Postura) & Bíceps',
      subtitle: 'Foco principal em dorsais, escápulas e cervical protegida',
      duration: '50–55 min',
      exercises: [
        {
          id: 'a1',
          name: 'Puxada Frontal na Polia (Pegada Neutra/Supinada)',
          machine: 'Puxador Alto (Polia c/ Triângulo ou Barra)',
          img: './img/a1.jpg',
          suggestedLoad: '15–25 kg (2–4 placas)',
          sets: 3,
          reps: '10–12',
          defaultReps: '12',
          rest: 60,
          tags: ['Costas', 'Cervical segura'],
          cue: 'Puxe até o topo do peito trazendo os cotovelos para baixo. Nunca atrás da nuca. Ombros longe das orelhas e olhar reto.'
        },
        {
          id: 'a2',
          name: 'Remada Máquina com Apoio no Peito',
          machine: 'Remada Sentada Articulada c/ Apoio',
          img: './img/a2.jpg',
          suggestedLoad: '15–25 kg (ou 5–10 kg/lado)',
          sets: 3,
          reps: '10–12',
          defaultReps: '12',
          rest: 60,
          tags: ['Costas', 'Apoio de peito'],
          cue: 'Peito firme no apoio (tira carga da coluna). Feche as escápulas atrás por 1s e volte devagar em 2–3s.'
        },
        {
          id: 'a3',
          name: 'Face Pull na Polia com Corda',
          machine: 'Cross Over / Polia Ajustável c/ Corda',
          img: './img/a3.jpg',
          suggestedLoad: '5–12 kg (1–2 placas — leve)',
          sets: 3,
          reps: '12–15',
          defaultReps: '15',
          rest: 45,
          tags: ['Postura', 'Escápulas'],
          cue: 'Carga leve a moderada. Puxe em direção à testa abrindo os cotovelos sem tensionar ou encolher o pescoço.'
        },
        {
          id: 'a4',
          name: 'Pullover na Polia Alta (Corda ou Barra)',
          machine: 'Cross Over / Polia Alta c/ Barra Reta ou Corda',
          img: './img/a4.jpg',
          suggestedLoad: '10–15 kg (2–3 placas)',
          sets: 3,
          reps: '12–15',
          defaultReps: '12',
          rest: 60,
          tags: ['Dorsais'],
          cue: 'Tronco levemente inclinado, pescoço alinhado com a coluna (olhar na diagonal para o chão). Leve as mãos até a coxa.'
        },
        {
          id: 'a5',
          name: 'Rosca Alternada com Halteres (Sentado)',
          machine: 'Banco Regulável Inclinado + Halteres',
          img: './img/a5.jpg',
          suggestedLoad: '3–6 kg por mão',
          sets: 3,
          reps: '10–12 / braço',
          defaultReps: '12',
          rest: 60,
          tags: ['Bíceps', 'Unilateral'],
          cue: 'Costas e cabeça apoiadas no encosto do banco. Evite balançar o tronco ou compensar o lado da escoliose.'
        }
      ],
      cardio: {
        id: 'ca',
        title: 'Cardio Final — 15 min',
        detail: 'Caminhada inclinada na esteira (sem segurar nas alças), bicicleta ergométrica ou elíptico em ritmo confortável.'
      }
    },
    {
      id: 'B',
      dayShort: 'Ter',
      dayFull: 'Terça-feira',
      title: 'Pernas, Glúteo & Core',
      subtitle: 'Zero carga axial sobre a cervical + 1º foco direto de glúteo',
      duration: '50–55 min',
      exercises: [
        {
          id: 'b1',
          name: 'Leg Press 45° ou Horizontal',
          machine: 'Aparelho Leg Press 45° (ou Horizontal)',
          img: './img/b1.jpg',
          suggestedLoad: '20–40 kg (45°) ou 30–50 kg (horiz.)',
          sets: 3,
          reps: '12–15',
          defaultReps: '15',
          rest: 75,
          tags: ['Pernas', 'Cervical segura'],
          cue: 'Zero carga sobre o pescoço. Mantenha cabeça, costas e quadril 100% apoiados no encosto durante todo o movimento.'
        },
        {
          id: 'b2',
          name: 'Agachamento Goblet (Haltere no Peito)',
          machine: '1 Haltere Livre (Área de Pesos)',
          img: './img/b2.jpg',
          suggestedLoad: 'Peso do corpo ou 6–12 kg',
          sets: 3,
          reps: '10–12',
          defaultReps: '12',
          rest: 75,
          tags: ['Pernas', 'Sem barra no pescoço'],
          cue: 'Substitui o agachamento com barra nas costas. Segure 1 haltere junto ao peito, abdômen firme e joelhos acompanhando os pés.'
        },
        {
          id: 'b3',
          name: 'Cadeira Extensora',
          machine: 'Máquina Cadeira Extensora',
          img: './img/b3.jpg',
          suggestedLoad: '15–30 kg (3–5 placas)',
          sets: 3,
          reps: '12–15',
          defaultReps: '12',
          rest: 60,
          tags: ['Quadríceps'],
          cue: 'Costas e cabeça bem apoiadas. Controle a descida sem soltar o peso de uma vez.'
        },
        {
          id: 'b7',
          name: 'Glúteo na Polia Baixa (Coice c/ Tornozeleira)',
          machine: 'Cross Over / Polia Baixa + Tornozeleira',
          img: './img/b7.jpg',
          suggestedLoad: '5–10 kg (1–2 placas)',
          sets: 3,
          reps: '12–15 / lado',
          defaultReps: '12',
          rest: 45,
          tags: ['Glúteo', 'Unilateral'],
          cue: 'Apoie as mãos na torre, tronco estável e olhar alinhado. Estenda a perna para trás contraindo o glúteo sem arquear a lombar. Comece pelo lado mais fraco.'
        },
        {
          id: 'b4',
          name: 'Panturrilha Sentado ou no Leg Press',
          machine: 'Banco Solear (Panturrilha Sentado)',
          img: './img/b4.jpg',
          suggestedLoad: '10–20 kg',
          sets: 3,
          reps: '15',
          defaultReps: '15',
          rest: 45,
          tags: ['Panturrilha', 'Sem peso nos ombros'],
          cue: 'Evita máquinas em pé com almofada nos ombros/cervical. Amplitude completa e controlada.'
        },
        {
          id: 'b5',
          name: 'Elevação de Joelhos na Cadeira Romana',
          machine: 'Cadeira Romana (Apoio de Antebraços)',
          img: './img/b5.jpg',
          suggestedLoad: 'Peso do corpo (controle lento)',
          sets: 3,
          reps: '10–12',
          defaultReps: '10',
          rest: 45,
          noWeight: true,
          tags: ['Core', 'Sem colchonete'],
          cue: 'Costas totalmente apoiadas no encosto e ombros firmes longe das orelhas (não afunde o pescoço). Suba os joelhos devagar sem balançar o corpo.'
        },
        {
          id: 'b6',
          name: 'Prancha Frontal (Chão ou Banco)',
          machine: 'Colchonete (ou Banco Inclinado)',
          img: './img/b6.jpg',
          suggestedLoad: 'Peso do corpo (20–35s)',
          sets: 3,
          reps: '20–35s',
          defaultReps: '25s',
          timedSeconds: 25,
          noWeight: true,
          rest: 45,
          tags: ['Core', 'Estabilidade'],
          cue: 'Olhe para o chão entre as mãos (pescoço neutro, sem olhar para frente). Pode apoiar os joelhos ou usar um banco inclinado.'
        }
      ],
      cardio: {
        id: 'cb',
        title: 'Cardio Final — 10 a 15 min',
        detail: 'Bicicleta ergométrica ou caminhada leve para soltar as pernas e somar gasto calórico.'
      }
    },
    {
      id: 'C',
      dayShort: 'Qua',
      dayFull: 'Quarta-feira',
      title: 'Peitoral Leve, Ombros Seguros & Tríceps',
      subtitle: '1º estímulo leve de peitoral + equilíbrio postural',
      duration: '50–55 min',
      exercises: [
        {
          id: 'd1',
          name: 'Supino Reto com Halteres ou Máquina (Leve)',
          machine: 'Banco Reto + Par de Halteres (ou Supino Máquina)',
          img: './img/d1.jpg',
          suggestedLoad: '4–8 kg/mão ou 10–20 kg (máq.)',
          sets: 3,
          reps: '10–12',
          defaultReps: '12',
          rest: 60,
          tags: ['Peitoral leve', 'Simetria'],
          cue: 'Carga leve a moderada nesta fase! Halteres ajudam na simetria da escoliose. Cabeça sempre apoiada no banco e ombros encaixados.'
        },
        {
          id: 'd2',
          name: 'Crucifixo Máquina (Peck Deck — Leve)',
          machine: 'Máquina Peck Deck (Voador)',
          img: './img/d2.jpg',
          suggestedLoad: '10–20 kg (2–3 placas — leve)',
          sets: 2,
          reps: '12–15',
          defaultReps: '12',
          rest: 60,
          tags: ['Peitoral leve'],
          cue: '2 séries leves e bem controladas! Amplitude confortável sem projetar os ombros para frente; costas e nuca relaxadas no apoio.'
        },
        {
          id: 'd3',
          name: 'Elevação Lateral com Halteres (Sentado)',
          machine: 'Banco 90° c/ Encosto + Halteres Leves',
          img: './img/d3.jpg',
          suggestedLoad: '2–4 kg por mão (sempre leve)',
          sets: 3,
          reps: '12–15',
          defaultReps: '12',
          rest: 60,
          tags: ['Ombros', 'Carga leve'],
          cue: 'Carga leve! Suba apenas até a linha dos ombros (braços levemente à frente ~30°), sem encolher o trapézio/pescoço.'
        },
        {
          id: 'd4',
          name: 'Face Pull na Polia (Ativação Postural)',
          machine: 'Cross Over / Polia Ajustável c/ Corda',
          img: './img/a3.jpg',
          suggestedLoad: '5–12 kg (1–2 placas)',
          sets: 2,
          reps: '15',
          defaultReps: '15',
          rest: 45,
          tags: ['Postura', 'Cervical segura'],
          cue: 'Equilibra o treino de peito e protege ombros e cervical. Movimento controlado e ombros baixos.'
        },
        {
          id: 'd5',
          name: 'Tríceps na Polia com Corda',
          machine: 'Cross Over / Polia Alta c/ Corda',
          img: './img/d5.jpg',
          suggestedLoad: '10–15 kg (2–3 placas)',
          sets: 3,
          reps: '12–15',
          defaultReps: '12',
          rest: 60,
          tags: ['Tríceps'],
          cue: 'Cotovelos colados ao tronco, coluna neutra. Evite projetar a cabeça para frente ao fazer força.'
        }
      ],
      cardio: {
        id: 'cd',
        title: 'Cardio Final — 15 min',
        detail: 'Caminhada inclinada, bicicleta ergométrica ou elíptico em ritmo moderado.'
      }
    },
    {
      id: 'D',
      dayShort: 'Qui',
      dayFull: 'Quinta-feira',
      title: 'Cardio Zona 2 & Coluna (Recuperação Ativa)',
      subtitle: 'Queima de gordura sem impacto + estabilidade para escoliose',
      duration: '45–50 min',
      exercises: [
        {
          id: 'c0',
          name: 'Cardio Zona 2 (30 a 35 min)',
          machine: 'Esteira Inclinada (ou Bike / Elíptico)',
          img: './img/c0.jpg',
          suggestedLoad: 'Inclinação 4–8% · 4,5–5,5 km/h',
          sets: 1,
          reps: '30–35 min',
          defaultReps: '30 min',
          noWeight: true,
          rest: 60,
          tags: ['Queima de gordura', 'Zero impacto'],
          cue: 'Esteira inclinada (4–8%, 4,5–5,5 km/h), bicicleta ou elíptico. Ritmo moderado (esforço 6/10, consegue falar frases curtas).'
        },
        {
          id: 'c1',
          name: 'Extensão de Tronco no Banco Romano (Controlada)',
          machine: 'Banco Romano 45° (Lombar/Posterior)',
          img: './img/c1.jpg',
          suggestedLoad: 'Peso do corpo (mãos no peito)',
          sets: 3,
          reps: '10–12',
          defaultReps: '12',
          noWeight: true,
          rest: 45,
          tags: ['Coluna', 'Sem colchonete'],
          cue: 'Suba apenas até o corpo formar uma linha reta (sem arquear demais a lombar). Olhar neutro acompanhando o tronco — nunca levante o queixo.'
        },
        {
          id: 'c2',
          name: 'Pallof Press na Polia (Anti-rotação)',
          machine: 'Cross Over / Polia Média c/ Puxador Unilateral',
          img: './img/c2.jpg',
          suggestedLoad: '5–10 kg (1–2 placas)',
          sets: 3,
          reps: '10 / lado',
          defaultReps: '10',
          rest: 45,
          tags: ['Ouro p/ Escoliose', 'Core'],
          cue: 'De lado para a polia, empurre o pegador reto à frente do peito resistindo à força que tenta girar seu tronco. Comece pelo lado mais fraco.'
        },
        {
          id: 'c3',
          name: 'Caminhada Unilateral c/ 1 Haltere (Suitcase Carry)',
          machine: '1 Haltere Livre (Em Pé / Caminhada)',
          img: './img/c3.jpg',
          suggestedLoad: '6–12 kg (1 haltere por vez)',
          sets: 3,
          reps: '25–30s / lado',
          defaultReps: '30s',
          rest: 45,
          tags: ['Ouro p/ Escoliose', 'Sem colchonete'],
          cue: 'Segure 1 haltere em uma mão só e caminhe devagar (ou marche parado) mantendo os dois ombros 100% nivelados, sem inclinar o tronco para o lado do peso.'
        },
        {
          id: 'c4',
          name: 'Alongamento Peitoral em Pé (Coluna ou Parede)',
          machine: 'Coluna do Cross Over ou Parede (Em Pé)',
          img: './img/c4.jpg',
          suggestedLoad: 'Sem carga (mobilidade suave)',
          sets: 2,
          reps: '30s / lado',
          defaultReps: '30s',
          timedSeconds: 30,
          noWeight: true,
          rest: 30,
          tags: ['Mobilidade', 'Alívio cervical'],
          cue: 'Apoie antebraço e palma na coluna do aparelho na altura do ombro e gire suavemente o peito para abrir a postura. Pescoço neutro e ombros baixos.'
        }
      ],
      cardio: null
    },
    {
      id: 'E',
      dayShort: 'Sex',
      dayFull: 'Sexta-feira',
      title: 'Costas Unilateral, Posterior & Glúteos',
      subtitle: '2º foco de costas (escoliose) + 2º foco forte de glúteos',
      duration: '50–55 min',
      exercises: [
        {
          id: 'e1',
          name: 'Remada Unilateral com Haltere (Serrote)',
          machine: 'Banco Reto + 1 Haltere',
          img: './img/e1.jpg',
          suggestedLoad: '6–10 kg (lado mais fraco 1º)',
          sets: 3,
          reps: '10–12 / lado',
          defaultReps: '12',
          rest: 60,
          tags: ['Estrela p/ Escoliose', 'Unilateral'],
          cue: 'Apoie mão e joelho no banco. Comece SEMPRE pelo lado mais fraco e faça o mesmo no mais forte. Olhe para o banco (pescoço alinhado).'
        },
        {
          id: 'e2',
          name: 'Puxada Unilateral na Polia Alta',
          machine: 'Cross Over / Polia Alta c/ Puxador Unilateral',
          img: './img/e2.jpg',
          suggestedLoad: '10–15 kg (2–3 placas)',
          sets: 3,
          reps: '10–12 / lado',
          defaultReps: '12',
          rest: 60,
          tags: ['Costas', 'Unilateral'],
          cue: 'Sentado ou ajoelhado. Puxe o cotovelo em direção ao quadril mantendo o tronco reto e o ombro longe da orelha.'
        },
        {
          id: 'e3',
          name: 'Elevação Pélvica (Máquina ou Ponte)',
          machine: 'Máquina de Elevação Pélvica ou Banco',
          img: './img/e3.jpg',
          suggestedLoad: 'Peso do corpo ou 10–20 kg',
          sets: 3,
          reps: '12–15',
          defaultReps: '15',
          rest: 60,
          tags: ['Glúteos', 'Protege a coluna'],
          cue: 'Glúteos fortes sustentam toda a coluna. Mantenha o queixo levemente recolhido olhando para frente (não jogue a cabeça para trás).'
        },
        {
          id: 'e4',
          name: 'Cadeira Flexora',
          machine: 'Máquina Cadeira Flexora',
          img: './img/e4.jpg',
          suggestedLoad: '15–30 kg (3–5 placas)',
          sets: 3,
          reps: '12–15',
          defaultReps: '12',
          rest: 60,
          tags: ['Posterior', 'Cervical segura'],
          cue: 'Preferível à mesa flexora por manter o pescoço relaxado no apoio. Controle a volta do movimento.'
        },
        {
          id: 'e5',
          name: 'Cadeira Abdutora',
          machine: 'Máquina Cadeira Abdutora',
          img: './img/e5.jpg',
          suggestedLoad: '20–35 kg (4–6 placas)',
          sets: 3,
          reps: '15',
          defaultReps: '15',
          rest: 45,
          tags: ['Glúteo médio', 'Estabilidade'],
          cue: 'Fortalece o glúteo médio, estabilizando o quadril e a base da coluna vertebral.'
        },
        {
          id: 'e6',
          name: 'Afundo Estático c/ Halteres Leves (ou Livre)',
          machine: 'Halteres Leves nas Mãos (Área Livre)',
          img: './img/e6.jpg',
          suggestedLoad: 'Peso do corpo (Sem.1) ou 3–6 kg/mão',
          sets: 3,
          reps: '10–12 / lado',
          defaultReps: '10',
          rest: 60,
          tags: ['Glúteo & Pernas', 'Unilateral'],
          cue: 'Halteres nas mãos ao lado do corpo (nunca barra no pescoço). Tronco ereto, desça controlado e suba empurrando pelo calcanhar da frente. Comece pela perna mais fraca.'
        }
      ],
      cardio: {
        id: 'ce',
        title: 'Cardio Final — 15 min',
        detail: 'Caminhada inclinada ou bicicleta ergométrica em ritmo moderado.'
      }
    },
    {
      id: 'F',
      dayShort: 'Sáb',
      dayFull: 'Sábado',
      title: 'Peitoral Leve, Postura, Braços & Cardio',
      subtitle: 'Fechamento leve da semana + bônus metabólico p/ queima de gordura',
      duration: '45–50 min',
      exercises: [
        {
          id: 'a6',
          name: 'Supino Inclinado na Máquina (Carga Leve)',
          machine: 'Máquina Supino Inclinado (ou Flexão Inclinada no Banco)',
          img: './img/a6.jpg',
          suggestedLoad: '5–15 kg total (1–2 placas)',
          sets: 2,
          reps: '12–15',
          defaultReps: '12',
          rest: 60,
          tags: ['Peitoral leve', 'Encosto total'],
          cue: '2º estímulo leve de peitoral na semana (72h após quarta). Costas e cabeça totalmente apoiadas no encosto e ombros baixos longe das orelhas.'
        },
        {
          id: 'f2',
          name: 'Face Pull na Polia com Corda (Postura)',
          machine: 'Cross Over / Polia Ajustável c/ Corda',
          img: './img/a3.jpg',
          suggestedLoad: '5–12 kg (1–2 placas — leve)',
          sets: 3,
          reps: '15',
          defaultReps: '15',
          rest: 45,
          tags: ['Postura', 'Escápulas'],
          cue: 'Mantém os ombros abertos e protege a cervical. Puxe em direção à testa abrindo os cotovelos sem tensionar o pescoço.'
        },
        {
          id: 'f3',
          name: 'Elevação Lateral Sentado (Carga Leve)',
          machine: 'Banco 90° c/ Encosto + Halteres Leves',
          img: './img/d3.jpg',
          suggestedLoad: '2–4 kg por mão (sempre leve)',
          sets: 2,
          reps: '12–15',
          defaultReps: '12',
          rest: 60,
          tags: ['Ombros', 'Carga leve'],
          cue: 'Suba apenas até a linha dos ombros (braços levemente à frente), mantendo o trapézio e o pescoço completamente soltos.'
        },
        {
          id: 'f4',
          name: 'Rosca Alternada c/ Halteres (Sentado)',
          machine: 'Banco Regulável Inclinado + Halteres',
          img: './img/a5.jpg',
          suggestedLoad: '3–6 kg por mão',
          sets: 2,
          reps: '12 / braço',
          defaultReps: '12',
          rest: 60,
          tags: ['Bíceps', 'Unilateral'],
          cue: 'Costas e cabeça apoiadas no encosto; controle na descida sem balançar o tronco.'
        },
        {
          id: 'f5',
          name: 'Tríceps na Polia com Corda',
          machine: 'Cross Over / Polia Alta c/ Corda',
          img: './img/d5.jpg',
          suggestedLoad: '10–15 kg (2–3 placas)',
          sets: 2,
          reps: '12–15',
          defaultReps: '12',
          rest: 60,
          tags: ['Tríceps'],
          cue: 'Cotovelos fixos ao lado do corpo, coluna neutra e olhar reto à frente.'
        },
        {
          id: 'f6',
          name: 'Alongamento Peitoral em Pé (Coluna ou Parede)',
          machine: 'Coluna do Cross Over ou Parede (Em Pé)',
          img: './img/c4.jpg',
          suggestedLoad: 'Sem carga (soltura semanal)',
          sets: 2,
          reps: '30s / lado',
          defaultReps: '30s',
          timedSeconds: 30,
          noWeight: true,
          rest: 30,
          tags: ['Mobilidade', 'Alívio cervical'],
          cue: 'Fecha a semana em pé apoiando o antebraço na coluna do aparelho para abrir o peito e aliviar qualquer tensão nos ombros e cervical.'
        }
      ],
      cardio: {
        id: 'cf',
        title: 'Cardio Final Queima de Gordura — 20 a 25 min',
        detail: 'Caminhada inclinada na esteira (4–8%), bicicleta ergométrica ou elíptico em ritmo moderado (Zona 2) para acelerar a meta dos -2 kg!'
      }
    }
  ],

  plateGuide: [
    { icon: '🥗', label: '1º — 50% Fibras', desc: 'Coma a salada/legumes primeiro para frear a glicose' },
    { icon: '🥩', label: '2º — 1 palma Proteína', desc: 'Frango, peixe, carne magra ou ovos (saciedade e músculo)' },
    { icon: '🫘', label: '3º — Carbo Inteligente', desc: '½ a 1 punho por último (feijão, arroz integral, batata-doce)' },
    { icon: '🫒', label: '1 polegar Gordura Boa', desc: 'Azeite, abacate, chia ou castanhas (reduz pico glicêmico)' }
  ],

  meals: [
    {
      id: 'm1',
      name: 'Café da Manhã',
      time: 'Zero Pico Glicêmico · Sem açúcar',
      options: [
        '2–3 ovos mexidos c/ espinafre/tomate + 1 fatia de pão 100% integral (sem açúcar) + café ou chá puro',
        '1 iogurte natural/proteico ZERO açúcar + 2 col. aveia em flocos + 1 col. chia/linhaça + morangos ou kiwi',
        'Panqueca de aveia (2 ovos + 2 col. farelo de aveia + 1 col. chá chia) c/ frango ou queijo minas + café sem açúcar'
      ]
    },
    {
      id: 'm2',
      name: 'Almoço',
      time: 'Ordem: 1º Salada → 2º Proteína → 3º Carbo',
      options: [
        '50% salada/legumes (comer 1º!) + 1 palma de frango grelhado + 2–3 col. arroz integral + 1 concha de feijão ou lentilha',
        '50% legumes (brócolis, abobrinha, couve-flor) + 1 palma de peixe ou patinho moído + 1 punho pequeno de batata-doce ou abóbora',
        'Prato executivo inteligente: começar por 1 prato fundo de salada c/ azeite + carne magra grelhada + feijão + pouco arroz'
      ]
    },
    {
      id: 'm3',
      name: 'Lanche / Pré-Treino',
      time: '45–90 min antes · Nunca fruta sozinha',
      options: [
        '1 maçã c/ casca (ou pera) + 1 iogurte natural/proteico ZERO açúcar + 1 col. chá de chia (ou 1 dose de whey zero)',
        'Sanduíche de pão 100% integral (1–2 fatias) c/ frango desfiado ou atum + queijo minas + alface/tomate',
        '2 ovos cozidos + 1 punhado pequeno de castanhas/amendoim sem sal + morangos, kiwi ou ameixa'
      ]
    },
    {
      id: 'm4',
      name: 'Jantar',
      time: 'Baixa Carga Glicêmica à Noite',
      options: [
        'Omelete de 2–3 ovos c/ legumes e queijo branco + salada grande com azeite e sementes (chia/abóbora)',
        '50% salada/legumes + 1 palma de frango, peixe ou carne magra + ½ punho de abóbora cabotiá, feijão ou legumes',
        'Wrap 100% integral rico em fibras (ou folha de couve/alface) recheado c/ frango ou carne moída magra + salada'
      ]
    },
    {
      id: 'm5',
      name: 'Ceia (Opcional)',
      time: 'Apenas se houver fome real',
      options: [
        '1 iogurte natural ZERO açúcar + 1 col. chá de chia ou canela em pó',
        '1 fatia pequena de queijo branco ou 4–5 castanhas/amêndoas + chá de camomila sem açúcar',
        '2–3 col. sopa de abacate com canela ou chá calmante sem açúcar'
      ]
    }
  ],

  habits: [
    { id: 'h1', title: 'Zero açúcar livre e sucos', desc: 'Sem refrigerante comum, doces, açúcar no café ou sucos de fruta (mesmo naturais)' },
    { id: 'h2', title: 'Ordem do prato (Fibras → Proteína → Carbo)', desc: 'Comer salada/legumes primeiro reduz drasticamente o pico de glicose' },
    { id: 'h3', title: 'Nunca carboidrato ou fruta sozinhos', desc: 'Sempre combinar com proteína (ovos/iogurte/frango) ou fibras (chia/aveia/castanhas)' },
    { id: 'h4', title: 'Água na meta (2–3L)', desc: 'Ajuda no controle da glicemia, reduz falsa fome e hidrata os discos da coluna' },
    { id: 'h5', title: 'Sono 7–8h + caminhada pós-refeição', desc: 'Dormir bem melhora a insulina; 10–15 min andando após comer baixa a glicemia' }
  ],

  glycemicSwaps: [
    { avoid: 'Suco de fruta (mesmo natural) ou refrigerante comum', replace: 'Água c/ limão, chás sem açúcar ou fruta inteira com proteína/fibra' },
    { avoid: 'Tapioca pura, pão francês ou biscoitos', replace: 'Panqueca de farelo de aveia + ovo + chia, ou pão 100% integral' },
    { avoid: 'Fruta isolada em jejum ou no lanche (ex: só banana)', replace: 'Maçã c/ casca, morango, kiwi, pera ou abacate + iogurte zero ou castanhas' },
    { avoid: 'Açúcar refinado/mascavo/mel no café e molhos doces', replace: 'Café puro, canela, limão e ervas; ler rótulos (evitar açúcar, xarope, maltodextrina)' },
    { avoid: 'Jantar pesado em massas brancas ou arroz sozinho', replace: 'Salada farta + proteína magra + legumes ou pequena porção de feijão/abóbora' }
  ],

  safetyRules: [
    { title: 'Ombros longe das orelhas', text: 'Abaixe suavemente os ombros antes de puxadas, remadas e elevações. Nunca encolha o pescoço.' },
    { title: 'Pescoço neutro sempre', text: 'Olhar alinhado com o tronco — não olhe para o teto em remadas ou pranchas e não empurre o queixo para frente.' },
    { title: 'Unilateral: lado mais fraco primeiro', text: 'Na escoliose, comece pelo lado menos forte/coordenado e iguale peso e repetições no outro lado.' },
    { title: 'Apoio de peito e encosto', text: 'Use encostos e apoios para tirar carga desnecessária da coluna e isolar as costas com segurança.' },
    { title: 'Regra da carga segura (3–4 reps na reserva)', text: 'Ao terminar a série, sinta que ainda faria mais 3–4 repetições limpas. Se o ombro subir ou o pescoço travar, reduza o peso na hora.' }
  ],

  avoidList: [
    { avoid: 'Puxada ou desenvolvimento atrás da nuca', replace: 'Puxada frontal neutra/supinada e Face Pull' },
    { avoid: 'Agachamento livre com barra no pescoço', replace: 'Agachamento Goblet (haltere no peito) e Leg Press' },
    { avoid: 'Encolhimento pesado (shrugs) e Remada alta', replace: 'Face Pull, Remada apoiada e Elevação lateral leve' },
    { avoid: 'Abdominal tradicional puxando a cabeça', replace: 'Cadeira Romana, Banco Romano, Prancha Frontal, Pallof Press e Suitcase Carry' },
    { avoid: 'Panturrilha em pé com peso nos ombros', replace: 'Panturrilha sentado ou no Leg Press' }
  ],

  phases: [
    {
      id: 'p1',
      label: 'Semanas 1–2',
      name: 'Adaptação e Técnica',
      desc: 'Cargas leves a moderadas (sobrando 3–4 repetições). Em 6x/semana, priorize sair bem disposto e sem dor muscular excessiva (pode fazer 2 séries se sentir fadiga).'
    },
    {
      id: 'p2',
      label: 'Semanas 3–4',
      name: 'Ritmo e Consistência',
      desc: 'Complete todas as séries com técnica limpa. Foco em manter 5 a 6 dias na semana e a regra 80/20 na alimentação.'
    },
    {
      id: 'p3',
      label: 'Semanas 5–8',
      name: 'Evolução de Carga',
      desc: 'Quando fizer o topo das repetições (ex: 3x12 ou 3x15) com postura perfeita e zero tensão cervical, suba o peso no menor incremento (+1 a 2 kg).'
    }
  ]
};
