import { boardVolume, getUnitPrice, roundMoney, type PricedBoard, type PriceUnit } from "@/lib/pricing";
export type CalcProduct = PricedBoard & { slug: string; name: string; category: string; piecesPerM3?: number | null };

export function calculateBoards(product: CalcProduct, quantity: number, unit: PriceUnit, lengthMm: number, reserve: number) {
  if (!Number.isFinite(quantity) || quantity <= 0 || quantity > 1e7 || !Number.isFinite(reserve) || reserve < 0 || reserve > 100 || !product.lengthOptions.includes(lengthMm) || product.priceOnRequest) return null;
  const singleVolume = boardVolume(product, lengthMm);
  const singleArea = product.widthMm * lengthMm / 1e6;
  if (singleVolume <= 0 || singleArea <= 0) return null;
  const target = quantity * (1 + reserve / 100);
  const boards = Math.ceil((unit === "piece" ? target : target / (unit === "m2" ? singleArea : singleVolume)) - 1e-9);
  const volume = boards * singleVolume;
  const area = boards * singleArea;
  const piecePrice = getUnitPrice(product, "piece", false, lengthMm);
  const marketPiecePrice = getUnitPrice(product, "piece", true, lengthMm);
  const total = roundMoney(boards * piecePrice);
  const marketTotal = roundMoney(boards * marketPiecePrice);
  return { boards, volume, area, piecePrice, total, marketTotal, saving: roundMoney(marketTotal - total), geometricPiecesPerM3: 1 / singleVolume };
}
