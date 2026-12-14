import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function ArrowLink({to,children,light=false}:{to:string,children:ReactNode,light?:boolean}){return <Link className={'text-link '+(light?'text-link--light':'')} to={to}>{children}<ArrowUpRight size={20}/></Link>}
