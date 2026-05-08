# Auth Flow

> **URLs**: `/user/signup`, `/user/login`  
> **What the customer sees**: **OTP-based authentication** — no passwords, just enter your phone number and verify.

---

## Login/Signup Flow

```
Customer clicks "Login" or any auth-required action
    │
    ▼
Auth popup appears (or full page: /user/signup)
    │  Enter phone number (05XXXXXXXX)
    ▼
OTP sent via SMS
    │  6-digit code
    ▼
Enter OTP → Verified
    │
    ├── Existing user → Logged in, returned to previous page
    └── New user → Account created automatically, logged in
```

---

## Key Design Decisions

| Decision | Implementation |
|----------|---------------|
| **No passwords** | OTP-only reduces friction (critical for car purchase conversion) |
| **Popup vs. page** | Auth popup for quick actions, full page for direct signup |
| **Return URL** | After login, customer returns to wherever they were (`returnTo` parameter) |
| **Session management** | `AuthContext` provides `isLoggedIn`, `user` state globally |

---

## Consent Modal

When required, a **consent modal** (`ConsentModal`) appears:
- Terms & conditions agreement
- Privacy policy consent
- Marketing communication opt-in

---

## Webview Support

Auth pages support webview (`webViewSupported: true`) — the mobile app can open login inside the app.

---

## Admin Connection

| Admin Setting | Auth Effect |
|--------------|------------|
| Dashboard Admins → Customers | → User records and blocking |
| Site Settings → Content → Terms and Conditions | → Terms shown in consent modal |
| Site Settings → Content → Signup/Login Banner | → Banner displayed on auth pages |

---

> **Parent**: [← Account](../README.md)
