import React from 'react';
import { ActivityIndicator, FlatList, Modal, View } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { useTheme } from 'react-native-paper';
import { spacing } from '@/constants/design';
import { adminData, definitions, entryImage, entryName, type Entry, type Section } from './data';
import { saveEntry } from './mutations';
import { imageUrl, pickAndUploadImage } from './images';
import { Action, AppText, FieldInput, openSection, Page, PageScroll, State, Thumbnail, Tile, useBottomSpacing, type IconName } from './ui';
import { useStaff } from './staff-context';

const icons: Record<Section, IconName> = {
  partners: 'storefront-outline', drivers: 'car-outline', niches: 'layers-outline',
  categories: 'folder-outline', 'product-types': 'options-outline', brands: 'pricetag-outline', products: 'cube-outline',
};
const message = (error: unknown) => error instanceof Error ? error.message : 'Something went wrong. Please try again.';

function Field({ label, value, onChange, email = false, multiline = false }: {
  label: string; value: string; onChange: (value: string) => void; email?: boolean; multiline?: boolean;
}) {
  return <View style={{ gap: spacing.sm }}>
    <AppText roleStyle="button">{label}</AppText>
    <FieldInput value={value} onChangeText={onChange} accessibilityLabel={label} autoCapitalize={email ? 'none' : 'sentences'}
      keyboardType={email ? 'email-address' : 'default'} multiline={multiline}
    />
  </View>;
}

export function ManagementList({ section, nicheId, hasTabs = false }: { section: Section; nicheId?: number; hasTabs?: boolean }) {
  const { can } = useStaff();
  const canManage = can(section === 'partners' ? 'partners.manage' : section === 'drivers' ? 'drivers.manage' : 'catalog.manage');
  const bottom = useBottomSpacing(hasTabs);
  const [search, setSearch] = React.useState('');
  const [query, setQuery] = React.useState('');
  const [items, setItems] = React.useState<Entry[]>([]);
  const [total, setTotal] = React.useState(0);
  const [loading, setLoading] = React.useState(true);
  const [more, setMore] = React.useState(false);
  const [error, setError] = React.useState('');
  const [revision, setRevision] = React.useState(0);
  const page = React.useRef(1);
  const request = React.useRef(0);
  const busy = React.useRef(false);
  React.useEffect(() => {
    const timer = setTimeout(() => setQuery(search.trim()), 300);
    return () => clearTimeout(timer);
  }, [search]);
  useFocusEffect(React.useCallback(() => {
    const token = ++request.current;
    setLoading(true); setError(''); setMore(false); busy.current = false;
    void adminData.list(section, 1, query, nicheId).then(result => {
      if (token !== request.current) return;
      setItems(result.items ?? []); setTotal(result.total ?? 0); page.current = 1;
    }).catch(e => { if (token === request.current) setError(message(e)); })
      .finally(() => { if (token === request.current) setLoading(false); });
    return () => { request.current++; };
  }, [section, nicheId, query, revision]));

  const loadMore = async () => {
    if (busy.current || loading || items.length >= total) return;
    busy.current = true; setMore(true);
    const token = request.current;
    try {
      const result = await adminData.list(section, page.current + 1, query, nicheId);
      if (token !== request.current) return;
      setItems(previous => [...previous, ...result.items.filter(item => !previous.some(old => old.id === item.id))]);
      page.current++; setTotal(result.total);
    } catch (e) { if (token === request.current) setError(message(e)); }
    finally { if (token === request.current) { busy.current = false; setMore(false); } }
  };
  const { colors } = useTheme();
  const title = definitions[section].label;
  const params: Record<string, string> = nicheId ? { nicheId: String(nicheId) } : {};
  return <Page title={title} hasTabs={hasTabs} subtitle={`${total} records`} back={!['partners', 'drivers'].includes(section) || Boolean(nicheId)}
    action={canManage ? <Action label="Add" icon="add" onPress={() => openSection(section, { mode: 'create', ...params })} /> : undefined}>
    <View style={{ paddingHorizontal: spacing.lg, paddingBottom: spacing.md }}>
      <FieldInput value={search} onChangeText={setSearch} placeholder={`Search ${title.toLowerCase()}`} accessibilityLabel={`Search ${title.toLowerCase()}`} />
    </View>
    <FlatList data={items} keyExtractor={item => String(item.id)} contentContainerStyle={{ paddingHorizontal: spacing.lg, paddingBottom: bottom, gap: spacing.sm }}
      refreshing={loading && items.length > 0} onRefresh={() => setRevision(v => v + 1)}
      onEndReached={() => void loadMore()} onEndReachedThreshold={0.4}
      renderItem={({ item }) => <Tile title={entryName(item)} icon={icons[section]}
        image={entryImage(item)}
        detail={item.user?.email || item.name_ar || item.description}
        onPress={canManage ? () => openSection(section, { mode: 'edit', id: String(item.id), ...params }) : undefined} />}
      ListEmptyComponent={<State loading={loading} error={error} empty="No records found." retry={() => setRevision(v => v + 1)} />}
      ListFooterComponent={more ? <ActivityIndicator color={colors.primary} /> : error && items.length > 0 ? <State error={error} retry={() => setRevision(v => v + 1)} /> : undefined} />
  </Page>;
}

function Picker({ section, selected, multiple, optional, categoryId, onChange }: { section: Section; selected: number[]; multiple?: boolean; optional?: boolean; categoryId?: number; onChange: (ids: number[]) => void }) {
  const bottom = useBottomSpacing();
  const [visible, setVisible] = React.useState(false);
  const [entries, setEntries] = React.useState<Entry[]>([]);
  const [labels, setLabels] = React.useState<Record<number, string>>({});
  const [search, setSearch] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');
  const [page, setPage] = React.useState(1);
  const [total, setTotal] = React.useState(0);
  React.useEffect(() => {
    if (!visible) return;
    let active = true;
    const timer = setTimeout(() => {
      setLoading(true); setError('');
      void adminData.list(section, 1, search.trim(), undefined, categoryId).then(result => {
        if (!active) return;
        setEntries(result.items); setTotal(result.total); setPage(1);
        setLabels(old => ({ ...old, ...Object.fromEntries(result.items.map(item => [item.id, entryName(item)])) }));
      }).catch(e => { if (active) setError(message(e)); }).finally(() => { if (active) setLoading(false); });
    }, 250);
    return () => { active = false; clearTimeout(timer); };
  }, [visible, search, section, categoryId]);
  const next = async () => {
    if (loading || entries.length >= total) return;
    setLoading(true);
    try {
      const result = await adminData.list(section, page + 1, search.trim(), undefined, categoryId);
      setEntries(old => [...old, ...result.items]); setPage(page + 1);
      setLabels(old => ({ ...old, ...Object.fromEntries(result.items.map(item => [item.id, entryName(item)])) }));
    } catch (e) { setError(message(e)); } finally { setLoading(false); }
  };
  return <>
    <Tile icon={icons[section]} title={definitions[section].label}
      detail={selected.length ? selected.map(id => labels[id] || `#${id}`).join(', ') : 'Select'} onPress={() => setVisible(true)} />
    <Modal visible={visible} animationType="slide" onRequestClose={() => setVisible(false)}>
      <Page title={definitions[section].label} action={<Action label="Done" onPress={() => setVisible(false)} />}>
        <View style={{ paddingHorizontal: spacing.lg, paddingBottom: spacing.md }}>
          <FieldInput placeholder="Search" accessibilityLabel="Search" value={search} onChangeText={setSearch} />
        </View>
        {optional && selected.length > 0 && <View style={{ paddingHorizontal: spacing.lg, paddingBottom: spacing.sm }}><Action label="Clear selection" onPress={() => { onChange([]); setVisible(false); }} /></View>}
        <FlatList data={entries} keyExtractor={item => String(item.id)} contentContainerStyle={{ paddingHorizontal: spacing.lg, paddingBottom: bottom, gap: spacing.sm }}
          onEndReached={() => void next()} onEndReachedThreshold={0.3}
          renderItem={({ item }) => <Tile title={entryName(item)} image={selected.includes(item.id) ? undefined : entryImage(item)} icon={selected.includes(item.id) ? 'checkmark-circle' : icons[section]} onPress={() => {
            onChange(multiple ? selected.includes(item.id) ? selected.filter(id => id !== item.id) : [...selected, item.id] : [item.id]);
            if (!multiple) setVisible(false);
          }} />} ListEmptyComponent={<State loading={loading} error={error} empty="No results." />} />
      </Page>
    </Modal>
  </>;
}

export function EntryForm({ section, id, nicheId }: { section: Section; id?: number; nicheId?: number }) {
  const { colors } = useTheme();
  const [values, setValues] = React.useState<Record<string, string>>({});
  const [selected, setSelected] = React.useState<number[]>([]);
  const [brandNiche, setBrandNiche] = React.useState<number[]>([]);
  const [category, setCategory] = React.useState<number[]>([]);
  const [parent, setParent] = React.useState<number[]>(nicheId ? [nicheId] : []);
  const [loading, setLoading] = React.useState(Boolean(id));
  const [saving, setSaving] = React.useState(false);
  const [uploading, setUploading] = React.useState(false);
  const [productImages, setProductImages] = React.useState<string[]>([]);
  const [imagesChanged, setImagesChanged] = React.useState(false);
  const [imageLink, setImageLink] = React.useState('');
  const [error, setError] = React.useState('');
  const [saved, setSaved] = React.useState(false);
  React.useEffect(() => {
    if (!id) return;
    let active = true;
    void adminData.get(section, id).then(item => {
      if (!active) return;
      if (!item) { setError('Record not found.'); return; }
      setValues({ name: item.name ?? '', name_ar: item.name_ar ?? '', companyName: item.companyName ?? '',
        firstname: item.firstname ?? '', lastname: item.lastname ?? '', email: item.user?.email ?? '',
        image: item.image ?? '', description: item.description ?? '' });
      setSelected(item.niches?.map(n => n.niche_id) ?? []);
      setBrandNiche(item.niche_id ? [item.niche_id] : []);
      setProductImages(item.images?.flatMap(image => image?.url ? [image.url] : []) ?? []);
    }).catch(e => { if (active) setError(message(e)); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id, section]);
  const fields = section === 'partners' ? ['companyName', 'email'] : section === 'drivers' ? ['firstname', 'lastname', 'email']
    : section === 'niches' || section === 'categories' ? ['name', 'name_ar', 'image']
    : section === 'product-types' ? ['name', 'name_ar'] : section === 'brands' ? ['name', 'name_ar', 'image'] : ['name', 'description'];
  const labels: Record<string, string> = { companyName: 'Company name', firstname: 'First name', lastname: 'Last name', email: 'Email', name: 'Name', name_ar: 'Arabic name', image: 'Image URL', description: 'Description' };
  const parentSection = section === 'categories' ? 'niches' : section === 'product-types' ? 'categories' : section === 'products' ? 'product-types' : null;
  const uploadImage = async () => {
    if (uploading) return;
    setUploading(true); setError('');
    try {
      const image = await pickAndUploadImage();
      if (image && section === 'products') {
        setProductImages(old => [...old, image]); setImagesChanged(true); setSaved(false);
      } else if (image) {
        setValues(old => ({ ...old, image })); setSaved(false);
      }
    }
    catch (e) { setError(message(e)); } finally { setUploading(false); }
  };
  const submit = async () => {
    if (saving) return;
    const required = fields.filter(key => !['image', 'description'].includes(key));
    if (required.some(key => !values[key]?.trim()) || (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))) {
      setError('Complete the required fields and enter a valid email.'); return;
    }
    if (!id && section === 'products' && !category.length) { setError('Select a category first.'); return; }
    if (!id && parentSection && section !== 'products' && !parent.length) { setError(`Select a ${definitions[parentSection].singular.toLowerCase()} first.`); return; }
    if (!id && section === 'brands' && !values.image?.trim()) { setError('An image URL is required for a brand.'); return; }
    setSaving(true); setError(''); setSaved(false);
    try {
      const input: Record<string, unknown> = { ...Object.fromEntries(Object.entries(values).map(([k, v]) => [k, v.trim()])),
        ...(section === 'partners' ? { niches: selected } : {}),
        ...(section === 'brands' ? { niche_id: brandNiche[0] ?? null } : {}),
        ...(section === 'categories' ? { niche_id: parent[0] } : {}),
        ...(section === 'product-types' ? { category_id: parent[0] } : {}),
        ...(section === 'products' ? { category_id: category[0], product_type_id: parent[0] ?? null, brand_id: selected[0] } : {}),
        ...(section === 'products' && !id && productImages.length ? { images: { images: productImages } } : {}),
      };
      if (section === 'products' && !id && !selected.length) { setError('Select a brand for this product.'); return; }
      await saveEntry(section, input, id);
      if (section === 'products' && id && imagesChanged) {
        try {
          await adminData.request(`mutation ProductImages($id: Int!, $images: ImagesList) {
            updateProductTemplateImages(id: $id, images: $images) { id url }
          }`, { id, images: { images: productImages } });
          setImagesChanged(false);
        } catch {
          throw new Error('Details were saved, but images could not be saved. Please retry.');
        }
      }
      setSaved(true);
      if (!id) { setValues({}); setSelected([]); setParent([]); setCategory([]); setBrandNiche([]); setProductImages([]); setImagesChanged(false); setImageLink(''); }
    } catch (e) { setError(message(e)); } finally { setSaving(false); }
  };
  return <Page title={`${id ? 'Edit' : 'Create'} ${definitions[section].singular.replace('ProductType', 'product type').replace('ProductTemplate', 'product')}`} back>
    {loading ? <State loading /> : <PageScroll>
      {fields.map(key => <Field key={key} label={labels[key]} value={values[key] ?? ''} email={key === 'email'} multiline={key === 'description'}
        onChange={value => { setSaved(false); setValues(old => ({ ...old, [key]: value })); }} />)}
      {fields.includes('image') && <View style={{ gap: 8 }}>
        {values.image ? <Thumbnail value={values.image} size={88} /> : null}
        {uploading ? <ActivityIndicator /> : <Action label="Choose image" onPress={() => void uploadImage()} />}
      </View>}
      {section === 'products' && <View style={{ gap: spacing.md }}>
        <AppText roleStyle="button">Product images</AppText>
        {productImages.map((image, index) => <View key={index + ':' + image} style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
          <Thumbnail value={image} size={72} />
          <Action label="Remove" onPress={() => {
            setProductImages(old => old.filter((_, i) => i !== index)); setImagesChanged(true); setSaved(false);
          }} />
        </View>)}
        <FieldInput value={imageLink} onChangeText={setImageLink} placeholder="Image URL" accessibilityLabel="Product image URL" autoCapitalize="none" />
        <Action label="Add URL" onPress={() => {
          if (!imageUrl(imageLink)) return;
          setProductImages(old => [...old, imageLink.trim()]); setImageLink(''); setImagesChanged(true); setSaved(false);
        }} />
        {uploading ? <ActivityIndicator /> : <Action label="Choose image" onPress={() => void uploadImage()} />}
      </View>}
      {id && section === 'niches' && <Tile title="Categories in this niche" icon="folder-outline" onPress={() => openSection('categories', { nicheId: String(id) })} />}
      {section === 'brands' && <Picker section="niches" optional selected={brandNiche} onChange={setBrandNiche} />}
      {section === 'partners' && <Picker section="niches" multiple selected={selected} onChange={setSelected} />}
      {!id && section === 'products' && <Picker section="categories" selected={category} onChange={ids => { setCategory(ids); setParent([]); }} />}
      {!id && parentSection && (section !== 'products' || category.length > 0) && <Picker section={parentSection} optional={section === 'products'} categoryId={category[0]} selected={parent} onChange={setParent} />}
      {!id && section === 'products' && <Picker section="brands" selected={selected} onChange={setSelected} />}
      {!!error && <AppText accessibilityRole="alert" tone="error">{error}</AppText>}
      {saved && <AppText tone="accent">Saved successfully.</AppText>}
      {saving || uploading ? <ActivityIndicator color={colors.primary} /> : <Action label={id ? 'Save changes' : 'Create record'} onPress={() => void submit()} />}
    </PageScroll>}
  </Page>;
}








