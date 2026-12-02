# MongoDB data design

Database name: `nike_sport`

The four collections are `users`, `products`, `orders`, and `feedback`. Mongoose creates these collections from the model files in `src/models`.

## 1. users

| Field | Type | Rules |
|---|---|---|
| name | String | Required, 2–80 characters, trimmed |
| email | String | Required, unique, lowercase |
| passwordHash | String | Required; bcrypt hash only, never plain text |
| role | String | `customer` or `admin`; defaults to `customer` |
| createdAt / updatedAt | Date | Automatic timestamps |

## 2. products

| Field | Type | Rules |
|---|---|---|
| name | String | Required, maximum 120 characters |
| category | String | Required; `shirts`, `shoes`, or `caps` |
| description | String | Required, maximum 1000 characters |
| price | Number | Required, minimum 1; PKR |
| image | String | Required; image URL |
| stock | Number | Defaults to 0, minimum 0 |
| isActive | Boolean | Defaults to true |
| createdAt / updatedAt | Date | Automatic timestamps |

## 3. orders

| Field | Type | Rules |
|---|---|---|
| user | ObjectId | Required reference to `users` |
| items.product | ObjectId | Required reference to `products` |
| items.name | String | Product name snapshot at purchase |
| items.quantity | Number | Required, minimum 1 |
| items.unitPrice | Number | Required, minimum 0; price snapshot |
| total | Number | Required, minimum 0; PKR |
| status | String | Pending, Processing, Shipped, Delivered, Cancelled |
| shippingAddress | String | Required |
| createdAt / updatedAt | Date | Automatic timestamps |

## 4. feedback

| Field | Type | Rules |
|---|---|---|
| name | String | Required, trimmed |
| email | String | Required, lowercase, trimmed |
| rating | String | Excellent, Good, Okay, Needs improvement |
| message | String | Required, maximum 2000 characters |
| createdAt / updatedAt | Date | Automatic timestamps |

## Relationships

- One user can create many orders: `orders.user` references `users._id`.
- One order contains multiple items.
- Each order item references a product through `items.product`; name and unit price are stored as snapshots.
- Feedback is independent and stores the submitter's contact details.

## Queries to test in MongoDB Compass / mongosh

```js
// Products in a category, cheapest first
db.products.find({ category: "shoes", isActive: true }).sort({ price: 1 })

// Search products by name
db.products.find({ name: /runner/i, isActive: true })

// Orders belonging to one user (replace with actual ObjectId)
db.orders.find({ user: ObjectId("REPLACE_WITH_USER_ID") }).sort({ createdAt: -1 })

// Pending orders
db.orders.find({ status: "Pending" })

// Products with low stock
db.products.find({ stock: { $lte: 10 } })

// Latest feedback
db.feedback.find().sort({ createdAt: -1 }).limit(10)

// Count documents in each collection
db.users.countDocuments()
db.products.countDocuments()
db.orders.countDocuments()
db.feedback.countDocuments()
```

## Compass submission screenshots

After running `npm run seed`, open the `nike_sport` database in MongoDB Compass and capture:
1. The database overview showing all four collections.
2. `users` documents (hide passwordHash in any screenshots shared publicly).
3. `products` documents showing category, price and stock.
4. `orders` documents showing user, items, total and status.
5. `feedback` documents showing rating and message.

Do not include credentials, Atlas connection strings or real personal information in screenshots.
