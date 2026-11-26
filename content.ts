export interface Area {
  id: number
  name: string
  hint: string
}

export const AREAS: Area[] = [
  { id: 1, name: 'Saúde e corpo', hint: 'Como você se sente em relação à sua saúde, à sua energia, ao seu sono e aos cuidados com o seu corpo?' },
  { id: 2, name: 'Emoções', hint: 'Como está a sua relação com o que você sente e a forma como lida com as suas emoções?' },
  { id: 3, name: 'Autoestima', hint: 'Como você se vê, se trata e se valoriza no dia a dia?' },
  { id: 4, name: 'Família e filhos', hint: 'Como você se sente nas suas relações familiares e, se for o seu caso, na maternidade?' },
  { id: 5, name: 'Amizades e relações', hint: 'Como estão as suas amizades, os seus vínculos e a qualidade das suas relações?' },
  { id: 6, name: 'Trabalho e finanças', hint: 'Como você se sente em relação ao seu trabalho, à sua organização financeira e à sua realização?' },
  { id: 7, name: 'Lazer e descanso', hint: 'Quanto espaço existe, na sua rotina, para descansar, se divertir e desfrutar da vida?' },
  { id: 8, name: 'Tempo para mim', hint: 'Quanto tempo e atenção você tem dedicado a si mesma, às suas necessidades e às suas vontades?' },
]

export interface Question {
  key: string
  text: string
}

export const INITIAL_QUESTIONS: Question[] = [
  { key: 'q1', text: 'Qual área da sua vida mais precisa da sua atenção neste momento?' },
  { key: 'q2', text: 'Qual área está melhor do que você imaginava?' },
  { key: 'q3', text: 'O que você percebe ao olhar para sua roda como um todo?' },
  { key: 'q4', text: 'Qual pequeno passo você pode dar para cuidar melhor de si?' },
]

export const FINAL_QUESTIONS: Question[] = [
  { key: 'f1', text: 'O que mudou na maneira como você olha para si mesma?' },
  { key: 'f2', text: 'O que você descobriu sobre suas necessidades?' },
  { key: 'f3', text: 'Qual cuidado deseja manter daqui para frente?' },
]

export const INTRO_TEXT = [
  'A Roda da Vida é uma ferramenta de autoconhecimento que nos convida a olhar para diferentes áreas da nossa vida e perceber como estamos nos sentindo em relação a cada uma delas.',
  'Na correria da rotina, muitas vezes cuidamos de tantas responsabilidades, pessoas e compromissos que deixamos de perceber como estamos cuidando de nós mesmas.',
  'Este exercício é um convite para fazer uma pausa, olhar para sua vida com mais consciência e identificar quais áreas precisam de mais atenção neste momento.',
  'Não existe nota certa ou errada. O objetivo não é alcançar a perfeição, mas reconhecer como você se sente hoje e identificar pequenos caminhos para construir uma vida mais equilibrada e alinhada com aquilo que é importante para você.',
]

export const RESULT_MESSAGE =
  'Olhar para si também é uma forma de cuidado. Você não precisa mudar tudo de uma vez. Comece reconhecendo o que precisa de atenção e permita-se dar pequenos passos em direção a uma vida mais equilibrada.'

export const COMPARE_MESSAGE =
  'Mais importante do que comparar números é reconhecer o que você descobriu sobre si mesma durante esse processo. Talvez algumas áreas tenham mudado, outras permaneçam iguais. O importante é que você tenha reservado um tempo para olhar para si.'

export const WHY_BENEFITS = [
  'Identificar áreas que estão recebendo pouca atenção.',
  'Reconhecer necessidades que estão sendo negligenciadas.',
  'Perceber desequilíbrios entre responsabilidades e autocuidado.',
  'Refletir sobre prioridades e valores pessoais.',
  'Identificar possibilidades de mudança e desenvolvimento.',
]
