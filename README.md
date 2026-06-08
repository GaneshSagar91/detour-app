# Detour API

# File structure

.
│
├── src/
│ │
│ ├── app.js
│ ├── server.js
│ │
│ ├── config/
│ │ ├── database.js
│ │ ├── logger.js
│ │ └── env.js
│ │
│ ├── routes/
│ │ ├── user.routes.js
│ │ ├── auth.routes.js
│ │ └── index.js
│ │
│ ├── controllers/
│ │ ├── user.controller.js
│ │ └── auth.controller.js
│ │
│ ├── services/
│ │ ├── user.service.js
│ │ └── auth.service.js
│ │
│ ├── repositories/
│ │ ├── user.repository.js
│ │ └── auth.repository.js
│ │
│ ├── models/
│ │ └── user.model.js
│ │
│ ├── middlewares/
│ │ ├── auth.middleware.js
│ │ ├── error.middleware.js
│ │ └── logger.middleware.js
│ │
│ ├── validators/
│ │ ├── user.validator.js
│ │ └── auth.validator.js
│ │
│ ├── utils/
│ │ ├── ApiError.js
│ │ ├── ApiResponse.js
│ │ └── constants.js
│ │
│ └── tests/
│ ├── unit/
│ └── integration/
│
├── .env
├── package.json
└── Dockerfile
