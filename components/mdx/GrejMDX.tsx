import { PriceRunnerWidget } from "@/components/PriceRunnerWidget";
import {
  BuyIf,
  GrejPick,
  GrejPromo,
  TopPicks,
} from "@/components/mdx/GrejConversion";
import { guideMdxComponents } from "./GuideMDX";

export const grejMdxComponents = {
  ...guideMdxComponents,
  PriceRunnerWidget,
  TopPicks,
  GrejPick,
  BuyIf,
  GrejPromo,
};
