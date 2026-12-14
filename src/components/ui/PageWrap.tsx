import type { ReactNode } from 'react';
import { usePageTitle } from '@/lib/usePageTitle';
export default function PageWrap({children,title}:{children:ReactNode,title:string}){usePageTitle(title);return <main className="inner-main">{children}</main>}
