# Week 1 reflection
1. What is the difference between building a UI imperatively (plain DOM code) and
declaratively (React)?
Imperative code manually updates the DOM step-by-step, while declarative React describes what the UI should look like based on state.


2. Why must a component name start with a capital letter?
React requires capitalized names to differentiate custom React components from standard lowercase HTML elements.


3. What does a fragment <>...</> do, and why not just use a <div>?
Fragments group multiple elements without adding an extra node to the DOM, avoiding broken CSS layouts or clutter.


4. Name one benefit of splitting the UI into small components.
Breaking UI into small components makes code reusable, easier to debug, and simple to maintain.



# Week 6 reflection
1. When I click the Place order button, the handlePlaceOrder function in CartPage.jsx runs. It then calls placeOrders(user, cart, details) from services/orders.js. This function groups the cart items by vendor and saves each order into Firestore using writeBatch. Each order is saved with the status 'Received' and the current server time using serverTimestamp(). After that, clearCart() empties the shopping cart, and navigate('/orders') takes the user to the Orders page. I do not use setOrders because Firestore updates the Orders page automatically through the onSnapshot listener in subscribeToMyOrders. It detects new orders and displays them without me having to update the orders manually.

2. The orders collection is placed at the top level because each order belongs to a student and can contain items from one vendor. This makes it easier to get all orders from a student using their studentUid. Each order also saves a copy of the vendor name, item name and price. This is important because the menu or prices might change later. By saving a copy, the old order will still show the correct items and prices that the student bought. It also means the system does not need to read the menu again.

3. The data is stored in Firestore under this path: vendors/{vendorId}/menu/{itemId}

The field used is category, which stores the food category, such as "Rice" or "Noodles".

The line of code that reads the data is in services/vendors.js: query(menuRef, where('category', '==', category))

This code gets only the menu items that match the selected category. The useMenuByCategory function uses it through subscribeToMenu, while VendorPage gets the selected category from the URL (?cat=) or localStorage. This makes it easier to display food based on the selected category without filtering all the items in the browser.

# Week 7 reflection

1. One rule explained: the order create rule

allow create: if signedIn()
 && request.resource.data.studentUid == request.auth.uid
 && request.resource.data.status == 'Received'
 && request.resource.data.vendorOwnerUid == vendorOwner(request.resource.data.vendorId);

Any signed-in student may create an order, but only if every line is true. signedIn() means request.auth is not null, so guests are stopped at once. The studentUid in the new order must equal the uid of the person making the request, so nobody can place an order in someone else's name. The status must be 'Received', so an order cannot start as Preparing or Collected. The vendorOwnerUid must equal the ownerUid read from the vendor document with get(), so an order cannot point to the wrong shop owner. Because the lines are joined with &&, one false condition makes Firestore reject the whole write.

2. Who can read and write

users: a user can read their own profile and an admin can read any. A user can create only their own profile, and only as a student. An admin can update any user, while a user can update their own profile only if the role stays the same. Only an admin can delete.
vendors: anyone can read approved shops. Unapproved shops can be read only by an admin or the owner. A user can create a shop for themselves only with approved set to false. The owner can update their shop but cannot change approved or ownerUid. Admins can write anything and only admins can delete.
menu: anyone can read the menu. Only an admin or the shop's owner can write.
orders: the student who placed it, the vendor who owns the shop, and an admin can read it. A student can create an order for themselves. The vendor can update only the status field. The student can change only pickupTime or delete the order, and only while it is Received.

3. Why hiding buttons is not enough

Hiding the vendor buttons only changes what the page looks like. The React code runs in the student's browser, so the student controls it. Anyone can open F12 and call updateDoc on a menu item with their own login, without using any button. What actually stops it is the Firestore Security Rules, which run on Google's servers for every request. The menu rule allows a write only if the user is an admin or the shop's owner, so a student's update is rejected with permission-denied. I tested this in the Rules Playground, and a student update on a menu item was denied.


# Week 8

1. My tests

I have 11 tests in 4 files, which I run using npm run test:run.

The validateCheckout tests check valid orders, empty required fields and invalid pickup times. The MenuItemCard tests check the item name, price, Add to cart button and sold-out items. The ProtectedRoute tests check that guests are redirected to login while signed-in users can access the page.

For my personal feature, filterByCategory tests check a selected category, "All" and unknown categories.

I also purposely changed the closing time to 23:59, and the pickup time test failed as expected. This shows that my tests can detect errors.

2. Deployment

I ran npm install -g firebase-tools, firebase login, and then npm run deploy, which runs npm run build and firebase deploy. My live URL is https://campuseats-2419671.web.app/. firebase.json has public set to dist and a rewrite that sends every path to /index.html, and it also publishes firestore.rules. THere was no problem.

3. One thing I would change

I would store each user's preferred category in Firestore, in their users/{uid} document, instead of in localStorage under the key ce-category-<uid>. In Week 5 localStorage was the simplest choice and it worked, but it only remembers the choice on one browser. If I log in on my phone, the choice is not there. A user document already exists since Week 7, so the choice could follow the account to every device, and the rules would let only that user read and write it. The cost is one extra read and a rule to allow updating that field, which I now know how to do.