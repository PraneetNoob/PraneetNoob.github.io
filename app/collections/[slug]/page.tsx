import ClientRedirect from '../../ClientRedirect';
import {looks} from '../../../domain/catalogue';
export function generateStaticParams(){return looks.map(look=>({slug:look.id}))}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;return <ClientRedirect to={'/collections/?look='+encodeURIComponent(slug)}/>}
