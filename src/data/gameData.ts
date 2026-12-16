import { CharacterConfig, QuizQuestion } from '../types';

export const SKIN_PALETTES = [
  { name: 'Porcelana', base: '#fde4d4', light: '#fff5ee', shade: '#e6b59c', deep: '#bd856a', blush: '#f59898', vitiligo: null },
  { name: 'Claro Quente', base: '#f7d3ae', light: '#ffe9d4', shade: '#dba174', deep: '#ad7148', blush: '#eb8888', vitiligo: null },
  { name: 'Pêssego', base: '#e8b389', light: '#f7cfad', shade: '#c48356', deep: '#945733', blush: '#d97575', vitiligo: null },
  { name: 'Dourado', base: '#c78963', light: '#dea785', shade: '#9e5f3d', deep: '#733c21', blush: '#b85a5a', vitiligo: null },
  { name: 'Caramelo', base: '#9e6346', light: '#bd8062', shade: '#78452c', deep: '#522916', blush: '#964242', vitiligo: null },
  { name: 'Cacau', base: '#754430', light: '#945d47', shade: '#542d1d', deep: '#36180c', blush: '#702e2e', vitiligo: null },
  { name: 'Vitiligo Claro', base: '#e8b389', light: '#f7cfad', shade: '#c48356', deep: '#945733', blush: '#d97575', vitiligo: '#fff2ea' },
  { name: 'Vitiligo Médio', base: '#9e6346', light: '#bd8062', shade: '#78452c', deep: '#522916', blush: '#964242', vitiligo: '#fbe0d0' },
  { name: 'Vitiligo Escuro', base: '#754430', light: '#945d47', shade: '#542d1d', deep: '#36180c', blush: '#702e2e', vitiligo: '#f5cfa8' }
];

export const EYE_PALETTES = [
  { name: 'Castanho Café', base: '#3b2018', shine: '#8c5c4a' },
  { name: 'Castanho Mel', base: '#754426', shine: '#c78a5c' },
  { name: 'Verde Esmeralda', base: '#257d56', shine: '#66c79a' },
  { name: 'Azul Safira', base: '#2d63b0', shine: '#75a8f0' },
  { name: 'Violeta', base: '#6b38ad', shine: '#b382f5' },
  { name: 'Cinza Aço', base: '#4c5563', shine: '#9aa4b5' },
  { name: 'Rosa Rubi', base: '#b53b68', shine: '#f285ad' },
  { name: 'Âmbar Dourado', base: '#c7841e', shine: '#ffd166' }
];

export const HAIR_PALETTES = [
  { name: 'Castanho Escuro', base: '#59382b', light: '#825746', high: '#a87864', shade: '#381f17' },
  { name: 'Castanho Avelã', base: '#7d4e39', light: '#ab7258', high: '#cf957a', shade: '#4d2c1e' },
  { name: 'Castanho Claro', base: '#9e6b4b', light: '#c48f6e', high: '#e0b296', shade: '#6b442c' },
  { name: 'Loiro Mel', base: '#e0aa5e', light: '#f7cf88', high: '#fff0bd', shade: '#a6712e' },
  { name: 'Loiro Baunilha', base: '#ebd098', light: '#fff0cf', high: '#ffffff', shade: '#b89861' },
  { name: 'Ruivo Cobre', base: '#ba4938', light: '#e3715f', high: '#ff9e8c', shade: '#782619' },
  { name: 'Ruivo Fogo', base: '#d93829', light: '#f56253', high: '#ff968a', shade: '#8f1b10' },
  { name: 'Rosa Morango', base: '#db588a', light: '#fc8db7', high: '#ffc2d9', shade: '#942b54' },
  { name: 'Azul Jeans', base: '#4a74ab', light: '#7aa3d9', high: '#adcfff', shade: '#28456b' },
  { name: 'Azul Royal', base: '#2c5ec2', light: '#5a8be8', high: '#94b8ff', shade: '#183778' },
  { name: 'Prata / Neve', base: '#c2c8d4', light: '#e8edf7', high: '#ffffff', shade: '#818794' },
  { name: 'Lilás Lavanda', base: '#8960c4', light: '#b690f0', high: '#dec4ff', shade: '#543487' },
  { name: 'Verde Menta', base: '#3d9979', light: '#6ac4a4', high: '#a1ebd1', shade: '#21614b' },
  { name: 'Preto Carvão', base: '#282530', light: '#474254', high: '#6b657d', shade: '#141218' }
];

export const CLOTH_PALETTES = [
  { name: 'Azul Jeans', base: '#5b8fd9', light: '#8cbaff', shade: '#365f9c' },
  { name: 'Rosa Pastel', base: '#f0b6c8', light: '#ffdeea', shade: '#ba7b90' },
  { name: 'Verde Sálvia', base: '#629455', light: '#93c486', shade: '#3c6132' },
  { name: 'Vermelho Cereja', base: '#cc3f4d', light: '#f2727f', shade: '#8a1f2a' },
  { name: 'Amarelo Mostarda', base: '#e6b847', light: '#ffe08a', shade: '#ab7f1d' },
  { name: 'Branco Creme', base: '#f2eced', light: '#ffffff', shade: '#c2b6ba' },
  { name: 'Marrom Caramelo', base: '#a16d45', light: '#cc986e', shade: '#6b4425' },
  { name: 'Lilás', base: '#9c83c9', light: '#cab3f5', shade: '#6a5296' },
  { name: 'Verde Água', base: '#418a7d', light: '#71bdb0', shade: '#25574e' },
  { name: 'Grafite', base: '#3d3b47', light: '#615e70', shade: '#212026' }
];

export const BANGS_STYLES = [
  { id: 'default', name: 'Padrão' },
  { id: 'none', name: 'Sem Franja' },
  { id: 'straight', name: 'Franja Reta' },
  { id: 'curtain', name: 'Franja Cortina' },
  { id: 'side', name: 'Franja Lateral' },
  { id: 'wispy', name: 'Franja Repicada' }
];

export const HAIR_STYLES = [
  { id: 'bald', name: 'Careca' },
  { id: 'spiky', name: 'Curto Repicado' },
  { id: 'undercut', name: 'Undercut' },
  { id: 'messy_boy', name: 'Franja Bagunçada' },
  { id: 'pompadour', name: 'Topete Clássico' },
  { id: 'mohawk', name: 'Moicano' },
  { id: 'samurai_bun', name: 'Coque Samurai' },
  { id: 'long_boy', name: 'Longo' },
  { id: 'buzzcut', name: 'Raspado / Fade' },
  { id: 'afro_round', name: 'Afro Redondo' },
  { id: 'afro_high', name: 'Black Power Alto' },
  { id: 'afro_fade', name: 'Crespo Fade' },
  { id: 'nago_short', name: 'Trança Nagô Curta' },
  { id: 'box_braids', name: 'Trança Nagô Longa' },
  { id: 'dreadlocks', name: 'Dreadlocks' },
  { id: 'afro_puffs', name: 'Afro Puffs Duplos' },
  { id: 'bob', name: 'Chanel Franja' },
  { id: 'long_wavy', name: 'Longo Ondulado' },
  { id: 'long_straight', name: 'Longo Liso' },
  { id: 'braids', name: 'Tranças Duplas' },
  { id: 'pigtails', name: 'Maria-Chiquinha' },
  { id: 'bun', name: 'Coque Alto' },
  { id: 'double_buns', name: 'Coque Duplo' },
  { id: 'curly', name: 'Cacheado Volumoso' },
  { id: 'side_braid', name: 'Trança Lateral' },
  { id: 'ponytail', name: 'Rabo de Cavalo' }
];

// Costeletas removidas; Bigode Curto, Cavanhaque e Juntos adicionados; Barba Lenhador aumentada
export const BEARD_STYLES = [
  { id: 'none', name: 'Sem Barba' },
  { id: 'stubble', name: 'Barba Por Fazer' },
  { id: 'short_mustache', name: 'Bigode Curto' },
  { id: 'goatee', name: 'Cavanhaque' },
  { id: 'mustache_goatee', name: 'Bigode + Cavanhaque' },
  { id: 'short_beard', name: 'Barba Curta' },
  { id: 'full_beard', name: 'Barba Lenhador Cheia' }
];

export const SHIRT_STYLES = [
  { id: 'tee', name: 'Camiseta Básica' },
  { id: 'collar', name: 'Camisa Social' },
  { id: 'jacket', name: 'Jaqueta Aberta' },
  { id: 'cardigan', name: 'Cardigã c/ Laço' },
  { id: 'striped', name: 'Blusa Listrada' },
  { id: 'coat', name: 'Sobretudo Botões' },
  { id: 'overalls', name: 'Jardineira Jeans' },
  { id: 'sweater', name: 'Suéter Inverno' },
  { id: 'hoodie', name: 'Moletom Canguru' },
  { id: 'vest_shirt', name: 'Colete + Camisa' },
  { id: 'cropped_jacket', name: 'Cropped + Jaqueta' },
  { id: 'off_shoulder', name: 'Ombro a Ombro' },
  { id: 'dress', name: 'Vestido Babado' },
  { id: 'sailor', name: 'Vestido Marinheiro' },
  { id: 'pinafore', name: 'Vestido Avental' },
  { id: 'gown_dress', name: 'Vestido Longo Gala' },
  { id: 'bow_dress', name: 'Vestido Laço Grande' },
  { id: 'cottage_dress', name: 'Vestido Camponesa' },
  { id: 'peterpan_dress', name: 'Vestido Gola Boneca' },
  { id: 'princess_tiered', name: 'Princesa Camadas' },
  { id: 'princess_royal', name: 'Princesa Real' }
];

export const PANTS_STYLES = [
  { id: 'jeans', name: 'Jeans Azul', type: 'pants', base: '#4e73a3', light: '#6e94c4', shade: '#314b6e' },
  { id: 'light_jeans', name: 'Jeans Claro', type: 'pants', base: '#739bc7', light: '#96bce6', shade: '#4c7099' },
  { id: 'black_pants', name: 'Calça Preta', type: 'pants', base: '#353742', light: '#525563', shade: '#1f2029' },
  { id: 'beige_pants', name: 'Calça Bege', type: 'pants', base: '#bfa684', light: '#d9c2a3', shade: '#917958' },
  { id: 'brown_pants', name: 'Calça Marrom', type: 'pants', base: '#734e3d', light: '#946a56', shade: '#4a3024' },
  { id: 'cargo_pants', name: 'Calça Cargo', type: 'cargo', base: '#586952', light: '#7b9173', shade: '#364232' },
  { id: 'wide_pants', name: 'Calça Pantalona', type: 'wide', base: '#d9cbb8', light: '#f5ece0', shade: '#a69681' },
  { id: 'shorts', name: 'Shorts Jeans', type: 'shorts', base: '#5d86ba', light: '#87b0e3', shade: '#3a5b87' },
  { id: 'pleated_skirt', name: 'Saia Pregueada', type: 'skirt', base: '#4e73a3', light: '#6e94c4', shade: '#314b6e' },
  { id: 'pink_skirt', name: 'Saia Rosa', type: 'skirt', base: '#e08ca4', light: '#f7abc0', shade: '#b05d75' },
  { id: 'lilac_skirt', name: 'Saia Lilás', type: 'skirt', base: '#9e85cc', light: '#ccb5f7', shade: '#6c5499' },
  { id: 'red_plaid_skirt', name: 'Saia Xadrez Rubi', type: 'skirt', base: '#b03b48', light: '#de6472', shade: '#731d27' },
  { id: 'dark_skirt', name: 'Saia Preta', type: 'skirt', base: '#353742', light: '#525563', shade: '#1f2029' },
  { id: 'long_skirt', name: 'Saia Longa Fluida', type: 'long_skirt', base: '#8c69b8', light: '#b896e3', shade: '#593d7d' },
  { id: 'ruffle_skirt', name: 'Saia Babado Creme', type: 'ruffle_skirt', base: '#f0e6dc', light: '#ffffff', shade: '#c4b3a3' }
];

export const SHOES_STYLES = [
  { id: 'sport_sneaker', name: 'Tênis Esportivo', shape: 'sneaker', base: '#4a7ec2', detail: '#ffffff', sole: '#d9e2ec' },
  { id: 'red_sneaker', name: 'Tênis Vermelho', shape: 'sneaker', base: '#c93b4b', detail: '#ffffff', sole: '#e8e8e8' },
  { id: 'high_top', name: 'All Star Cano Alto', shape: 'high_top', base: '#2b2930', detail: '#ffffff', sole: '#f2f2f2' },
  { id: 'combat_boot', name: 'Coturno Fivelas', shape: 'tall_boot', base: '#2e2b33', detail: '#ffd166', sole: '#17151a' },
  { id: 'brown_boot', name: 'Bota Country', shape: 'tall_boot', base: '#7d4932', detail: '#c98a5b', sole: '#3d2114' },
  { id: 'fur_boot', name: 'Bota c/ Pelúcia', shape: 'fur_boot', base: '#b5845c', detail: '#fff8f0', sole: '#6b472b' },
  { id: 'oxford_shoe', name: 'Sapato Social', shape: 'oxford', base: '#4a2e22', detail: '#8c5d47', sole: '#24140e' },
  { id: 'mary_jane', name: 'Boneca c/ Tira', shape: 'mary_jane', base: '#d96286', detail: '#ffffff', sole: '#7a2942' },
  { id: 'black_flat', name: 'Sapatilha Laço', shape: 'flat_bow', base: '#322f38', detail: '#ff7eb9', sole: '#18161c' },
  { id: 'ballet_flat', name: 'Sapatilha Fitas', shape: 'ballet_flat', base: '#f2b8ca', detail: '#d96286', sole: '#9e4762' },
  { id: 'high_heel_red', name: 'Salto Alto Rubi', shape: 'high_heel', base: '#c92a42', detail: '#ff85a1', sole: '#590d19' },
  { id: 'high_heel_gold', name: 'Salto Alto Cristal', shape: 'high_heel', base: '#e8c56b', detail: '#ffffff', sole: '#8a6b24' },
  { id: 'sandal', name: 'Sandália Gladiadora', shape: 'sandal', base: '#c79363', detail: '#ffd166', sole: '#6e4928' },
  { id: 'bear_slipper', name: 'Pantufa Ursinho', shape: 'slipper', base: '#8c583a', detail: '#f5cfa8', sole: '#4d2d1b' },
  { id: 'stocking_flat', name: 'Meia + Sapatilha', shape: 'stockings', base: '#35323b', detail: '#ffffff', sole: '#1a181f' }
];

export const HAT_STYLES = [
  { id: 'none', name: 'Nenhum' },
  { id: 'big_bow', name: 'Laço de Fita Grande', base: '#d9385a', light: '#ff7593', detail: '#991b36' },
  { id: 'pink_bow', name: 'Laço Rosa Pastel', base: '#f285ac', light: '#ffc2d9', detail: '#bf4d77' },
  { id: 'sunhat', name: 'Chapéu de Palha', base: '#e3bb78', light: '#f7d89e', detail: '#a3493d' },
  { id: 'cap_blue', name: 'Boné Azul', base: '#3b6db5', light: '#6494db', detail: '#ffd166' },
  { id: 'cap_red', name: 'Boné Vermelho', base: '#cc4553', light: '#f06e7b', detail: '#ffffff' },
  { id: 'beanie', name: 'Gorro c/ Pompom', base: '#bd3744', light: '#e35d6a', detail: '#ffffff' },
  { id: 'beret', name: 'Boina Francesa', base: '#785442', light: '#a37762', detail: '#4d3326' },
  { id: 'tophat', name: 'Cartola Clássica', base: '#2b2833', light: '#4d4859', detail: '#d9385a' },
  { id: 'witch', name: 'Chapéu de Bruxa', base: '#503d69', light: '#735b94', detail: '#ffd166' },
  { id: 'bear', name: 'Touca de Ursinho', base: '#915c3d', light: '#b57b59', detail: '#e3b298' },
  { id: 'crown', name: 'Coroa Real', base: '#f7c545', light: '#ffe38f', detail: '#e63946' },
  { id: 'bunny', name: 'Orelhas de Coelho', base: '#f7e8ec', light: '#ffffff', detail: '#f59eb5' },
  { id: 'cat', name: 'Orelhas de Gato', base: '#35323b', light: '#585361', detail: '#ff85b3' },
  { id: 'flowers', name: 'Coroa de Flores', base: '#5f9152', light: '#87bd79', detail: '#ff85b3' },
  { id: 'headphones', name: 'Headphone Gamer', base: '#3d3b47', light: '#615e70', detail: '#6ef3d6' }
];

export const GLASSES_STYLES = [
  { id: 'none', name: 'Nenhum' },
  { id: 'round', name: 'Óculos Redondo' },
  { id: 'dark', name: 'Óculos Escuros' },
  { id: 'heart', name: 'Óculos Coração' },
  { id: 'aviator', name: 'Óculos Aviador' },
  { id: 'cateye', name: 'Óculos Gatinho' },
  { id: 'square', name: 'Óculos Quadrado' },
  { id: 'star', name: 'Óculos Estrela' },
  { id: 'monocle', name: 'Monóculo Dourado' },
  { id: 'visor', name: 'Viseira Neon' }
];

export const BAG_STYLES = [
  { id: 'none', name: 'Nenhum' },
  { id: 'rose', name: 'Rosa Vermelha', base: '#e62e53', detail: '#4a9e48' },
  { id: 'floating_heart', name: 'Coração na Mão', base: '#ff4d94', detail: '#ffc2d9' },
  { id: 'bouquet', name: 'Buquê de Flores', base: '#ff4d94', detail: '#4a9e48' },
  { id: 'teddy_bear', name: 'Urso de Pelúcia', base: '#9e6540', detail: '#f5cfa8' },
  { id: 'magic_wand', name: 'Varinha Estrela', base: '#ffd166', detail: '#ff7eb9' },
  { id: 'gamepad', name: 'Controle Gamer', base: '#3d3b47', detail: '#6ef3d6' },
  { id: 'boba_tea', name: 'Copo Boba Tea', base: '#d9a373', detail: '#ffffff' },
  { id: 'shoulder_bag', name: 'Bolsa Tiracolo', base: '#9e6840', detail: '#ffd166' },
  { id: 'cat_purse', name: 'Bolsa de Gatinho', base: '#ff85b3', detail: '#ffd166' },
  { id: 'dog_purse', name: 'Bolsa de Cachorrinho', base: '#c98e5b', detail: '#59382b' }
];

export const PCD_STYLES = [
  { id: 'none', name: 'Nenhum' },
  { id: 'bionic_left', name: 'Braço Biônico Esq.' },
  { id: 'bionic_right', name: 'Braço Biônico Dir.' },
  { id: 'bionic_both', name: '2 Braços Biônicos' },
  { id: 'bionic_leg', name: 'Perna Mecânica' },
  { id: 'bionic_full', name: 'Braço + Perna Biônica' },
  { id: 'wheelchair', name: 'Cadeira de Rodas' },
  { id: 'hearing_aid', name: 'Aparelho Auditivo' },
  { id: 'crutch', name: 'Muleta / Bengala' }
];

export const GEEK_ITEMS = [
  { id: 'naruto_bandana', name: 'Bandana Naruto (Konoha)' },
  { id: 'shuriken', name: 'Shuriken Ninja na Mão' },
  { id: 'scarf_gryffindor', name: 'Cachecol Grifinória' },
  { id: 'scarf_slytherin', name: 'Cachecol Sonserina' },
  { id: 'scarf_ravenclaw', name: 'Cachecol Corvinal' },
  { id: 'scarf_hufflepuff', name: 'Cachecol Lufa-Lufa' },
  { id: 'harry_scar', name: 'Cicatriz Raio + Óculos' },
  { id: 'elf_ears', name: 'Orelhas de Elfo' }
];

export const DEFAULT_P1: CharacterConfig = {
  name: 'Você',
  gender: 'male',
  skin: 0,
  eyeColor: 0,
  rightEyeColor: 0,
  hairStyle: 1,
  bangsStyle: 0,
  hairColor: 0,
  beardStyle: 0,
  beardColor: 0,
  shirtStyle: 0,
  shirtColor: 0,
  pantsStyle: 0,
  shoesStyle: 0,
  hatStyle: 0,
  glassesStyle: 0,
  bagStyle: 0,
  pcdStyle: 0,
  geekItems: []
};

export const DEFAULT_P2: CharacterConfig = {
  name: 'Meu Amor',
  gender: 'female',
  skin: 1,
  eyeColor: 2,
  rightEyeColor: 2,
  hairStyle: 17,
  bangsStyle: 0,
  hairColor: 1,
  beardStyle: 0,
  beardColor: 1,
  shirtStyle: 12,
  shirtColor: 1,
  pantsStyle: 0,
  shoesStyle: 10,
  hatStyle: 1,
  glassesStyle: 0,
  bagStyle: 1,
  pcdStyle: 0,
  geekItems: []
};

export const DEFAULT_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    cat: 'Rotina',
    type: 'choice',
    text: 'Qual o programa perfeito de sexta à noite?',
    options: ['Filme em casa', 'Sair para jantar', 'Barzinho / rolê', 'Dormir cedo'],
    active: true
  },
  {
    id: 'q2',
    cat: 'Gosto',
    type: 'choice',
    text: 'Qual é a comida que nunca falha?',
    options: ['Pizza', 'Hambúrguer', 'Massa / Macarrão', 'Comida japonesa'],
    active: true
  },
  {
    id: 'q3',
    cat: 'Viagem',
    type: 'choice',
    text: 'Qual destino combina mais com uma viagem a dois?',
    options: ['Praia', 'Montanha / Frio', 'Cidade grande', 'Campo / Cabana'],
    active: true
  },
  {
    id: 'q4',
    cat: 'Estilo',
    type: 'choice',
    text: 'Qual cor mais combina com o estilo da pessoa?',
    options: ['Preto', 'Rosa', 'Azul', 'Roxo'],
    active: true
  },
  {
    id: 'q5',
    cat: 'Manias',
    type: 'choice',
    text: 'Como costuma ser o humor logo ao acordar?',
    options: ['Animado(a)', 'Na paz / calmo(a)', 'Precisa de café', 'Sonolento(a)'],
    active: true
  },
  {
    id: 'q6',
    cat: 'Carinho',
    type: 'choice',
    text: 'Qual forma de carinho mais marca no dia a dia?',
    options: ['Abraço apertado', 'Mensagens fofas', 'Elogios sinceros', 'Tempo de qualidade'],
    active: true
  },
  {
    id: 'q7',
    cat: 'Entretenimento',
    type: 'choice',
    text: 'Qual tipo de história prende mais a atenção?',
    options: ['Romance', 'Comédia', 'Mistério / Suspense', 'Aventura / Fantasia'],
    active: true
  },
  {
    id: 'q8',
    cat: 'Bebida',
    type: 'choice',
    text: 'O que acompanha melhor um lanche ou tarde livre?',
    options: ['Café', 'Refrigerante', 'Suco', 'Chá / Água'],
    active: true
  },
  {
    id: 'q9',
    cat: 'Personalidade',
    type: 'choice',
    text: 'Diante de um imprevisto, qual é a reação mais comum?',
    options: ['Resolve na hora', 'Ri de nervoso', 'Pede ajuda', 'Respira e planeja'],
    active: true
  },
  {
    id: 'q10',
    cat: 'Casal',
    type: 'choice',
    text: 'Qual o maior ponto forte da conexão de vocês?',
    options: ['Parceria', 'Risadas', 'Conversa', 'Sintonia'],
    active: true
  }
];