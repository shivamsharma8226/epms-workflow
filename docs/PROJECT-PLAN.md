# Personal Sourcing Tracker — Build Plan (v3)
### For solo use — no client/factory login, sirf aapke liye

Stack: Next.js 15 (App Router, PWA) + MongoDB (Atlas) + Mongoose + NextAuth (apna login) + Tailwind

---

## 1. Real Flow (Jaisa Aapne Bataya)

1. **Overseas Client** aapko mail karta hai — usko alag-alag product chahiye (bags, boards, printed containers, etc.)
2. Har product ki **alag factories** hoti hain, kuch products ki **multiple factories** bhi hoti hain.
3. Aap product select karte ho → us product ki factory list dikhti hai → **multiple factories select** karke unko requirement (product + quantity + specs) bhej dete ho.
4. Factories rate + lead time batati hain (abhi mail/call se, aap manually record karoge).
5. Aap sab rates compare karke ek **PDF bana ke client ko bhejte ho**.
6. Client approve karta hai → aap **reliable/best factory ko order** dete ho.
7. Factory ek **delivery date** deti hai — aapko usko poora track karna hai, follow-up karna hai, aur delivery/ready date pe **notification** chahiye.
8. **Har step pe manual note** likhne ka option chahiye (kyunki bahut kuch phone/mail pe hota hai, wahi cheez app mein likhni hai).
9. Website + PWA dono chahiye, taaki mobile pe bhi easily track kar sako.

---

## 2. Simplified Data Model (MongoDB Collections)

Aap akela user ho, isliye complex role system hata diya. Sirf ek **Auth login (aapka)** — NextAuth (credentials provider, ya email/password) se protect karenge taaki website public par bhi rahe toh koi aur access na kar sake.

Relational tables ki jagah ab MongoDB collections honge — related data zyadatar **embed** hoga jahan sense banta hai (kam joins, fast reads), aur reference (`ObjectId`) tab jab data reusable ho (e.g. Factory, Product, Client apne alag collections rahenge).

### 2.1 `clients`
Overseas client ka naam, company, contact/email — jisse requirement aati hai.

### 2.2 `products`
E.g. FIBC Bags, Boards, Printed Containers. Har product ke apne spec fields ho sakte hain (size, material, print type etc) — MongoDB mein ye ek flexible `specFields: []` array/JSON ke roop mein rakhna easy hai, schema rigid nahi hoga.

### 2.3 `factories`
Naam, contact person, phone/email, location, aur `productIds: [ObjectId]` — kaunse products ye factory banati hai (reference array, alag mapping table ki zaroorat nahi). **Isi field se "product select karo → factory list aaye" wala feature banega** (query: `factories.find({ productIds: selectedProductId })`).

### 2.4 `requirements`
Jab client mail karta hai:
- `clientId`, `productId`, quantity, specs (notes/object), receivedDate
- Status: `NEW → RFQ_SENT → RATES_RECEIVED → QUOTED_TO_CLIENT → APPROVED → ORDERED → IN_PROGRESS → DELIVERED → CLOSED`
- `factoryRequests: []` — **embedded array**, ek Requirement ke andar hi jitni factories se pucha uski list (Factory reference + dateAsked + rate + leadTime + status + notes). Isse Compare Rates screen ek hi document se ban jayega, alag collection ki zaroorat nahi.
  - Har factoryRequest ka status: `ASKED → QUOTED → SELECTED → REJECTED`

### 2.5 `orders`
- `requirementId`, selected `factoryId`, factory ka final rate, **margin (%) ya flat amount**, **client rate** (factory rate + margin — jo client ko dikhaya jayega), order date, **factory ka promised delivery date**
- Status: `PLACED → IN_PRODUCTION → READY → DISPATCHED → DELIVERED`
- `notes: []` — embedded timestamped notes array (diary jaisa) — jo bhi call/mail pe baat hui yahin add karo.

### 2.6 Notes (embedded, not separate collection)
`requirements` aur `orders` dono ke andar ek `notes: [{ text, createdAt }]` array — free-text log, sabse zyada use hone wala feature.

### 2.7 Reminders (computed, not stored)
Alag collection ki zaroorat nahi — Dashboard query karke khud nikaal lega kaunse Orders ki delivery date 2 din mein hai ya overdue hai (`orders.find({ deliveryDate: { $lte: <2 days from now> }, status: { $ne: 'DELIVERED' } })`).
- PWA push notification (optional, baad mein) ya **in-app dashboard alert** ("3 orders is week due", "follow up pending").

---

## 3. Core Screens

1. **Dashboard** — kitni Requirements open hain, kitne Orders due this week, koi overdue follow-up.
2. **New Requirement** — client select/add, product select, quantity, specs, notes.
3. **Send to Factories** — product select hote hi uski factory list aa jaye (checkbox multi-select), ek click pe sabke liye request record ban jaye.
4. **Compare Rates** — table: Factory | Rate | Lead Time | Notes — cheapest/fastest highlighted, ek row select karke "Select this factory" bana do.
5. **Generate Client PDF (Quotation)** — Compare Rates screen se aap best/reliable factory choose karte ho, uske rate pe apna **margin add karke client rate** decide karte ho, aur PDF mein **sirf client rate** (factory ka original rate nahi) client ko jaata hai. Same flow jo aapne shuru mein describe kiya tha — Factory rate ($4) → aap margin add karo → Client ko $4.50.
6. **Order Tracking** — active orders list, status, delivery date countdown, notes timeline.
7. **Factory & Product Master** — factories add/edit karna, unko products se map karna.

---

## 4. PWA + MongoDB Setup

- Next.js App Router already PWA-ready ban sakta hai (`manifest.json` + service worker via `next-pwa` ya `@ducanh2912/next-pwa`).
- **MongoDB Atlas** (free tier se shuru kar sakte ho) — DB hosting. **Mongoose** se schema/models define karenge (Next.js API routes / Server Actions se connect).
- **Auth:** NextAuth.js — sirf aapka email/password login, MongoDB adapter se session store karenge. Website public rahe toh bhi bina login koi data access nahi kar payega.
- Agar factory se photo/sample images rakhni ho toh **Cloudinary** ya **MongoDB GridFS** use kar sakte hain (Supabase Storage ki jagah).
- Notifications: Phase 1 mein simple **in-app reminders** (dashboard pe due/overdue list) — baad mein chahen toh Web Push add kar sakte hain.

---

## 5. Build Order

| Phase | Kaam |
|---|---|
| 1 | MongoDB Atlas setup + Mongoose models (clients, products, factories, requirements, orders) + NextAuth login |
| 2 | Master data screens — Client, Product, Factory add/edit + Factory-Product mapping |
| 3 | New Requirement flow + "select product → factory list → send request" |
| 4 | Compare Rates screen + manual rate entry |
| 5 | Client PDF generation |
| 6 | Order tracking + Notes timeline everywhere |
| 7 | Dashboard + due-date reminders |
| 8 | PWA polish (installable, offline-friendly basic view) |

---

## 6. Next Step

Phase 1 — Prisma schema + Supabase connection. Ready ho toh isse shuru karta hoon.
