# Syarah Organizational Hierarchy

> **Last Updated**: April 29, 2026

---

## Company-Level Overview

```
Syarah
├── 1. Product Management
│   ├── Rizik — Shopping Experience + Syarah Ops
│   ├── Awad — Shopping Experience + Content
│   ├── Lina — Leads & Orders
│   ├── Johary — ERP (Purchasing, Warehouse, Workshop, Logistics, Returns)
│   └── Marwa — Individual Sourcing
│
├── 2. Sales
│   ├── Abu Rayyan — New Cars (Cash & Finance) + New Car Dealer Sourcing
│   ├── Ibrahim Khadra — Used Cars (Cash)
│   └── Abu Shafi — Used Cars (Finance)
│
├── 3. Marketing
│   └── Ayman
│
├── 4. SEO
│   └── Yousef Masaeed
│
├── 5. Content
│   └── Ahmad Rabei
│       ├── Inspection Team — Ahmad Kassas
│       └── Photography Team — Motaz Gendy
│
├── 6. Workshop
│   └── Ahmad Zahran
│
├── 7. Logistics
│
├── 8. Purchasing
│   └── Fadi Tellawi (Individual + Fleet)
│
├── 9. Warehouse
│
├── 10. Accounting & Finance
│    └── Murad Khan
│
└── 11. Customer Service
     └── Taimour
```

---

## Product Management → Engineering Squads

```
Product Management
│
├── Rizik (PM)
│   ├── SE Squad — Shopping Experience
│   │   └── Team Lead: Ahmad Marzouq
│   │       ├── Backend: hasan.ogdeh, Ruba Khalil, Khaled Alkhaldi
│   │       ├── Frontend: Mays Aburabie, Ibrahim Banat
│   │       ├── Mobile: Hazem Afaneh, Yousef Abu Fadda (shared)
│   │       ├── Fullstack: Mounis Fayad
│   │       └── QA: Sarah Almaaitah (Lead), Rahaf, Sabaa, Farah
│   │
│   └── CP Squad — Content Production (Syarah Ops) [shared with Awad]
│       └── Team Lead: Ehab AL-amawi
│           ├── Backend: Yousef Yahya, Omar Hamdan
│           ├── Frontend: Maram Mustafa
│           ├── Mobile: Yousef Abu Fadda (shared), Naimul Kabir, Kazimi
│           └── QA: Abdelhamid Musallam, Mohammad.tbaileh
│
├── Awad (PM)
│   ├── SE Squad — Shopping Experience [shared with Rizik]
│   └── CP Squad — Content Production [shared with Rizik]
│
├── Lina (PM)
│   └── LO Squad — Leads & Orders
│       └── Team Lead: Abdallah Al-Sayed
│           ├── Backend: Mohammad Yacoub, Abdalkareem Hourani, Hamza Abu Qwaider
│           └── QA: Abdalaziz
│
├── Johary (PM)
│   └── ERP Squad — ERP Team 1
│       └── Team Lead: Loubna Abu Hasna
│           ├── Backend: Eman.ayoub, Saleem Albursan
│           ├── Mobile: Ayham Al Mazari (cross-function)
│           └── QA: Shorouq
│
└── Marwa (PM)
    └── ERP_IR Squad — Individual Requests
        └── Team Lead: Vacant
            ├── Backend: Munes Bani Fawaz, Ahmed Khalil
            └── QA: Issa
```

---

## Sales Department

```
Sales
│
├── Abu Rayyan — New Cars (Cash & Finance)
│   ├── New car cash orders
│   ├── New car finance orders
│   ├── Dealer sourcing (identifies which dealers have target cars)
│   └── Requests photography from Content team to increase listings
│
├── Ibrahim Khadra — Used Cars (Cash)
│   └── Used car cash orders
│
└── Abu Shafi — Used Cars (Finance)
    └── Used car finance applications & bank coordination
```

---

## Content Department

```
Content — Ahmad Rabei
│
├── Content Moderation (Ahmad Rabei directly)
│   ├── Review pending inventory in Ta7akum
│   ├── Approve / reject / delete car posts
│   ├── VIN validation & specs template verification
│   ├── Image review vs guidance tags
│   ├── 360° photography & video approval
│   └── Create specs templates for missing configurations
│
├── Inspection Team — Ahmad Kassas
│   ├── Inspectors (Syarah Ops mobile app)
│   ├── Structured car inspections at seller/dealer locations
│   ├── Damage documentation with severity ratings
│   ├── Customer calls via Ziwo (number-masked)
│   └── Assigned by branch/city/team in Ta7akum
│
└── Photography Team — Motaz Gendy
    ├── Photographers (Syarah Ops mobile app)
    ├── Vehicle photography (exterior, interior, engine)
    ├── 360° exterior spin capture
    ├── Video walkthroughs
    └── Tasks from ERP (owned cars) or Ta7akum sourcing (catalog)
```

---

## Platform Ownership Map

```
Syarah.com / KMP Mobile App / Mazad
└── PM: Rizik + Awad → SE Squad

Ta7akum (Content modules)
└── PM: Awad + Rizik → CP Squad

Ta7akum (Orders & Leads modules)
└── PM: Lina → LO Squad

Syarah Ops Mobile App
└── PM: Rizik → CP Squad

Content Dashboard
└── PM: Awad / Rizik → CP Squad

ERPNext (Operations)
└── PM: Johary → ERP Squad

ERPNext (Individual Sourcing)
└── PM: Marwa → ERP_IR Squad
```

---

## Cross-Team Shared Resources

| Person | Primary Team | Also Serves | Role |
|--------|-------------|-------------|------|
| Yousef Abu Fadda | CP | SE | Mobile Team Lead (shared across both squads) |
| Ayham Al Mazari | Mobile | ERP | Mobile engineer assigned to ERP board |
| Mohammed Sallam | SE | All | QA Manager (oversight across squads) |

---

## External Partners

```
External Partners (not Syarah employees)
│
├── Moaqib (معقب)
│   ├── Portal: Moaqib Portal
│   ├── Works with: LO Team, Sales, Purchasing
│   └── Role: Vehicle ownership transfers at traffic departments
│
└── Dealers
    ├── Portal: Dealer Portal
    ├── Works with: Purchasing, Sales (Abu Rayyan)
    └── Role: Consign or sell inventory through Syarah
```
