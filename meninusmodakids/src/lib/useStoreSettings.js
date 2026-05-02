import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';

const defaultSettings = {
  store_name: 'Meninus Moda Kids',
  slogan: 'Moda infantil com estilo, conforto e diversão.',
  whatsapp: '5500000000000',
  instagram: 'meninusmodakids',
  address: '',
  opening_hours: '',
  logo_url: '',
  banner_url: '',
  home_title: 'Looks infantis para todas as fases, do bebê ao teen',
  home_subtitle: 'Na Meninus Moda Kids você encontra moda infantil com conforto, estilo e aquele toque de diversão que combina com a infância.',
  footer_text: '© Meninus Moda Kids - Todos os direitos reservados',
  exchange_policy: 'A troca pode ser realizada em até 7 dias após a compra, mediante apresentação da nota fiscal e produto sem uso. Entre em contato pelo WhatsApp para solicitar sua troca.',
};

export function useStoreSettings() {
  const { data, isLoading } = useQuery({
    queryKey: ['store-settings'],
    queryFn: async () => {
      const list = await base44.entities.StoreSettings.list();
      return list.length > 0 ? { ...defaultSettings, ...list[0] } : defaultSettings;
    },
    staleTime: 60000,
  });
  return { settings: data || defaultSettings, isLoading };
}