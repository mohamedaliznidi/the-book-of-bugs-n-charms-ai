import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { baseOptions } from '@/lib/layout.shared';

export default function PotionsLayout({ children }: LayoutProps<'/potions'>) {
  return <HomeLayout {...baseOptions()}>{children}</HomeLayout>;
}
