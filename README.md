# 💸 Payment Service (Node.js + MySQL + Docker)

Sistema de transferencias de dinero desarrollado con **Node.js**, **MySQL** y **Docker**, aplicando **Arquitectura Hexagonal**, manejo de **transacciones (Unit of Work)** y buenas prácticas de sistemas financieros.

---

## 🚀 Features

* ✅ Creación de usuarios
* ✅ Transferencia de dinero entre usuarios
* ✅ Manejo de transacciones (ACID)
* ✅ Prevención de saldo negativo
* ✅ Arquitectura Hexagonal (Ports & Adapters)
* ✅ Dockerizado (Dockerfile + docker-compose)
* ✅ Manejo correcto de dinero (sin errores de precisión)

---

## 🧠 Conceptos aplicados

* Arquitectura Hexagonal
* Unit of Work Pattern
* Repository Pattern
* Separación de responsabilidades
* Manejo de errores transaccionales
* Conversión segura de dinero (DECIMAL ↔ centavos)

---

## 🏗️ Estructura del proyecto

```
src/
│
├── domain/
│   ├── entities/
│   │   ├── User.ts
│   │   └── Transaction.ts
│   ├── repositories/
│   │   ├── UserRepository.ts
│   │   └── TransactionRepository.ts
│
├── application/
│   ├── use-cases/
│   │   ├── CreateUserUseCase.ts
│   │   └── TransferMoneyUseCase.ts
│   ├── interfaces/
│   │   └── UnitOfWork.ts
│
├── infrastructure/
│   ├── database/
│   │   ├── connection.ts
│   │   └── MySQLUnitOfWork.ts
│   ├── repositories/
│   │   ├── MySQLUserRepository.ts
│   │   └── MySQLTransactionRepository.ts
│
├── interfaces/
│   ├── http/
│   │   ├── controllers/
│   │   ├── routes/
│   │   └── validators/
│
└── app.ts
```

---

## 🐳 Docker

### 📦 Levantar el proyecto

```bash
docker-compose up --build
```

---

### 📌 Servicios

* `app` → Node.js API
* `mysql` → Base de datos MySQL

---

## ⚙️ Variables de entorno

Crear archivo `.env`:

```env
DB_HOST=mysql
DB_USER=root
DB_PASSWORD=root
DB_NAME=payments_db
DB_PORT=3306

PORT=4000
```

---

## 🗄️ Base de datos

### Tabla `user`

```sql
CREATE TABLE user (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) NOT NULL,
  balance DECIMAL(10,2) NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

### Tabla `transaction`

```sql
CREATE TABLE transaction (
  id INT AUTO_INCREMENT PRIMARY KEY,
  from_user_id INT,
  to_user_id INT,
  amount DECIMAL(10,2),
  status_id INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## 💰 Manejo de dinero (IMPORTANTE)

El sistema evita errores de precisión de JavaScript:

* En DB → `DECIMAL(10,2)`
* En backend → **centavos (enteros)**

### 🔄 Conversión

| Capa    | Valor |
| ------- | ----- |
| DB      | 90.01 |
| Backend | 9001  |

---

## 🔁 Transacciones (Unit of Work)

Todas las transferencias:

* Se ejecutan dentro de una transacción
* Garantizan atomicidad
* Hacen rollback ante errores

---

## 📡 Endpoints

### ➕ Crear usuario

```http
POST /users
```

Body:

```json
{
  "email": "test@mail.com"
}
```

---

### 💸 Transferir dinero

```http
POST /transactions
```

Body:

```json
{
  "fromUserId": 1,
  "toUserId": 2,
  "amount": 1
}
```

---

## 🧪 Health Check

```http
GET /health
```

---

## ⚠️ Problemas evitados

* ❌ Errores de precisión (`0.1 + 0.2`)
* ❌ Concatenación de strings desde MySQL
* ❌ Inconsistencia de datos
* ❌ Transacciones parciales

---

## 🚀 Futuras mejoras

* Idempotencia (evitar transferencias duplicadas)
* Redis (cache / colas)
* Autenticación JWT
* Logs y auditoría
* Tests (TDD)

---

## 👨‍💻 Autor

Pablo Vivas
