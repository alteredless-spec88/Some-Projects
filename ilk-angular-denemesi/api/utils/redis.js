/*import { redis } from "../index.js";

//redis database sitesinden database verisi eklenecek, son videonun 2.33.00 izlemeye başlayarak .env dosyasına redis url kısmına veriyi eklemeyi unutma.


export async function getOrSet(key, ttl, loader) {
    const cached = await redis.get(key)
    if(cached) {
        console.log(` çalışıyor [CACHE IT] ${key}`);
        return JSON.parse(cached)
    }
     console.log(` hata var [CACHE MISS] ${key}`);
     const fresh = await loader()
     if (fresh) await redis.setEx(key, ttl, JSON.stringify(fresh))
        return fresh
}

export async function bust(key) {
    await redis.del(key)
    console.log(` Büst [CACHE BUST] ${key}`);

}

export function listingKey(id) {
    return `listing:v1:${id}`
}*/