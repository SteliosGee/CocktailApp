import AsyncStorage from '@react-native-async-storage/async-storage';

const CREATIONS_KEY = 'user_creations_v1';

const normalize = (raw) => {
  if (!raw || typeof raw !== 'object') return null;
  return {
    id: raw.id != null ? raw.id : Date.now(),
    name: String(raw.name || '').trim(),
    description: String(raw.description || '').trim(),
    base_spirit: String(raw.base_spirit || 'None').trim() || 'None',
    preparation_time: Number(raw.preparation_time) || 0,
    is_alcoholic: raw.is_alcoholic !== false,
    icon: raw.icon || 'cocktail',
    ingredients: Array.isArray(raw.ingredients)
      ? raw.ingredients
          .map((ing) => ({
            name: String(ing?.name || '').trim(),
            quantity: ing?.quantity != null ? String(ing.quantity).trim() : '',
            unit: ing?.unit || 'ml',
          }))
          .filter((ing) => ing.name)
      : [],
    steps: typeof raw.steps === 'string'
      ? raw.steps
      : Array.isArray(raw.steps)
        ? raw.steps.filter(Boolean).map((step, index) => `${index + 1}. ${step}`).join('\n')
        : '',
    is_custom: true,
    created_at: raw.created_at || Date.now(),
    updated_at: Date.now(),
  };
};

const loadAll = async () => {
  try {
    const raw = await AsyncStorage.getItem(CREATIONS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter(Boolean) : [];
  } catch {
    return [];
  }
};

const persist = async (list) => {
  await AsyncStorage.setItem(CREATIONS_KEY, JSON.stringify(list));
};

export const creationsService = {
  async getAll() {
    const list = await loadAll();
    return list
      .slice()
      .sort((a, b) => (b.updated_at || b.created_at || 0) - (a.updated_at || a.created_at || 0));
  },

  async getById(id) {
    const list = await loadAll();
    return list.find((c) => String(c.id) === String(id)) || null;
  },

  async save(creation) {
    const list = await loadAll();
    const normalized = normalize(creation);
    if (!normalized) throw new Error('Invalid creation');

    const index = list.findIndex((c) => String(c.id) === String(normalized.id));
    if (index >= 0) {
      normalized.created_at = list[index].created_at || normalized.created_at;
      list[index] = { ...list[index], ...normalized };
      await persist(list);
      return list[index];
    }

    const existingIds = new Set(list.map((c) => String(c.id)));
    let newId = Number(normalized.id) || Date.now();
    while (existingIds.has(String(newId))) newId += 1;
    normalized.id = newId;
    normalized.created_at = Date.now();
    normalized.updated_at = normalized.created_at;
    list.unshift(normalized);
    await persist(list);
    return normalized;
  },

  async remove(id) {
    const list = await loadAll();
    await persist(list.filter((c) => String(c.id) !== String(id)));
    return true;
  },
};

export default creationsService;
