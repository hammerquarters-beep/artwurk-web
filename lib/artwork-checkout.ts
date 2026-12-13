import artworks, { type ArtworkRecord } from "../data/artworks";
import { parsePriceToAmount, type CartArtworkItem } from "./cart-types";

const artworkById = new Map(artworks.map((artwork) => [artwork.id, artwork]));

export const getArtworkCheckoutAmount = (artwork: ArtworkRecord) =>
  artwork.status === "available" ? parsePriceToAmount(artwork.price) : null;

export const repriceCartItem = (item: CartArtworkItem): CartArtworkItem => {
  const artwork = artworkById.get(item.artworkId);
  return artwork ? {
    ...item,
    title: artwork.name,
    priceLabel: artwork.price,
    unitAmount: getArtworkCheckoutAmount(artwork),
    quantity: 1,
  } : { ...item, priceLabel: "Confirm availability", unitAmount: null, quantity: 1 };
};

export const verifiedHostedCheckoutUrl = (items: CartArtworkItem[]): string | null => {
  if (items.length !== 1) return null;
  const artwork = artworkById.get(items[0].artworkId);
  if (!artwork?.paypalCheckoutUrl || !artwork.paypalVerifiedPriceUsd) return null;
  const amount = getArtworkCheckoutAmount(artwork);
  return amount === artwork.paypalVerifiedPriceUsd && amount === items[0].unitAmount
    ? artwork.paypalCheckoutUrl
    : null;
};
