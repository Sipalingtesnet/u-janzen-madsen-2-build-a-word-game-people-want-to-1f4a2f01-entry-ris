// Word Tide word list: a curated list of common English words (3-8 letters, lowercase,
// no duplicates) written from my own vocabulary. isWord() does a set lookup.
// LETTER_VALUES re-exported from config for the sim.

import { LETTER_VALUES } from './config.js';

export const WORDS = [
  // 3-letter words
  'the', 'and', 'for', 'are', 'but', 'not', 'you', 'all', 'any', 'can',
  'had', 'her', 'was', 'one', 'our', 'out', 'day', 'get', 'has', 'him',
  'his', 'how', 'man', 'new', 'now', 'old', 'see', 'two', 'way', 'who',
  'boy', 'did', 'its', 'let', 'may', 'say', 'she', 'too', 'use', 'sea',
  'sun', 'sky', 'oar', 'bay', 'red', 'run', 'sit', 'six', 'top', 'win',
  'yes', 'air', 'car', 'eat', 'end', 'eye', 'fly', 'fun', 'hot', 'job',
  'key', 'lie', 'lot', 'map', 'net', 'off', 'own', 'pay', 'row', 'sad',
  'tie', 'van', 'wet', 'yet', 'ago', 'arm', 'ask', 'bad', 'big', 'bit',
  'box', 'bus', 'cat', 'cow', 'cup', 'cut', 'dog', 'dry', 'egg', 'far',
  'fat', 'fig', 'fit', 'fox', 'gap', 'gas', 'god', 'gym', 'hat', 'hen',
  'ice', 'ill', 'ink', 'jar', 'jog', 'joy', 'kid', 'lab', 'leg', 'lid',
  'lip', 'mad', 'mix', 'mud', 'nap', 'oak', 'odd', 'oil', 'owl', 'pen',
  'pig', 'pot', 'raw', 'rib', 'rod', 'rug', 'sip', 'sow', 'tap', 'tea',
  'tin', 'toy', 'tub', 'urn', 'web', 'wig', 'yak', 'zoo',
  // 4-letter words
  'tide', 'wave', 'sand', 'ship', 'sail', 'boat', 'fish', 'crab', 'dock',
  'reef', 'shell', 'surf', 'swim', 'whale', 'wind', 'coral', 'drift', 'foam',
  'gull', 'kelp', 'mast', 'pearl', 'pier', 'plank', 'port', 'raft', 'rope',
  'squid', 'storm', 'wreck', 'yacht', 'deep', 'ebb', 'flood', 'gale', 'wake',
  'wharf', 'about', 'above', 'after', 'again', 'along', 'always', 'among',
  'around', 'before', 'below', 'between', 'both', 'bring', 'came', 'come',
  'could', 'every', 'first', 'found', 'from', 'give', 'going', 'good',
  'great', 'have', 'here', 'house', 'into', 'just', 'know', 'like',
  'little', 'long', 'look', 'made', 'make', 'many', 'more', 'most',
  'much', 'must', 'never', 'only', 'other', 'over', 'people', 'place',
  'right', 'said', 'same', 'should', 'some', 'still', 'such', 'take',
  'than', 'that', 'their', 'them', 'then', 'there', 'these', 'they',
  'thing', 'think', 'this', 'those', 'three', 'through', 'time', 'under',
  'very', 'want', 'water', 'well', 'were', 'what', 'when', 'where',
  'which', 'while', 'will', 'with', 'would', 'year', 'your', 'able',
  'also', 'away', 'back', 'best', 'better', 'call', 'care', 'case',
  'city', 'clear', 'cold', 'dark', 'door', 'down', 'each', 'early',
  'earth', 'easy', 'even', 'face', 'fact', 'fall', 'feel', 'field',
  'fire', 'five', 'follow', 'form', 'four', 'friend', 'full', 'game',
  'girl', 'green', 'group', 'hand', 'hard', 'head', 'hear', 'help',
  'high', 'home', 'hour', 'idea', 'keep', 'kind', 'land', 'large',
  'last', 'late', 'leave', 'left', 'less', 'life', 'light', 'line',
  'list', 'live', 'love', 'low', 'main', 'mean', 'might', 'mind',
  'miss', 'money', 'month', 'morning', 'mother', 'move', 'music', 'name',
  'near', 'need', 'next', 'night', 'number', 'often', 'open', 'order',
  'part', 'pass', 'perhaps', 'picture', 'play', 'point', 'poor', 'power',
  'pretty', 'problem', 'question', 'quick', 'quite', 'rain', 'read', 'real',
  'reason', 'remember', 'return', 'room', 'school', 'second', 'seem', 'show',
  'side', 'small', 'sound', 'speak', 'special', 'start', 'state', 'stay',
  'step', 'stop', 'story', 'street', 'strong', 'study', 'sure', 'system',
  'talk', 'tell', 'test', 'today', 'together', 'town', 'travel', 'tree',
  'true', 'try', 'turn', 'until', 'upon', 'walk', 'watch', 'white',
  'whole', 'wide', 'woman', 'word', 'work', 'world', 'write', 'young',
  'animal', 'answer', 'baby', 'ball', 'bank', 'begin', 'believe', 'black',
  'blue', 'book', 'brother', 'build', 'busy', 'buy', 'carry', 'catch',
  'center', 'certain', 'chair', 'change', 'child', 'choose', 'church', 'class',
  'clean', 'close', 'color', 'common', 'company', 'complete', 'consider', 'contain',
  'continue', 'control', 'cost', 'country', 'course', 'cover', 'cross', 'crowd',
  'decide', 'develop', 'direct', 'draw', 'dream', 'drive', 'drop', 'enough',
  'family', 'father', 'figure', 'fill', 'final', 'find', 'fine', 'finish',
  'floor', 'food', 'foot', 'force', 'forget', 'free', 'front', 'garden',
  'general', 'glass', 'gold', 'grow', 'happy', 'heart', 'heavy', 'hold',
  'hope', 'human', 'hundred', 'interest', 'join', 'laugh', 'learn', 'letter',
  'level', 'listen', 'lose', 'mark', 'market', 'match', 'measure', 'meet',
  'member', 'minute', 'modern', 'note', 'nothing', 'offer', 'page', 'paper',
  'person', 'pick', 'piece', 'plan', 'plant', 'present', 'price', 'probably',
  'produce', 'program', 'public', 'pull', 'push', 'race', 'ready', 'receive',
  'record', 'report', 'road', 'rock', 'round', 'rule', 'sell', 'send',
  'serve', 'several', 'shall', 'short', 'simple', 'since', 'sing', 'song',
  'soon', 'stand', 'star', 'table', 'teach', 'throw', 'usual', 'visit',
  'voice', 'wait', 'wall', 'war', 'warm', 'wear', 'week', 'west',
  'window', 'wish', 'aboard', 'adrift', 'ashore', 'beacon', 'breaker', 'buoy',
  'channel', 'current', 'harbour', 'lagoon', 'marina', 'paddle', 'quay', 'regatta',
  'sloop', 'spume', 'trawler', 'undertow', 'wavelet', 'zephyr', 'anchor', 'beach',
  'island', 'ocean', 'shore', 'sailor', 'voyage', 'vessel', 'rudder', 'coast',
  // 5-letter words
  'apple', 'bread', 'brick', 'brush', 'cabin', 'camel', 'candy', 'cargo',
  'chalk', 'chest', 'cliff', 'cloud', 'crane', 'crown', 'dance', 'diver',
  'dunes', 'eagle', 'flame', 'flock', 'flute', 'frame', 'frost', 'fruit',
  'ghost', 'globe', 'grape', 'grass', 'gravel', 'grove', 'honey', 'horse',
  'ivory', 'jelly', 'jewel', 'kayak', 'knife', 'ladder', 'lemon', 'lodge',
  'lunar', 'mango', 'maple', 'meadow', 'metal', 'mossy', 'olive', 'onion',
  'orbit', 'otter', 'palm', 'peach', 'pilot', 'pixel', 'plaza', 'plume',
  'pond', 'prism', 'pulse', 'quilt', 'raven', 'river', 'robin', 'rocky',
  'sandy', 'scarf', 'shark', 'siren', 'skate', 'slope', 'smile', 'snail',
  'solar', 'spark', 'spice', 'spine', 'spray', 'stone', 'straw', 'sunny',
  'swamp', 'sword', 'tiger', 'tower', 'trail', 'tribe', 'tulip', 'turtle',
  'vapor', 'vista', 'wheat', 'whirl', 'willow', 'zebra',
  // 6-letter words
  'breeze', 'canyon', 'castle', 'cobalt', 'cradle', 'crystal', 'eclipse',
  'emerald', 'forest', 'galaxy', 'glacier', 'golden', 'hollow', 'lantern',
  'lizard', 'mosaic', 'mystic', 'nectar', 'orchid', 'pebble', 'pelican',
  'penguin', 'pillar', 'planet', 'pocket', 'prairie', 'quartz', 'rabbit',
  'rainbow', 'ripple', 'rocket', 'salmon', 'sapphire', 'seagull', 'season',
  'silver', 'smooth', 'sparrow', 'spiral', 'splash', 'spring', 'squall',
  'summer', 'sunset', 'swallow', 'temple', 'thunder', 'toucan', 'tunnel',
  'valley', 'violet', 'walnut', 'wander', 'winter', 'wonder', 'yellow',
  // 7-letter words
  'aquatic', 'atoll', 'barnacle', 'bayou', 'blizzard', 'bluebird', 'boulder',
  'breezy', 'cascade', 'coconut', 'comet', 'crescent', 'drizzle', 'dolphin',
  'estuary', 'firefly', 'fisher', 'flamingo', 'foaming', 'galleon', 'gazelle',
  'glowing', 'herring', 'horizon', 'iceberg', 'islet', 'lobster', 'mackerel',
  'mangrove', 'mariner', 'mermaid', 'moonlit', 'mooring', 'nautilus', 'neptune',
  'octopus', 'oyster', 'plankton', 'porpoise', 'puffin', 'sandbar', 'seafarer',
  'seahorse', 'seawall', 'shoal', 'starfish', 'tidal', 'tropical', 'tsunami',
  'urchin', 'voyager', 'windsurf',
  // 8-letter words
  'aquarium', 'buoyancy', 'fathom', 'flotsam', 'headland', 'islander', 'keel',
  'oceanic', 'offshore', 'pelagic', 'quayside', 'sandbank', 'seawater',
  'sounding', 'surfing', 'waterway',
];

// Deduplicate while preserving order.
const seen = new Set();
export const WORD_SET = new Set();
for (const w of WORDS) {
  if (!seen.has(w)) {
    seen.add(w);
    WORD_SET.add(w);
  }
}

export function isWord(w) {
  return WORD_SET.has(w);
}

export { LETTER_VALUES };