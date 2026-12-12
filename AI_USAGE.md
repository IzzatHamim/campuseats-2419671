# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1
- Tool(s): None
- What I asked for:
- What I kept, changed or rejected, and why:
- One thing the AI got wrong and how I fixed it:

## Week 2
- Tool(s): None
- What I asked for:
- What I kept, changed or rejected, and why:
- One thing the AI got wrong and how I fixed it:

## Week 3
- Tool(s): ChatGPT
- What I asked for: "change this vendor.jsx to vendors.json", "merge old app.jxs with the new one", help me with B6, add filter button
- What I kept, changed or rejected, and why: change three file to the new code.
- One thing the AI got wrong and how I fixed it: the filter button was ugly and not following the theme, so i told chatGPT to update to the new one.

## Week 4
- Tool(s): Claude (Sonnet 5.5)
- What I asked for: I gave it the Week 4 lab sheet and asked for B1 (custom hooks), B2 (cart context), B3 (pages and routes) and B4 (filter by category kept in the URL with ?cat=), keeping my existing code structure, indentation and style and adding only what the sheet required. Later I also asked it to fill the unfinished Week 3 TODOs in CartItem.jsx and CheckoutForm.jsx.
- What I kept, changed or rejected, and why: I kept the generated hooks, CartProvider, pages, Layout and route table. I kept my Week 3 logic (fetch, add to cart, change quantity, remove) and moved it into useVendors and CartProvider. I kept the useSearchParams change in MenuList.jsx for B4. I added the Week 3 TODOs (the + button, line total, Remove, mahallah and pickup time validation) in a separate commit. The Orders link in the header was extra, not required by the sheet, but I kept it.
- One thing the AI got wrong and how I fixed it: It first failed to read the lab sheet PDF because no PDF renderer was installed, so it extracted the text another way. It also wrote the code before react-router was installed and only noticed when it checked the dependencies. The useVendors hook still triggers an ESLint set-state-in-effect error because it copied my Week 3 effect as it was instead of fixing it.

## Week 5
- Tool(s): Claude (Sonnet 5.5)
- What I asked for: I asked it to follow the Week 5 lab sheet and guide me from B1 to B5.
- What I kept, changed or rejected, and why: I kept my existing code style. For the personal feature I kept the ?cat= URL from Week 4 and added the per-user saved category with useLocalStorage under the key ce-category-<uid>, so guests always start on All. I also added a "Back to vendors" link on the Vendor not found message, because the route guide's check 4 asks for it.
- One thing the AI got wrong and how I fixed it: My .env.local had quotes and trailing commas copied from the Firebase console, and its first script to clean it up failed because it expected the wrong file format.

## Week 6
- Tool(s): Claude(Sonnet 5.5)
- What I asked for: I asked it to follow the Week 6 lab sheet and do B1 to B6: Firestore in firebase.js, the vendors and orders services, the seed page, live useVendors and useVendor, placing orders per vendor with a batch, the live Orders page with OrderStatus, change pickup time and cancel an order, and my personal feature (filter by category in the Firestore query).
- What I kept, changed or rejected, and why: I kept the code from the lab sheet and finished the TODOs (subscribeToMenu, the useVendor cleanup, subscribeToMyOrders, handlePlaceOrder, cancelOrder). For my feature, the category button list still needs every category, so I kept the full menu listener for the buttons and added a second hook, useMenuByCategory, that runs where('category', '==', category) for the items shown. I moved the category choice (URL first, then my saved value) from MenuList into VendorPage, because the query needs it. I wrote the REFLECTION.md answers and took the docs/m2 screenshots myself.
- One thing the AI got wrong and how I fixed it: The AI also first kept the category filter inside MenuList, but a Firestore query filter cannot work there, so the logic had to move up to VendorPage.

## Week 7
- Tool(s): Claude (Sonnet 5.5)
- What I asked for: guide me to do the code for B1 to B6: users/{uid} profile and role (users.js, AuthProvider, useSubscription), RoleRoute, apply as vendor and admin approval, the vendor dashboard (VendorOrders, MenuManager), optional menu photos, firestore.rules, and my personal feature step.
- What I kept, changed or rejected, and why: I kept the lab code and finished the TODOs (RoleRoute, subscribeToVendors with approved == true, next status in VendorOrders, and the three order rules). I added the "(role)" label in the Header because the sheet says it shows "(admin)". For my feature (digit 1) the category field is set in the dashboard menu form and the menu rule lets only the stall owner or admin write it.
- One thing the AI got wrong and how I fixed it: When placing an order failed with "Missing or insufficient permissions", the AI first guessed it was an old item in my cart. The cart was fine (vendorId and vendorOwnerUid were correct). The real cause was that I had published the lab sheet's template rules, which still had allow create: if false for orders, instead of my finished firestore.rules. I fixed it by pasting my own firestore.rules into the console and publishing again. Before that, the same kind of mistake gave the permission error on the home page: I had published the Part A /todos rules by mistake.

## Week 8
- Tool(s): Claude (Sonnet 5.5)
- What I asked for: Help me with memo, useCallback and useMemo (MenuItemCard, CartProvider, VendorPage), React.lazy for the dashboard, admin and seed pages with Suspense in Layout, Vitest and Testing Library setup, validation.js with its tests, the MenuItemCard and ProtectedRoute tests, firebase.json for Hosting, and my personal feature step (filterByCategory in features.js with tests).
- What I kept, changed or rejected, and why: I kept the lab code and finished the three TODOs (clearCart with useCallback, the pickup time test, the sold-out test). For my feature I kept the Firestore where() query from Week 6 and added a pure filterByCategory function with three tests (one category, "All", unknown category), used with useMemo in VendorPage. 
- One thing the AI got wrong and how I fixed it: It told me to break a test by changing 07:00 to 09:00 in validation.js, but no test failed, because my tests only use the times 12:30 and 23:15. I changed the closing time from 22:00 to 23:59 instead, so 23:15 was accepted and the test "rejects a pickup time outside opening hours" failed as expected. Then I restored the file.

## Week 9
- Tool(s): Claude (Sonnet 5.5)
- What I asked for: help me with useInstallPrompt hook with an Install app button in the header, the no-cache header for /sw.js in firebase.json, and my personal feature step (a manifest shortcut to my Rice menu).
- What I kept, changed or rejected, and why: I kept the lab's service worker design: cache the shell and Vite's hashed assets on install, delete old caches and claim clients on activate, network first for pages with index.html as the offline fallback, cache first for other files, and skip Firebase and other-origin requests. I kept the header media query that was already in index.css. For my feature the shortcut opens /vendor/2419671-Thousand-Sunny?cat=Rice, and the filter already reads cat from the URL.
- One thing the AI got wrong and how I fixed it: Noo
