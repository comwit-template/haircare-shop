"use client";
import Link from "next/link";
import { ALL_PRODUCTS } from "@/lib/pair";
import { storefrontText as text } from "@/lib/ui-text";
import { useCatalog } from "@/services/app/state/catalog";
import { ShopFooter } from "@/services/app/_components/shop-footer";
import { Collection } from "./collection";
import { HomePair } from "./home-pair";
import { ToneStage } from "./tone-stage";

export function HomeContent() {
  const { home, products } = useCatalog((s) => ({
    home: s.home.suspend().data,
    products: s.list.suspend(ALL_PRODUCTS).data.items,
  }));
  if (!home) return null;
  const { banners, categories, collections, textures, pair } = home;
  // 진열을 아직 정하지 않은 가게도 첫 화면에 상품이 나온다.
  const [first, ...rest] =
    collections.length || !products.length
      ? collections
      : [{ title: text.allProducts, products: products.slice(0, 12) }];
  return (
    <main className="shop-home">
      {banners.length > 0 && (
        <ToneStage banners={banners} products={products} />
      )}
      {categories.length > 0 && (
        <nav aria-label={text.categories} className="shop-categories">
          <Link href="/products">{text.allCategories}</Link>
          {categories.map((category) => (
            <Link key={category.id} href={`/products?category=${category.id}`}>
              {category.name}
            </Link>
          ))}
        </nav>
      )}
      {first && <Collection collection={first} />}
      {pair.scalps.length > 0 && pair.ends.length > 0 && (
        <HomePair pair={pair} products={products} />
      )}
      {rest.map((collection, index) => (
        <Collection key={collection.title + index} collection={collection} />
      ))}
      {textures.length > 0 && (
        <section className="lr-textures" aria-label={text.textures}>
          <ul>
            {textures.map(({ name, image }) => (
              <li key={name}>
                <Link href={"/products?texture=" + encodeURIComponent(name)}>
                  <img
                    src={image.thumb ?? image.url}
                    width={image.width}
                    height={image.height}
                    alt=""
                    loading="lazy"
                  />
                  <span>{name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      <Link href="/products" className="lr-all">
        {products.length > 0 && `상품 ${products.length}개 모두 보기`}
      </Link>
      <ShopFooter />
    </main>
  );
}
