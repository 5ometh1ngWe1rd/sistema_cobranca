import { ClassNameValue, twMerge } from "tailwind-merge";

const cn = (classes: ClassNameValue[]) => twMerge(classes);

export default cn;
