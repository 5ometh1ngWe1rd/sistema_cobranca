import { redirect } from 'next/navigation'
 
export default function NotFound() {
  return redirect('/ptBr/system/dashboard')
}
