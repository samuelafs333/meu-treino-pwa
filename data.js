window.APP_DATA = {
  warmup: [
    { id: 'w1', text: '3 min de caminhada leve ou bicicleta ergométrica' },
    { id: 'w2', text: '10 rotações lentas de ombro para trás (pescoço solto)' },
    { id: 'w3', text: '1 série leve de aquecimento (15 reps) no 1º aparelho do dia' }
  ],

  workouts: [
    {
      id: 'A',
      dayShort: 'Seg',
      dayFull: 'Segunda-feira',
      title: 'Peito, Ombro, Braços & Antebraço (Força)',
      subtitle: '1º estímulo pesado (100% máquinas/polias) · Volume dosado',
      duration: '50–55 min',
      exercises: [
        {
          id: 'p2_a1',
          name: 'Supino Reto na Máquina (Articulado/Guiado)',
          machine: 'Máquina Supino Reto Sentado',
          img: './img/m_supino_reto.jpg',
          suggestedLoad: '25–45 kg (pesado c/ controle)',
          sets: 3,
          reps: '8–10',
          defaultReps: '10',
          rest: 90,
          tags: ['Peito', 'Força'],
          cue: 'Costas e cabeça 100% apoiadas no encosto; ombros baixos longe das orelhas. Empurre firme e controle a volta em 2–3s.'
        },
        {
          id: 'a6',
          name: 'Supino Inclinado na Máquina',
          machine: 'Máquina Supino Inclinado',
          img: './img/a6.jpg',
          suggestedLoad: '20–35 kg',
          sets: 2,
          reps: '10–12',
          defaultReps: '10',
          rest: 75,
          tags: ['Peito Superior', 'Máquina'],
          cue: '2 séries bem feitas para somar volume sem sobrecarregar o ombro (já que você treina peito 3x/sem). Cabeça sempre encostada.'
        },
        {
          id: 'p2_a3',
          name: 'Elevação Lateral na Máquina',
          machine: 'Máquina de Elevação Lateral',
          img: './img/m_elev_lateral.jpg',
          suggestedLoad: '10–20 kg (controle total)',
          sets: 3,
          reps: '10–12',
          defaultReps: '12',
          rest: 60,
          tags: ['Ombro Lateral', 'Cervical segura'],
          cue: 'Suba apenas até a linha dos ombros sem encolher o trapézio superior. Mantenha o pescoço solto e costas apoiadas.'
        },
        {
          id: 'd5',
          name: 'Tríceps na Polia com Corda',
          machine: 'Cross Over / Polia Alta c/ Corda',
          img: './img/d5.jpg',
          suggestedLoad: '15–25 kg (3–5 placas)',
          sets: 3,
          reps: '8–10',
          defaultReps: '10',
          rest: 60,
          tags: ['Tríceps', 'Força'],
          cue: 'Cotovelos fixos colados ao tronco, coluna ereta e olhar reto. Abra levemente a corda no final sem projetar a cabeça para frente.'
        },
        {
          id: 'p2_a5',
          name: 'Rosca Bíceps na Máquina (Scott Máquina)',
          machine: 'Máquina Rosca Scott Guiada',
          img: './img/m_rosca_maquina.jpg',
          suggestedLoad: '15–25 kg',
          sets: 3,
          reps: '8–10',
          defaultReps: '10',
          rest: 60,
          tags: ['Bíceps', 'Máquina'],
          cue: 'Braços firmes no apoio (tira balanço da coluna e escoliose). Ombros baixos e controle total na descida.'
        },
        {
          id: 'p2_a6',
          name: 'Rosca Inversa na Polia Baixa (Antebraço)',
          machine: 'Cross Over / Polia Baixa c/ Barra Reta',
          img: './img/m_antebraco_inversa.jpg',
          suggestedLoad: '10–15 kg (2–3 placas)',
          sets: 3,
          reps: '12–15',
          defaultReps: '12',
          rest: 45,
          tags: ['Antebraço', 'Polia'],
          cue: 'Pegada pronada (palmas para baixo), cotovelos colados ao corpo. Fortalece o topo do antebraço e braquiorradial sem forçar o pescoço.'
        }
      ],
      cardio: null
    },
    {
      id: 'B',
      dayShort: 'Ter',
      dayFull: 'Terça-feira',
      title: 'Pernas (Quadríceps), Glúteo & Core',
      subtitle: '100% máquinas · Zero carga na cervical + descanso p/ braços',
      duration: '50–55 min',
      exercises: [
        {
          id: 'b1',
          name: 'Leg Press 45° ou Horizontal (Pesado)',
          machine: 'Aparelho Leg Press 45° (ou Horizontal)',
          img: './img/b1.jpg',
          suggestedLoad: '40–80 kg (progredindo c/ segurança)',
          sets: 4,
          reps: '8–10',
          defaultReps: '10',
          rest: 90,
          tags: ['Pernas', 'Pesado'],
          cue: 'Zero carga sobre a cervical. Cabeça, costas e quadril 100% apoiados no encosto; não trave os joelhos no topo.'
        },
        {
          id: 'b3',
          name: 'Cadeira Extensora',
          machine: 'Máquina Cadeira Extensora',
          img: './img/b3.jpg',
          suggestedLoad: '30–50 kg (5–8 placas)',
          sets: 3,
          reps: '10–12',
          defaultReps: '12',
          rest: 75,
          tags: ['Quadríceps', 'Máquina'],
          cue: 'Costas e cabeça bem apoiadas. Segure 1 segundo no topo e desça o peso de forma controlada.'
        },
        {
          id: 'e3',
          name: 'Elevação Pélvica na Máquina (Glute Drive)',
          machine: 'Máquina de Elevação Pélvica (Glute Drive)',
          img: './img/e3.jpg',
          suggestedLoad: '30–60 kg total',
          sets: 3,
          reps: '10–12',
          defaultReps: '12',
          rest: 75,
          tags: ['Glúteos', 'Pesado'],
          cue: 'Costas bem apoiadas no encosto, cinto ajustado no quadril. Empurre pelos calcanhares mantendo o queixo levemente recolhido.'
        },
        {
          id: 'b7',
          name: 'Glúteo na Polia Baixa (Coice c/ Tornozeleira)',
          machine: 'Cross Over / Polia Baixa + Tornozeleira',
          img: './img/b7.jpg',
          suggestedLoad: '10–15 kg (2–3 placas)',
          sets: 3,
          reps: '12 / lado',
          defaultReps: '12',
          rest: 45,
          tags: ['Glúteo', 'Unilateral'],
          cue: 'Comece pelo lado mais fraco (escoliose). Estenda a perna para trás contraindo o glúteo sem arquear a lombar.'
        },
        {
          id: 'b4',
          name: 'Panturrilha Sentado na Máquina',
          machine: 'Banco Solear (Panturrilha Sentado)',
          img: './img/b4.jpg',
          suggestedLoad: '20–35 kg',
          sets: 3,
          reps: '12–15',
          defaultReps: '15',
          rest: 45,
          tags: ['Panturrilha', 'Sem peso nos ombros'],
          cue: 'Zero compressão nos ombros/cervical. Amplitude completa, pausando 1s em cima e alongando bem embaixo.'
        },
        {
          id: 'c3',
          name: 'Abdominal Máquina Sentado',
          machine: 'Máquina de Abdominal Sentado (c/ Encosto)',
          img: './img/c3.jpg',
          suggestedLoad: '20–35 kg (4–6 placas)',
          sets: 3,
          reps: '12–15',
          defaultReps: '15',
          rest: 45,
          tags: ['Core', 'Máquina'],
          cue: 'Costas apoiadas e pescoço neutro acompanhando o tronco (nunca puxe a cabeça com os braços). Solte o ar na contração.'
        }
      ],
      cardio: {
        id: 'cb',
        title: 'Cardio Final (1/3 da semana) — 15 min',
        detail: 'Esteira inclinada (4–8%), bicicleta ergométrica ou elíptico em ritmo moderado — ótimo para sensibilidade à insulina.'
      }
    },
    {
      id: 'C',
      dayShort: 'Qua',
      dayFull: 'Quarta-feira',
      title: 'Peito, Ombro, Braços & Antebraço (Moderado)',
      subtitle: '2º estímulo (variação de ângulos e pegadas p/ poupar tendões)',
      duration: '50–55 min',
      exercises: [
        {
          id: 'd2',
          name: 'Crucifixo Máquina (Peck Deck)',
          machine: 'Máquina Peck Deck (Voador)',
          img: './img/d2.jpg',
          suggestedLoad: '25–40 kg (4–7 placas)',
          sets: 3,
          reps: '10–12',
          defaultReps: '12',
          rest: 75,
          tags: ['Peito', 'Máquina'],
          cue: 'Costas e nuca relaxadas no apoio. Feche os braços com cotovelos levemente flexionados sem projetar os ombros para frente.'
        },
        {
          id: 'p2_c2',
          name: 'Supino Inclinado na Máquina',
          machine: 'Máquina Supino Inclinado',
          img: './img/a6.jpg',
          suggestedLoad: '20–35 kg',
          sets: 3,
          reps: '10–12',
          defaultReps: '12',
          rest: 75,
          tags: ['Peito Superior', 'Máquina'],
          cue: 'Cabeça e coluna totalmente apoiadas no encosto inclinado; ombros baixos longe das orelhas.'
        },
        {
          id: 'p2_c3',
          name: 'Desenvolvimento Máquina (Pegada Neutra)',
          machine: 'Máquina Desenvolvimento Sentado',
          img: './img/m_desenv_maquina.jpg',
          suggestedLoad: '15–25 kg (moderado c/ controle)',
          sets: 3,
          reps: '10–12',
          defaultReps: '10',
          rest: 75,
          tags: ['Ombro', 'Pegada neutra'],
          cue: 'Use a pegada neutra (palmas viradas uma para a outra) e mantenha a cabeça apoiada no encosto. Nunca empurre atrás da nuca.'
        },
        {
          id: 'p2_c4',
          name: 'Tríceps Máquina (Mergulho Sentado)',
          machine: 'Máquina Tríceps Mergulho / Pressdown',
          img: './img/m_triceps_maquina.jpg',
          suggestedLoad: '20–35 kg',
          sets: 3,
          reps: '10–12',
          defaultReps: '12',
          rest: 60,
          tags: ['Tríceps', 'Máquina'],
          cue: 'Costas apoiadas, cotovelos apontando para trás e ombros firmes para baixo (não deixe os ombros subirem perto das orelhas).'
        },
        {
          id: 'p2_c5',
          name: 'Rosca Martelo na Polia Baixa c/ Corda',
          machine: 'Cross Over / Polia Baixa c/ Corda',
          img: './img/m_rosca_martelo_polia.jpg',
          suggestedLoad: '15–25 kg (3–5 placas)',
          sets: 3,
          reps: '10–12',
          defaultReps: '12',
          rest: 60,
          tags: ['Bíceps + Antebraço', 'Polia'],
          cue: 'Pegada neutra (polegares para cima). Trabalha bíceps e antebraço juntos com conforto para o punho e cotovelo.'
        },
        {
          id: 'p2_c6',
          name: 'Rosca Punho na Polia Baixa (Antebraço)',
          machine: 'Banco + Polia Baixa c/ Barra Reta',
          img: './img/m_rosca_punho_polia.jpg',
          suggestedLoad: '10–15 kg (2–3 placas)',
          sets: 2,
          reps: '15',
          defaultReps: '15',
          rest: 45,
          tags: ['Antebraço', 'Flexores'],
          cue: 'Apoie os antebraços nas coxas (palmas para cima) e movimente apenas os punhos de forma lenta e controlada.'
        }
      ],
      cardio: null
    },
    {
      id: 'D',
      dayShort: 'Qui',
      dayFull: 'Quinta-feira',
      title: 'Costas Completo & Trapézio Médio/Inferior',
      subtitle: '100% máquinas/polias · Trapézio seguro p/ cervical + escoliose',
      duration: '50–55 min',
      exercises: [
        {
          id: 'a1',
          name: 'Puxada Frontal na Polia (Pegada Neutra/Triângulo)',
          machine: 'Puxador Alto (Polia c/ Triângulo)',
          img: './img/a1.jpg',
          suggestedLoad: '25–40 kg (5–8 placas)',
          sets: 4,
          reps: '8–10',
          defaultReps: '10',
          rest: 90,
          tags: ['Costas', 'Pesado'],
          cue: 'Puxe até o topo do peito trazendo os cotovelos para baixo. Nunca atrás da nuca; ombros longe das orelhas e olhar reto.'
        },
        {
          id: 'a2',
          name: 'Remada Máquina com Apoio no Peito',
          machine: 'Remada Sentada Articulada c/ Apoio',
          img: './img/a2.jpg',
          suggestedLoad: '25–45 kg',
          sets: 4,
          reps: '8–10',
          defaultReps: '10',
          rest: 90,
          tags: ['Costas + Trapézio Médio', 'Pesado'],
          cue: 'Peito firme no apoio (zero sobrecarga na coluna). Feche bem as escápulas atrás por 1s — principal construtor de trapézio médio seguro!'
        },
        {
          id: 'e2',
          name: 'Puxada Unilateral na Polia Alta',
          machine: 'Cross Over / Polia Alta c/ Puxador Unilateral',
          img: './img/e2.jpg',
          suggestedLoad: '15–25 kg (3–5 placas)',
          sets: 3,
          reps: '10–12 / lado',
          defaultReps: '10',
          rest: 60,
          tags: ['Escoliose', 'Unilateral'],
          cue: 'Comece sempre pelo lado mais fraco e iguale no outro. Puxe o cotovelo em direção ao quadril mantendo o tronco alinhado.'
        },
        {
          id: 'a4',
          name: 'Pullover na Polia Alta (Corda ou Barra)',
          machine: 'Cross Over / Polia Alta c/ Barra Reta ou Corda',
          img: './img/a4.jpg',
          suggestedLoad: '15–25 kg (3–5 placas)',
          sets: 3,
          reps: '12',
          defaultReps: '12',
          rest: 60,
          tags: ['Dorsais', 'Sem bíceps'],
          cue: 'Isola as dorsais sem cansar o bíceps (ótimo já que você treina braços amanhã). Pescoço alinhado com o tronco.'
        },
        {
          id: 'c4',
          name: 'Crucifixo Inverso na Máquina (Trapézio Médio/Inf.)',
          machine: 'Máquina Peck Deck Invertido (Apoio no Peito)',
          img: './img/c4.jpg',
          suggestedLoad: '15–25 kg (3–4 placas)',
          sets: 3,
          reps: '12–15',
          defaultReps: '12',
          rest: 60,
          tags: ['Trapézio Médio/Inf.', 'Postura'],
          cue: 'Peito colado no apoio. Abra os braços para trás fechando as escápulas com ombros baixos — fortalece trapézio sem comprimir a cervical.'
        },
        {
          id: 'a3',
          name: 'Face Pull na Polia com Corda',
          machine: 'Cross Over / Polia Ajustável c/ Corda',
          img: './img/a3.jpg',
          suggestedLoad: '10–15 kg (2–3 placas)',
          sets: 3,
          reps: '15',
          defaultReps: '15',
          rest: 45,
          tags: ['Trapézio & Postura', 'Cervical segura'],
          cue: 'Puxe em direção à testa abrindo os cotovelos sem encolher o pescoço. Essencial para equilibrar os 3 dias de peito/ombro!'
        }
      ],
      cardio: {
        id: 'cd',
        title: 'Cardio Final (2/3 da semana) — 15 a 20 min',
        detail: 'Esteira inclinada (4–8%), bicicleta ergométrica ou elíptico em ritmo moderado (Zona 2).'
      }
    },
    {
      id: 'E',
      dayShort: 'Sex',
      dayFull: 'Sexta-feira',
      title: 'Peito, Ombro, Braços & Antebraço (Metabólico)',
      subtitle: '3º estímulo c/ reps mais altas e tensão contínua (protege juntas)',
      duration: '50–55 min',
      exercises: [
        {
          id: 'p2_e1',
          name: 'Supino Reto na Máquina (Articulado/Guiado)',
          machine: 'Máquina Supino Reto Sentado',
          img: './img/m_supino_reto.jpg',
          suggestedLoad: '20–35 kg (cadência controlada)',
          sets: 3,
          reps: '10–12',
          defaultReps: '12',
          rest: 75,
          tags: ['Peito', 'Controle'],
          cue: '3º estímulo semanal: use carga moderada com descida lenta (3s) para hipertrofia forte sem estressar ombros e cervical.'
        },
        {
          id: 'p2_e2',
          name: 'Crucifixo Máquina (Peck Deck)',
          machine: 'Máquina Peck Deck (Voador)',
          img: './img/d2.jpg',
          suggestedLoad: '20–35 kg (4–6 placas)',
          sets: 2,
          reps: '12–15',
          defaultReps: '15',
          rest: 60,
          tags: ['Peito', 'Metabólico'],
          cue: '2 séries caprichadas focando na contração do peito, costas e cabeça sempre apoiadas.'
        },
        {
          id: 'p2_e3',
          name: 'Elevação Lateral na Máquina',
          machine: 'Máquina de Elevação Lateral',
          img: './img/m_elev_lateral.jpg',
          suggestedLoad: '10–15 kg (leve/moderado)',
          sets: 3,
          reps: '12–15',
          defaultReps: '15',
          rest: 60,
          tags: ['Ombro Lateral', 'Cervical segura'],
          cue: 'Sem impulso! Suba até a linha dos ombros mantendo o trapézio superior e o pescoço totalmente relaxados.'
        },
        {
          id: 'p2_e4',
          name: 'Tríceps na Polia com Corda',
          machine: 'Cross Over / Polia Alta c/ Corda',
          img: './img/d5.jpg',
          suggestedLoad: '15–20 kg (3–4 placas)',
          sets: 3,
          reps: '12–15',
          defaultReps: '15',
          rest: 60,
          tags: ['Tríceps', 'Polia'],
          cue: 'Cotovelos fixos, postura alta e tensão contínua até o final da série.'
        },
        {
          id: 'p2_e5',
          name: 'Rosca Bíceps na Máquina (Scott Máquina)',
          machine: 'Máquina Rosca Scott Guiada',
          img: './img/m_rosca_maquina.jpg',
          suggestedLoad: '15–20 kg',
          sets: 3,
          reps: '12–15',
          defaultReps: '12',
          rest: 60,
          tags: ['Bíceps', 'Máquina'],
          cue: 'Braços firmes no apoio, ombros baixos e descida controlada.'
        },
        {
          id: 'p2_e6',
          name: 'Rosca Inversa na Polia Baixa (Antebraço)',
          machine: 'Cross Over / Polia Baixa c/ Barra Reta',
          img: './img/m_antebraco_inversa.jpg',
          suggestedLoad: '10–15 kg (2–3 placas)',
          sets: 3,
          reps: '12–15',
          defaultReps: '15',
          rest: 45,
          tags: ['Antebraço', 'Polia'],
          cue: 'Fecha o 3º estímulo de antebraço na semana. Se sentir qualquer desconforto no cotovelo, reduza para 2 séries.'
        }
      ],
      cardio: null
    },
    {
      id: 'F',
      dayShort: 'Sáb',
      dayFull: 'Sábado',
      title: 'Posterior, Glúteos & Reforço Costas/Trapézio',
      subtitle: '100% máquinas · 2º foco de pernas/glúteos + 2º foco de costas',
      duration: '50–55 min',
      exercises: [
        {
          id: 'e4',
          name: 'Cadeira Flexora (Pesado)',
          machine: 'Máquina Cadeira Flexora',
          img: './img/e4.jpg',
          suggestedLoad: '25–45 kg (5–8 placas)',
          sets: 4,
          reps: '10–12',
          defaultReps: '12',
          rest: 75,
          tags: ['Posterior', 'Pesado'],
          cue: 'Cabeça e costas apoiadas no encosto. Puxe firme para baixo e segure a volta devagar.'
        },
        {
          id: 'p2_f2',
          name: 'Elevação Pélvica na Máquina (Glute Drive)',
          machine: 'Máquina de Elevação Pélvica (Glute Drive)',
          img: './img/e3.jpg',
          suggestedLoad: '30–60 kg total',
          sets: 3,
          reps: '10–12',
          defaultReps: '12',
          rest: 75,
          tags: ['Glúteos', 'Pesado'],
          cue: '2º estímulo pesado de glúteo na semana (96h após terça). Queixo levemente recolhido olhando para frente.'
        },
        {
          id: 'e5',
          name: 'Cadeira Abdutora',
          machine: 'Máquina Cadeira Abdutora',
          img: './img/e5.jpg',
          suggestedLoad: '30–50 kg (6–9 placas)',
          sets: 3,
          reps: '12–15',
          defaultReps: '15',
          rest: 60,
          tags: ['Glúteo médio', 'Estabilidade'],
          cue: 'Fortalece o glúteo médio, estabilizando o quadril e a base da coluna (excelente p/ escoliose).'
        },
        {
          id: 'p2_f4',
          name: 'Remada Máquina c/ Apoio no Peito (Reforço)',
          machine: 'Remada Sentada Articulada c/ Apoio',
          img: './img/a2.jpg',
          suggestedLoad: '25–40 kg',
          sets: 3,
          reps: '10–12',
          defaultReps: '12',
          rest: 75,
          tags: ['Reforço Costas', 'Trapézio Médio'],
          cue: '2º estímulo de costas e trapézio médio (48h após quinta). Peito colado no apoio e escápulas fechando atrás.'
        },
        {
          id: 'p2_f5',
          name: 'Crucifixo Inverso na Máquina (Reforço Trapézio)',
          machine: 'Máquina Peck Deck Invertido (Apoio no Peito)',
          img: './img/c4.jpg',
          suggestedLoad: '15–25 kg (3–4 placas)',
          sets: 3,
          reps: '12–15',
          defaultReps: '15',
          rest: 60,
          tags: ['Trapézio Médio/Inf.', 'Postura'],
          cue: 'Fecha a semana reforçando a parte posterior dos ombros e trapézio médio/inferior para manter sua postura aberta e cervical protegida.'
        },
        {
          id: 'b5',
          name: 'Elevação de Joelhos na Cadeira Romana',
          machine: 'Cadeira Romana (Apoio de Antebraços)',
          img: './img/b5.jpg',
          suggestedLoad: 'Peso do corpo (controle lento)',
          sets: 3,
          reps: '12–15',
          defaultReps: '12',
          rest: 45,
          noWeight: true,
          tags: ['Core', 'Máquina'],
          cue: 'Costas totalmente apoiadas e ombros firmes longe das orelhas. Suba os joelhos devagar sem balançar o tronco.'
        }
      ],
      cardio: {
        id: 'cf',
        title: 'Cardio Final (3/3 da semana) — 15 a 20 min',
        detail: 'Esteira inclinada (4–8%), bicicleta ergométrica ou elíptico em ritmo moderado (Zona 2).'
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
    { title: 'Ombros longe das orelhas (mesmo pesado)', text: 'Ao subir cargas em peito, ombros e costas, nunca encolha o pescoço. Cabeça sempre relaxada no encosto.' },
    { title: 'Trapézio Médio/Inferior > Trapézio Superior', text: 'Evite encolhimentos pesados (comprimem a cervical). Construa trapézio com Remada Apoiada, Crucifixo Inverso e Face Pull.' },
    { title: 'Monitorar cotovelos e ombros (3x/sem)', text: 'Com Peito/Ombro/Braços 3x/sem, respeite o volume enxuto (2–3 séries) e use 1–2 reps na reserva. Se sentir pontada no cotovelo ou ombro, reduza 1 série.' },
    { title: 'Unilateral: lado mais fraco primeiro', text: 'Na escoliose (Puxada Unilateral e Glúteo na Polia), comece pelo lado menos forte e iguale peso e repetições no outro.' },
    { title: 'Regra de progressão pesada (1–2 reps na reserva)', text: 'Suba 1 placa (+2,5 a 5 kg) apenas quando fechar o teto das repetições com postura impecável e zero tensão cervical.' }
  ],

  avoidList: [
    { avoid: 'Encolhimento pesado (shrugs) e Remada alta', replace: 'Remada Apoiada, Crucifixo Inverso Máquina e Face Pull (Trapézio Médio/Inf.)' },
    { avoid: 'Puxada ou desenvolvimento atrás da nuca', replace: 'Puxada frontal neutra e Desenvolvimento Máquina pegada neutra' },
    { avoid: 'Agachamento livre com barra no pescoço', replace: 'Leg Press 45°/Horizontal, Extensora e Elevação Pélvica Máquina' },
    { avoid: 'Abdominal tradicional puxando a cabeça', replace: 'Abdominal Máquina Sentado e Cadeira Romana' },
    { avoid: 'Panturrilha em pé com peso nos ombros', replace: 'Panturrilha sentado na máquina ou no Leg Press' }
  ],

  phases: [
    {
      id: 'p1',
      label: 'Fase 1 (Concluída)',
      name: 'Adaptação e Ritmo',
      desc: 'Fase inicial concluída — ritmo de treinos e postura segura conquistados!'
    },
    {
      id: 'p2',
      label: 'Fase 2 (Atual)',
      name: 'Pesado · 100% Máquinas',
      desc: 'Treinos mais pesados (1–2 reps na reserva) com 3x Peito/Ombro/Braços/Antebraço (Seg/Qua/Sex), 2x Pernas/Glúteos (Ter/Sáb) e 2x Costas/Trapézio Médio (Qui/Sáb).'
    },
    {
      id: 'p3',
      label: 'Fase 3 (Próxima)',
      name: 'Progressão Avançada',
      desc: 'Após 6–8 semanas na Fase 2, aumentar cargas gradualmente mantendo cotovelos, ombros e cervical 100% confortáveis.'
    }
  ]
};
