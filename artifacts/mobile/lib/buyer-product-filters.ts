import { buyerExportCategories } from './buyer-export-categories.ts';

type Json = Record<string, unknown>;

function record(value: unknown): Json {
  return value && typeof value === 'object' && !Array.isArray(value) ? value as Json : {};
}

function first(row: Json, keys: string[]): string {
  for (const key of keys) {
    const value = row[key];
    if (typeof value === 'string' && value.trim()) return value.trim();
    if (typeof value === 'number' && Number.isFinite(value)) return String(value);
  }
  return '';
}

function amount(row: Json, keys: string[]): number | null {
  for (const key of keys) {
    const value = readValue(row, key);
    if (typeof value === 'number' && Number.isFinite(value)) return value;
    if (typeof value === 'string' && value.trim() && Number.isFinite(Number(value))) return Number(value);
  }
  return null;
}

function list(value: unknown): Json[] {
  return Array.isArray(value) ? value.map(record) : [];
}

function readValue(row: Json, path: string): unknown {
  return path.split('.').reduce<unknown>((value, key) => record(value)[key], row);
}

function categoryName(product: Json): string {
  const category = product.category;
  if (typeof category === 'string' && category.trim()) return category.trim();
  return first(record(category), ['name']) || first(product, ['category_name', 'subcategory', 'sub_category']) || 'General';
}

export type BuyerProductCategory = { name: string; subcategories: string[] };

export const BUYER_PRODUCT_CATEGORY_TREE: BuyerProductCategory[] = buyerExportCategories.map(category => ({
  name: category.title,
  subcategories: [...category.subcategories],
}));

const CATEGORY_ALIASES: Record<string, string[]> = Object.fromEntries(
  buyerExportCategories.map(category => [
    category.title,
    [category.title, ...category.aliases, ...category.subcategories],
  ]),
);

const SUBCATEGORY_ALIASES: Record<string, string[]> = {
  'Maize / Corn': ['maize', 'corn', 'yellow maize'],
  'Fresh Fruits': ['fruit', 'mango', 'kinnow', 'orange'],
  'Fresh Vegetables': ['vegetable', 'vegetables', 'onion', 'onions'],
  'Potatoes & Tubers': ['potato', 'tuber', 'root', 'yam'],
  'Mangoes': ['mango'],
  'Onions': ['onion'],
  'Sesame Seeds': ['sesame', 'sesame seed'],
  'Chickpeas': ['chickpea', 'gram', 'chana'],
  'Lentils': ['lentil', 'daal', 'dal'],
  'Sunflower Seeds': ['sunflower seed'],
  'Mustard Seeds': ['mustard seed'],
  'Flaxseeds': ['flax', 'linseed'],
  'Pumpkin Seeds': ['pumpkin seed'],
  'Chia Seeds': ['chia seed'],
  'Chilli': ['chili', 'chilli products', 'chili products'],
  'Chilli Products': ['chili', 'chilli'],
  'Cumin': ['cumin seed', 'cumin seeds'],
  'Edible Oils': ['edible oil', 'oil and fat'],
  'Other Vegetable Oils': ['vegetable oil', 'other vegetable oil'],
  'Other Cereals': ['other cereal', 'barley', 'sorghum', 'millet'],
  'Other Oilseeds': ['other oilseed'],
  'Canned & Preserved Foods': ['canned food', 'preserved food'],
  'Ready-to-Cook Foods': ['ready to cook'],
  'Fodder & Hay': ['fodder', 'hay'],
  'Natural Fiber Products': ['natural fiber', 'natural fibre'],
  'Agricultural Fiber Products': ['agricultural fiber', 'agricultural fibre'],
  'Salt & Mineral Salts': ['salt', 'mineral salt'],
};

export type BuyerProductFilterState = {
  category: string;
  subcategory: string;
  productType: string;
  origin: string;
  supplierLocation: string;
  moqMinMt: string;
  capacityMinMt: string;
  capacityMaxMt: string;
  priceMin: string;
  priceMax: string;
  currency: string;
  tradeTerm: string;
  packaging: string;
  qualityGrade: string;
  specification: string;
  certification: string;
  supplierType: string;
  availability: string;
  shipmentMethod: string;
  customPackagingOnly: boolean;
  privateLabelOnly: boolean;
  verifiedSupplierOnly: boolean;
};

export function emptyBuyerProductFilters(): BuyerProductFilterState {
  return {
    category: '',
    subcategory: '',
    productType: '',
    origin: '',
    supplierLocation: '',
    moqMinMt: '',
    capacityMinMt: '',
    capacityMaxMt: '',
    priceMin: '',
    priceMax: '',
    currency: '',
    tradeTerm: '',
    packaging: '',
    qualityGrade: '',
    specification: '',
    certification: '',
    supplierType: '',
    availability: '',
    shipmentMethod: '',
    customPackagingOnly: false,
    privateLabelOnly: false,
    verifiedSupplierOnly: false,
  };
}

function subcategoryForRoute(category: BuyerProductCategory, value: string): string | undefined {
  const key = normalized(value);
  return category.subcategories.find(subcategory => (
    normalized(subcategory) === key
    || (SUBCATEGORY_ALIASES[subcategory] ?? []).some(alias => normalized(alias) === key)
  ));
}

function categoryParentForValue(value: string): string | undefined {
  const key = normalized(value);
  if (!key) return undefined;
  for (const category of buyerExportCategories) {
    if (
      normalized(category.title) === key
      || category.aliases.some(alias => normalized(alias) === key)
      || category.subcategories.some(subcategory => (
        normalized(subcategory) === key
        || (SUBCATEGORY_ALIASES[subcategory] ?? []).some(alias => normalized(alias) === key)
      ))
    ) return category.title;
  }
  return undefined;
}

export function mergeBuyerProductCategories(apiCategories: Json[]): BuyerProductCategory[] {
  const result = BUYER_PRODUCT_CATEGORY_TREE.map(item => ({ ...item, subcategories: [...item.subcategories] }));
  for (const category of apiCategories) {
    const name = first(category, ['name', 'label', 'title']);
    if (!name) continue;
    if (categoryParentForValue(name)) continue;
    if (!result.some(item => normalized(item.name) === normalized(name))) result.push({ name, subcategories: [] });
  }
  return result;
}

export function filtersFromBuyerCategoryRoute(value: string): Pick<BuyerProductFilterState, 'category' | 'subcategory'> {
  const key = normalized(value);
  if (!key || key === 'all' || key === 'all products' || key === 'all categories') {
    return { category: '', subcategory: '' };
  }
  for (const category of BUYER_PRODUCT_CATEGORY_TREE) {
    const subcategory = subcategoryForRoute(category, value);
    if (subcategory) return { category: category.name, subcategory };
  }
  for (const category of BUYER_PRODUCT_CATEGORY_TREE) {
    if (categoryParentForValue(value) === category.name) {
      return { category: category.name, subcategory: '' };
    }
  }
  return { category: value, subcategory: '' };
}

function normalized(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

function fieldValues(product: Json, keys: string[]): string[] {
  const result: string[] = [];
  for (const key of keys) {
    const value = readValue(product, key);
    if (Array.isArray(value)) {
      for (const item of value) {
        if (typeof item === 'string' && item.trim()) result.push(item.trim());
        else {
          const name = first(record(item), ['name', 'label', 'value']);
          if (name) result.push(name);
        }
      }
    } else if (typeof value === 'string' && value.trim()) {
      result.push(value.trim());
    } else if (typeof value === 'number' || typeof value === 'boolean') {
      result.push(String(value));
    } else {
      const name = first(record(value), ['name', 'label', 'value']);
      if (name) result.push(name);
    }
  }
  return Array.from(new Set(result));
}

function specs(product: Json): string[] {
  return list(record(product).specs ?? record(product).specifications)
    .map(item => `${first(item, ['label', 'name', 'key'])} ${first(item, ['value'])}`.trim())
    .filter(Boolean);
}

function apiCategoryFields(product: Json, apiCategories: Json[]): string[] {
  const row = record(product);
  const category = record(row.category);
  const categoryId = first(row, ['category_id', 'categoryId', 'product_category_id']) || first(category, ['id']);
  if (!categoryId) return [];
  const relatedCategory = apiCategories.find(item => {
    const id = first(item, ['id', 'category_id']);
    return id && id === categoryId;
  });
  if (!relatedCategory) return [];
  const parentId = first(relatedCategory, ['parent_id', 'parentId']);
  const parentCategory = parentId
    ? apiCategories.find(item => first(item, ['id', 'category_id']) === parentId)
    : undefined;
  return [
    first(relatedCategory, ['name', 'label', 'title']),
    first(record(relatedCategory.parent), ['name', 'label', 'title']),
    first(parentCategory ?? {}, ['name', 'label', 'title']),
  ].filter(Boolean);
}

function categoryFields(product: Json, apiCategories: Json[] = []): string[] {
  const category = record(product).category;
  return [
    categoryName(product),
    ...fieldValues(product, ['category_name', 'categoryName', 'subcategory', 'sub_category', 'subcategory_name', 'categories']),
    ...fieldValues(record(category), ['name', 'label']),
    ...fieldValues(record(record(category).parent), ['name', 'label']),
    ...apiCategoryFields(product, apiCategories),
  ].filter(Boolean);
}

function inferCategoryFromProduct(product: Json): string | undefined {
  const title = normalized(first(product, ['name', 'title']));
  const details = normalized([
    first(product, ['short_description', 'shortDescription']),
    first(product, ['description']),
    first(product, ['product_type', 'productType', 'type']),
  ].join(' '));
  if (!title && !details) return undefined;

  const ranked = buyerExportCategories.map(category => {
    let score = 0;
    const terms = [
      ...(CATEGORY_ALIASES[category.title] ?? [category.title]),
      ...category.subcategories.flatMap(subcategory => SUBCATEGORY_ALIASES[subcategory] ?? []),
    ];
    for (const term of terms) {
      const key = normalized(term);
      if (key.length < 3) continue;
      if (title.includes(key)) score = Math.max(score, 100 + key.length);
      else if (details.includes(key)) score = Math.max(score, key.length);
    }
    return { name: category.title, score };
  }).filter(item => item.score > 0).sort((left, right) => right.score - left.score);

  if (ranked.length === 0 || ranked[0].score === ranked[1]?.score) return undefined;
  return ranked[0].name;
}

function primaryBuyerProductCategory(product: Json, apiCategories: Json[] = []): string | undefined {
  const categoryValues = categoryFields(product, apiCategories)
    .filter(value => normalized(value) && normalized(value) !== 'general');
  for (const value of categoryValues) {
    const canonical = categoryParentForValue(value);
    if (canonical) return canonical;
  }
  if (categoryValues.length > 0) return categoryValues[0];
  return inferCategoryFromProduct(product);
}

function productText(product: Json, apiCategories: Json[] = []): string {
  return [
    first(product, ['name']),
    first(product, ['short_description', 'shortDescription']),
    first(product, ['description']),
    first(product, ['sku']),
    ...categoryFields(product, apiCategories),
    ...fieldValues(product, ['product_type', 'type', 'origin', 'supplier_location', 'supplier_location_name', 'supplier.location', 'supplier.country', 'supplier.city', 'supplier.type']),
    ...fieldValues(product, ['certifications', 'packaging_options', 'incoterms', 'trade_terms', 'delivery_terms']),
    ...specs(product),
  ].join(' ').toLowerCase();
}

function matchesAny(value: string, candidates: string[], aliases: string[] = []): boolean {
  const text = normalized(value);
  const choices = [...candidates, ...aliases].map(normalized).filter(Boolean);
  return choices.some(candidate => text.includes(candidate));
}

function matchesCategory(product: Json, category: string, subcategory: string, apiCategories: Json[]): boolean {
  const selectedCategory = categoryParentForValue(category) ?? category;
  const selectedKey = normalized(selectedCategory);
  const text = productText(product, apiCategories);
  const productCategory = primaryBuyerProductCategory(product, apiCategories);
  const parentMatched = !category
    || normalized(productCategory ?? '') === selectedKey;
  if (!parentMatched) return false;
  if (!subcategory) return true;
  const childAliases = SUBCATEGORY_ALIASES[subcategory] ?? [subcategory];
  return matchesAny(text, [subcategory], childAliases);
}

function numericInput(value: string): number | null {
  const normalizedValue = value.trim().replace(/,/g, '');
  if (!normalizedValue) return null;
  const parsed = Number(normalizedValue);
  return Number.isFinite(parsed) ? parsed : null;
}

function numericQuantity(product: Json, keys: string[]): number | null {
  const direct = amount(product, keys);
  if (direct !== null) return direct;
  for (const value of fieldValues(product, keys)) {
    const match = value.replace(/,/g, '').match(/-?\d+(?:\.\d+)?/);
    if (match) return Number(match[0]);
  }
  return null;
}

function approximateMetricTons(value: string): number | null {
  const match = value.replace(/,/g, '').match(/(?:~|about|approx(?:imately)?\s*)?\s*(\d+(?:\.\d+)?)\s*(?:mt|metric\s*tons?)/i);
  return match ? Number(match[1]) : null;
}

function fieldBoolean(product: Json, keys: string[]): boolean | null {
  for (const key of keys) {
    const value = readValue(product, key);
    if (typeof value === 'boolean') return value;
    if (typeof value === 'number' && (value === 0 || value === 1)) return value === 1;
    if (typeof value === 'string') {
      const text = value.trim().toLowerCase();
      if (['1', 'true', 'yes', 'available', 'verified', 'ready'].includes(text)) return true;
      if (['0', 'false', 'no', 'unavailable', 'unverified', 'not ready'].includes(text)) return false;
    }
  }
  return null;
}

function productAvailability(product: Json): string[] {
  const values = fieldValues(product, ['availability', 'availability_status', 'stock_status', 'order_availability']);
  const result = [...values];
  const readyStock = fieldBoolean(product, ['ready_stock', 'in_stock', 'is_available', 'supplier.ready_stock']);
  const stock = amount(product, ['stock', 'available_stock', 'supplier.available_stock']);
  if (readyStock === true || (readyStock === null && stock !== null && stock > 0)) result.push('Ready Stock');
  if (fieldBoolean(product, ['made_to_order', 'is_made_to_order']) === true || values.some(value => /made[\s-]*to[\s-]*order/i.test(value))) {
    result.push('Made to Order');
  }
  return result;
}

export type BuyerProductFacet =
  | 'productType'
  | 'origin'
  | 'supplierLocation'
  | 'currency'
  | 'tradeTerm'
  | 'packaging'
  | 'qualityGrade'
  | 'certification'
  | 'supplierType'
  | 'availability'
  | 'shipmentMethod';

export function buyerProductFacetValues(products: Json[], facet: BuyerProductFacet): string[] {
  const values = products.flatMap(product => {
    switch (facet) {
      case 'productType':
        return fieldValues(product, ['product_type', 'productType', 'type_of_product']);
      case 'origin':
        return fieldValues(product, ['origin', 'country_of_origin', 'origin_country']);
      case 'supplierLocation':
        return fieldValues(product, ['supplier_location', 'supplier_location_name', 'supplier_country', 'supplier_city', 'supplier.location', 'supplier.country', 'supplier.city', 'supplier.address', 'company.country', 'company.city']);
      case 'currency':
        return fieldValues(product, ['currency']);
      case 'tradeTerm':
        return fieldValues(product, ['incoterms', 'incoterm', 'trade_terms', 'delivery_terms']);
      case 'packaging':
        return fieldValues(product, ['packaging_options', 'packaging_type', 'packaging']);
      case 'qualityGrade':
        return [
          ...fieldValues(product, ['quality_grade', 'grade']),
          ...specs(product).filter(value => /\bgrade\b/i.test(value)).map(value => value.replace(/^.*?\bgrade\b\s*/i, '')),
        ];
      case 'certification':
        return fieldValues(product, ['certifications', 'standards', 'quality_certifications']);
      case 'supplierType':
        return fieldValues(product, ['supplier_type', 'seller_type', 'supplier.supplier_type', 'supplier.type']);
      case 'availability':
        return productAvailability(product);
      case 'shipmentMethod':
        return fieldValues(product, ['shipment_method', 'shipping_method', 'transport_mode']);
    }
  }).filter(Boolean);
  return Array.from(new Set(values)).sort((a, b) => a.localeCompare(b));
}

export function buyerProductFilterCount(filters: BuyerProductFilterState): number {
  const values = Object.values(filters);
  return values.filter(value => typeof value === 'boolean' ? value : Boolean(value.trim())).length;
}

export function buyerHomeProductKey(product: Json): string {
  const id = first(product, ['id', 'sku']).toLowerCase();
  if (id) return `product:${id}`;
  return `${categoryName(product).toLowerCase()}:${first(product, ['name']).toLowerCase()}`;
}

export function buyerHomeMainProducts(products: Json[], productLimit = Number.MAX_SAFE_INTEGER): Json[] {
  const limit = Math.max(0, Math.floor(productLimit));
  if (limit === 0) return [];
  const seen = new Set<string>();
  const mainProducts: Json[] = [];
  for (const product of products) {
    if (fieldBoolean(product, ['featured']) !== true) continue;
    const key = buyerHomeProductKey(product);
    if (seen.has(key)) continue;
    seen.add(key);
    mainProducts.push(product);
    if (mainProducts.length >= limit) break;
  }
  return mainProducts;
}

const BUYER_HOME_CATEGORY_PRIORITY: string[] = buyerExportCategories.map(category => category.title);

function orderedBuyerHomeCategories(products: Json[], apiCategories: Json[]): BuyerProductCategory[] {
  const productCategories = products
    .map(product => primaryBuyerProductCategory(product, apiCategories))
    .filter((name): name is string => Boolean(name))
    .map(name => ({ name }));
  return mergeBuyerProductCategories([...apiCategories, ...productCategories])
    .map((category, index) => ({ category, index }))
    .sort((left, right) => {
      const leftPriority = BUYER_HOME_CATEGORY_PRIORITY.indexOf(left.category.name);
      const rightPriority = BUYER_HOME_CATEGORY_PRIORITY.indexOf(right.category.name);
      const leftOrder = leftPriority < 0 ? BUYER_HOME_CATEGORY_PRIORITY.length : leftPriority;
      const rightOrder = rightPriority < 0 ? BUYER_HOME_CATEGORY_PRIORITY.length : rightPriority;
      return leftOrder - rightOrder || left.index - right.index;
    })
    .map(({ category }) => category);
}

export function buyerHomeCategoryLabel(name: string): string {
  return name;
}

export function buyerHomeCategories(products: Json[], apiCategories: Json[]): BuyerProductCategory[] {
  return orderedBuyerHomeCategories(products, apiCategories).filter(category => {
    const categoryFilter = filtersFromBuyerCategoryRoute(category.name);
    return filterBuyerProducts(products, { ...emptyBuyerProductFilters(), ...categoryFilter }, '', apiCategories).length > 0;
  });
}

export function filterBuyerProducts(
  products: Json[],
  filters: BuyerProductFilterState,
  search = '',
  apiCategories: Json[] = [],
): Json[] {
  const term = search.trim().toLowerCase();
  const minMoq = numericInput(filters.moqMinMt);
  const minCapacity = numericInput(filters.capacityMinMt);
  const maxCapacity = numericInput(filters.capacityMaxMt);
  const minPrice = numericInput(filters.priceMin);
  const maxPrice = numericInput(filters.priceMax);
  const specTerm = filters.specification.trim().toLowerCase();
  const locationTerm = filters.supplierLocation.trim().toLowerCase();
  return products.filter(product => {
    if (!matchesCategory(product, filters.category, filters.subcategory, apiCategories)) return false;
    if (term && !productText(product, apiCategories).includes(term)) return false;
    if (filters.productType && !matchesAny(fieldValues(product, ['product_type', 'productType', 'type_of_product']).join(' '), [filters.productType])) return false;
    if (filters.origin && !fieldValues(product, ['origin', 'country_of_origin', 'origin_country']).some(value => normalized(value) === normalized(filters.origin))) return false;
    if (locationTerm && !fieldValues(product, ['supplier_location', 'supplier_location_name', 'supplier_country', 'supplier_city', 'supplier.location', 'supplier.country', 'supplier.city', 'supplier.address', 'company.country', 'company.city']).join(' ').toLowerCase().includes(locationTerm)) return false;
    const moq = approximateMetricTons(fieldValues(product, ['min_order', 'minimum_order', 'moq']).join(' '));
    if (minMoq !== null && (moq === null || moq < minMoq)) return false;
    const capacity = numericQuantity(product, ['available_supply_capacity_mt', 'available_supply_capacity', 'supply_capacity_mt', 'supply_capacity', 'monthly_capacity_mt', 'supplier.available_supply_capacity_mt', 'supplier.available_supply_capacity', 'supplier.monthly_capacity_mt']);
    if (minCapacity !== null && (capacity === null || capacity < minCapacity)) return false;
    if (maxCapacity !== null && (capacity === null || capacity > maxCapacity)) return false;
    const price = amount(product, ['fob', 'price']);
    if (minPrice !== null && (price === null || price < minPrice)) return false;
    if (maxPrice !== null && (price === null || price > maxPrice)) return false;
    if (filters.currency && !fieldValues(product, ['currency']).some(value => normalized(value) === normalized(filters.currency))) return false;
    if (filters.tradeTerm && !fieldValues(product, ['incoterms', 'incoterm', 'trade_terms', 'delivery_terms']).some(value => normalized(value).includes(normalized(filters.tradeTerm)))) return false;
    if (filters.packaging && !fieldValues(product, ['packaging_options', 'packaging_type', 'packaging']).some(value => normalized(value).includes(normalized(filters.packaging)))) return false;
    if (filters.qualityGrade) {
      const grades = [...fieldValues(product, ['quality_grade', 'grade']), ...specs(product).filter(value => /\bgrade\b/i.test(value))];
      if (!grades.some(value => normalized(value).includes(normalized(filters.qualityGrade)))) return false;
    }
    if (specTerm && !specs(product).join(' ').toLowerCase().includes(specTerm)) return false;
    if (filters.certification && !fieldValues(product, ['certifications', 'standards', 'quality_certifications']).some(value => normalized(value).includes(normalized(filters.certification)))) return false;
    if (filters.supplierType && !fieldValues(product, ['supplier_type', 'seller_type', 'supplier.supplier_type', 'supplier.type']).some(value => normalized(value).includes(normalized(filters.supplierType)))) return false;
    if (filters.availability && !productAvailability(product).some(value => normalized(value).includes(normalized(filters.availability)))) return false;
    if (filters.shipmentMethod && !fieldValues(product, ['shipment_method', 'shipping_method', 'transport_mode']).some(value => normalized(value).includes(normalized(filters.shipmentMethod)))) return false;
    const packages = fieldValues(product, ['packaging_options', 'packaging_type', 'packaging']).join(' ').toLowerCase();
    if (filters.customPackagingOnly && fieldBoolean(product, ['custom_packaging_available', 'custom_packaging']) !== true && !/custom(?:ized)? packaging/i.test(packages)) return false;
    if (filters.privateLabelOnly && fieldBoolean(product, ['private_label_available', 'private_label']) !== true && !/private[\s-]*label|oem/i.test(packages)) return false;
    if (filters.verifiedSupplierOnly && fieldBoolean(product, ['verified_supplier', 'supplier_verified', 'is_supplier_verified', 'supplier.verified', 'supplier.is_verified']) !== true) return false;
    return true;
  });
}

export function buyerHomeCategoryProducts(
  products: Json[],
  apiCategories: Json[],
  productLimit = 2,
  excludedProductKeys: ReadonlySet<string> = new Set(),
): Array<BuyerProductCategory & { products: Json[] }> {
  const limit = Math.max(0, Math.floor(productLimit));
  if (limit === 0) return [];
  const seen = new Set(excludedProductKeys);
  return buyerHomeCategories(products, apiCategories)
    .map(category => {
      const categoryFilter = filtersFromBuyerCategoryRoute(category.name);
      const filters = { ...emptyBuyerProductFilters(), ...categoryFilter };
      const matchingProducts: Json[] = [];
      for (const product of filterBuyerProducts(products, filters, '', apiCategories)) {
        const key = buyerHomeProductKey(product);
        if (seen.has(key)) continue;
        seen.add(key);
        matchingProducts.push(product);
        if (matchingProducts.length >= limit) break;
      }
      return {
        ...category,
        products: matchingProducts,
      };
    })
    .filter(category => category.products.length > 0);
}

