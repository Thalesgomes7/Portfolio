// Edite aqui seus dados pessoais.
export const PROFILE = {
  name: 'Thales Gomes',
  fullName: 'THALES GOMES',
  email: 'thagomesblk28@gmail.com',
  roles: ['Desenvolvedor Web', 'Técnico em Informática para Internet', 'Líder da turma T.I.I 15'],
  intro: 'Estudante de Informática para Internet no Senac, com foco em criar interfaces claras e aplicações que resolvem problemas reais.',
  about: [
    'Sou estudante do curso Técnico em Informática para Internet no Senac e líder da turma T.I.I 15. Gosto de transformar ideias em produtos web funcionais, com atenção ao código e à experiência de quem usa.',
    'Minhas principais ferramentas são JavaScript, TypeScript, HTML, CSS e Node.js, além de Git, GitHub, Postman, Vercel e Arduino.',
  ],
  // Os links abaixo abrem direto no app/serviço de cada rede.
  social: [
    { name: 'LinkedIn', icon: 'linkedin', value: 'thales-gomes7', href: 'https://www.linkedin.com/in/thales-gomes7/' },
    { name: 'Instagram', icon: 'instagram', value: '@thgomes___', href: 'https://www.instagram.com/thgomes___/' },
    { name: 'WhatsApp', icon: 'whatsapp', value: '(11) 94531-5180', href: 'https://wa.me/5511945315180' },
    { name: 'E-mail', icon: 'gmail', value: 'thagomesblk28@gmail.com', href: 'mailto:thagomesblk28@gmail.com' },
  ],
  education: [{ icon: 'SE', title: 'Senac', sub: 'Ensino técnico · Técnico em Informática para Internet' }],
  experience: [{ icon: 'T15', title: 'Líder da turma T.I.I 15', sub: 'Senac · Informática para Internet' }],
  stats: [
    { label: 'PROJETOS', sub: 'Com demonstração online', n: 3 },
    { label: 'TECNOLOGIAS', sub: 'Que utilizo', n: 11 },
  ],
}

const M = import.meta.env.BASE_URL + 'projects/' // vídeos e capas ficam em public/projects/

export const PROJECTS = [
  {
    title: 'DriveMatch',
    kind: 'Plataforma web',
    subtitle: 'Alunos e instrutores de trânsito',
    desc: 'Plataforma que conecta quem quer tirar a CNH a instrutores credenciados pelo DETRAN.',
    long: 'Plataforma com página inicial, simulados da prova teórica e uma área para o instrutor gerenciar aulas, alunos e finanças, em uma identidade visual escura com detalhes em verde.',
    features: ['Página inicial explicando como funciona para o aluno', 'Simulados da prova teórica com filtros por dificuldade e tema', 'Painel do instrutor com aulas do dia, alunos ativos, ganhos e avaliações', 'Lista de alunos e cadastro do instrutor (categorias, dias disponíveis e localização)'],
    poster: M + 'drivematch.jpg', video: M + 'drivematch.mp4', href: 'https://tito.net.br/drivematch15/',
  },
  {
    title: 'PetCare',
    kind: 'Aplicação web',
    subtitle: 'Gestão pet simplificada',
    desc: 'Sistema para organizar a rotina de um pet shop: agendamentos, pets e tutores em um só lugar.',
    long: 'Painel de gestão para quem cuida de pets. Mostra os indicadores do dia, os próximos atendimentos e atalhos para as tarefas mais comuns, com uma interface leve e acolhedora.',
    features: ['Painel com agendamentos do dia, pets, tutores e pendências', 'Cadastro de tutores e de pets vinculados a cada tutor', 'Agenda de serviços (como banho) com horário e status', 'Busca e filtros nas listas'],
    poster: M + 'petcare.jpg', video: M + 'petcare.mp4', href: 'https://thalesgomes7.github.io/PetCare/',
  },
  {
    title: 'Neon Snake Arcade',
    kind: 'Jogo web',
    subtitle: 'Cobrinha com estética neon',
    desc: 'Jogo da cobrinha com visual de fliperama neon, moedas, power-ups, fases e recorde.',
    long: 'Releitura do clássico jogo da cobrinha com identidade retrô-neon. Você coleta moedas, cresce, sobe de fase e tenta bater o próprio recorde.',
    features: ['Pontuação, moedas, fase e recorde em tempo real', 'Power-ups de velocidade, escudo e multiplicador', 'Controles pelo teclado (WASD ou setas) e pausa com a barra de espaço', 'Botão de som e tela de game over'],
    poster: M + 'neon-snake.jpg', video: M + 'neon-snake.mp4', href: 'https://thalesgomes7.github.io/Neon-Snake/',
  },
]
