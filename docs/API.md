# Product Catalog API Documentation

**Base URL:** `http://localhost:8080`

**API Prefix:** `/api/products`

All JSON requests should use the `Content-Type: application/json` header where applicable.

## Product Schema

| Field | Type | Requirements |
|---|---|---|
| id | Integer | Auto-generated |
| name | String | Required, maximum 100 characters |
| description | String | Required, maximum 250 characters |
| price | Number | Positive, up to 2 decimal places |
| available | Boolean | Required |
| category | String | Required enum value |

Supported categories:

- `UNKNOWN`
- `CLOTHS`
- `FOOD`
- `HOUSEWARES`
- `AUTOMOTIVE`
- `TOOLS`

## 1. Health Check

**GET** `/api/products/health`

Example response:

```json
{
  "status": 200,
  "message": "OK"
}
```

## 2. Create a Product

**POST** `/api/products`

Request:

```json
{
  "name": "Claw Hammer",
  "description": "A durable claw hammer",
  "price": 34.95,
  "available": true,
  "category": "TOOLS"
}
```

Success: `201 Created`

Returns the created product, including its generated ID. A `Location` header points to the new product resource.

Possible errors:

- `400 Bad Request` — invalid product data or creation error.
- `415 Unsupported Media Type` — incorrect or missing content type.

## 3. List Products

**GET** `/api/products`

Optional query parameters:

| Parameter | Example | Description |
|---|---|---|
| name | `?name=hammer` | Partial product-name match |
| category | `?category=TOOLS` | Exact category filter |
| availability | `?availability=true` | Availability filter |
| available | `?available=false` | Alias for availability |

Examples:

```http
GET /api/products
GET /api/products?name=hammer
GET /api/products?category=TOOLS
GET /api/products?available=true
GET /api/products?name=hammer&category=TOOLS
```

Success: `200 OK`

Returns a JSON array of matching products. No matches produce an empty array.

Possible errors:

- `400 Bad Request` — invalid availability value.
- `500 Internal Server Error` — unexpected server error.

## 4. Retrieve a Product

**GET** `/api/products/:id`

Example:

```http
GET /api/products/1
```

Success: `200 OK`

Returns the matching product.

Not found: `404 Not Found`

```json
{
  "error": "Not Found"
}
```

## 5. Update a Product

**PUT** `/api/products/:id`

Example:

```http
PUT /api/products/1
Content-Type: application/json
```

Request:

```json
{
  "name": "Professional Claw Hammer",
  "description": "Updated hammer description",
  "price": 39.50,
  "available": true,
  "category": "TOOLS"
}
```

Success: `200 OK`

Returns the updated product.

Possible errors:

- `400 Bad Request` — Sequelize validation error.
- `404 Not Found` — product does not exist.
- `500 Internal Server Error` — unexpected server error.

## 6. Delete a Product

**DELETE** `/api/products/:id`

Example:

```http
DELETE /api/products/1
```

Success: `204 No Content`

No response body is returned.

Not found: `404 Not Found`

```json
{
  "error": "Not Found"
}
```

## cURL Examples

Create:

```bash
curl -X POST http://localhost:8080/api/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Claw Hammer","description":"A durable claw hammer","price":34.95,"available":true,"category":"TOOLS"}'
```

List products:

```bash
curl "http://localhost:8080/api/products?category=TOOLS&available=true"
```

Retrieve:

```bash
curl http://localhost:8080/api/products/1
```

Update:

```bash
curl -X PUT http://localhost:8080/api/products/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Updated Hammer","description":"Updated description","price":39.50,"available":true,"category":"TOOLS"}'
```

Delete:

```bash
curl -X DELETE http://localhost:8080/api/products/1
```

## Error Handling

The API uses HTTP status codes to communicate outcomes.

| Status | Meaning |
|---|---|
| 200 | Request successful |
| 201 | Resource created |
| 204 | Resource deleted |
| 400 | Invalid request or validation failure |
| 404 | Resource or route not found |
| 415 | Unsupported media type |
| 500 | Internal server error |

Error response properties vary depending on the endpoint and error condition.
