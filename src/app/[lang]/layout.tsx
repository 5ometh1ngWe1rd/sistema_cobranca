import { ReactNode } from "react";
import FinancialDashboard from "./cobranca-dash";

// Aqui onde direciono o usuario para a tela correspondente

export default function LangLayout(props: { children: ReactNode; modals: ReactNode }) {
  return <FinancialDashboard />;
}

/*
<>   
{props.modals}
{props.children}
</>
*/
