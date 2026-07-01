\# Polyglot Data Export Engine



A containerized high-performance data export system built using \*\*Node.js, PostgreSQL, and Docker\*\*.  

It supports exporting large datasets efficiently using \*\*streaming-based processing\*\* to avoid memory overload.



\---



\## 🚀 Features



\- Export data in multiple formats:

&#x20; - CSV

&#x20; - JSON (streaming)

&#x20; - XML (streaming)

&#x20; - Parquet (streaming)

\- PostgreSQL integration with seeded large dataset (1M+ rows)

\- Streaming-based architecture for memory efficiency

\- Job-based export system with unique export IDs

\- Dockerized setup for one-command execution

\- REST API for triggering and downloading exports



\---



\## 🏗️ Architecture



Client → Express API → Controller → Export Service → PostgreSQL → Stream Response



\- API layer handles requests

\- Controller manages job lifecycle

\- Services handle format-specific exports

\- PostgreSQL streams data using `pg-query-stream`



\---



\## 📁 Project Structure

│   .env.example

│   .gitignore

│   data.csv

│   data.json

│   data.parquet

│   data.xml

│   docker-compose.yml

│   Dockerfile

│   README.md

│

└───source\_code

&#x20;   │   app.js

&#x20;   │   init-db.sh

&#x20;   │   package-lock.json

&#x20;   │   package.json

&#x20;   │

&#x20;   ├───controllers

&#x20;   │       exportController.js

&#x20;   │

&#x20;   ├───routes

&#x20;   │       exportRoutes.js

&#x20;   │

&#x20;   └───services

&#x20;           benchmarkService.js

&#x20;           csvExporter.js

&#x20;           jobStore.js

&#x20;           jsonExporter.js

&#x20;           mapper.js

&#x20;           parquetExporter.js

&#x20;           xmlExporter.js



\---



\## ⚙️ Setup Instructions



\### 1. Clone repository



```bash

git clone https://github.com/<your-username>/polyglot-data-export-engine.git

cd polyglot-data-export-engine

```

2\. Start with Docker



```bash

docker compose up --build

```

3\. Stop containers

```bash

docker compose down -v

```



\## 🌐 Server Info



\### API runs at:

```bash

http://localhost:8080

```



\### 📡 API Endpoints



\## 1. Create Export Job

POST /exports

Content-Type: application/json

Request

```bash

{

&#x20; "format": "json"

}

```

Response

```bash

{

&#x20; "exportId": "uuid",

&#x20; "status": "pending"

}

```



\## 2. Download Export File

```bash

GET /exports/:id/download

```

Example

```bash

curl http://localhost:8080/exports/<exportId>/download -o output.json

```



\### 📦 Supported Formats

Format	Status

CSV	✅ Completed

JSON	✅ Streaming

XML	✅ Streaming

Parquet	✅ Streaming



\### 🐘 Database Details

PostgreSQL container (Dockerized)

Auto-initialized on startup

Seed data: \~1,000,000 rows

Table used: records



\### 🐳 Docker Services

App Service

Node.js + Express API

Runs on port 8080

DB Service

PostgreSQL 13

Auto-seeded on startup



\### 🔧 Key Design Highlights

Streaming-based export (no full memory load)

Modular exporter architecture

Format-based service selection

Job-based export workflow

Containerized microservice design



\### ⚠️ Known Limitations

Job store is in-memory (resets on restart)

Can be upgraded to Redis for persistence

No authentication layer currently implemented



\### 🚀 Future Improvements

Redis-based job persistence

Background worker queue (BullMQ)

Progress tracking (0–100%)

React dashboard for monitoring exports

Cloud storage (AWS S3) for file downloads



\###🛠️ Tech Stack

Node.js

Express.js

PostgreSQL

pg-query-stream

parquetjs-lite

Docker \& Docker Compose

