# Pujavadhi Backend — API Reference

**Base URL:** `https://pujavadhi-backend.onrender.com`

---

## Health Check

### Ping
```
GET /ping
```
Use this to check if the server is running.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2026-12-07T10:00:00.000Z"
}
```

---

## Stripe Payments

### Create Payment Intent
```
POST /api/stripe/create-payment-intent
Content-Type: application/json
```

**Body:**
```json
{
  "amount": 1000,
  "currency": "inr",
  "metadata": {
    "serviceName": "Ganesh Puja",
    "userId": "user_123",
    "bookingId": "booking_456"
  }
}
```

| Field | Type | Required | Description |
|---|---|---|---|
| `amount` | number | ✅ | Amount in smallest unit (paise for INR, cents for USD) |
| `currency` | string | ✅ | Lowercase ISO 4217 code e.g. `inr`, `usd` |
| `metadata` | object | ❌ | Any key-value pairs you want to attach |

**Response `201`:**
```json
{
  "clientSecret": "pi_xxx_secret_xxx",
  "id": "pi_xxx"
}
```
> Frontend uses `clientSecret` with the Stripe SDK to complete the payment.

---

### Confirm Payment
```
POST /api/stripe/confirm-payment
Content-Type: application/json
```

**Body:**
```json
{
  "paymentIntentId": "pi_xxx",
  "paymentMethodId": "pm_xxx"
}
```

**Response `200`:**
```json
{
  "status": "succeeded"
}
```

---

### Get Payment Intent
```
GET /api/stripe/payment-intent/:id
```

**Example:**
```
GET /api/stripe/payment-intent/pi_xxx
```

**Response `200`:** Full Stripe PaymentIntent object.

---

### Refund
```
POST /api/stripe/refund
Content-Type: application/json
```

**Body:**
```json
{
  "paymentIntentId": "pi_xxx",
  "amount": 500
}
```

| Field | Type | Required | Description |
|---|---|---|---|
| `paymentIntentId` | string | ✅ | The PaymentIntent ID to refund |
| `amount` | number | ❌ | Partial refund amount; omit for full refund |

**Response `200`:**
```json
{
  "refundId": "re_xxx",
  "status": "succeeded"
}
```

---

### Webhook (Stripe only — do not call from frontend)
```
POST /api/stripe/webhook
```
This endpoint is called automatically by Stripe. Do not call it from the frontend.

Listens for:
- `payment_intent.succeeded`
- `payment_intent.payment_failed`

---

## Error Responses

All endpoints return errors in this format:

```json
{
  "error": "error message here",
  "code": "stripe_error_code"
}
```

| Status | Meaning |
|---|---|
| `400` | Bad request / missing fields / Stripe error |
| `500` | Internal server error |
