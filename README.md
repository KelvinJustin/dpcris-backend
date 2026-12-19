
# DPCRIS Backend

**Digital Postal and Courier Regulatory Information System**

Backend services and APIs for a unified national platform supporting postal and courier operations, regulatory compliance, parcel tracking, revenue assurance and operator oversight in Malawi.

## Overview

DPCRIS is designed to provide a centralised regulatory and operational platform connecting courier operators with the Malawi Communications Regulatory Authority (MACRA).

The backend follows a modular monolith architecture, with domain-oriented modules and clearly defined service boundaries.

## Technology Stack

- NestJS
- TypeScript
- PostgreSQL
- Prisma ORM
- REST APIs

## Core Functional Areas

- Operator and tenant management
- Parcel registration and tracking
- Offline event synchronisation
- Licensing and regulatory compliance
- Tariff management and revenue assurance
- Courier system integrations
- Notifications and customer complaints
- Regulatory analytics and reporting
- Audit trails and access control

## Project Structure

```text
src/
├── common/
├── config/
├── database/
├── auth/
├── tenants/
├── operators/
├── parcels/
├── tracking/
├── slas/
├── licensing/
├── fees/
├── tariffs/
├── revenue-assurance/
├── compliance-risk/
├── complaints/
├── satisfaction/
├── events/
├── notifications/
├── integrations/
└── analytical-reporting/
```

## Getting Started

### Prerequisites

- Node.js
- npm
- PostgreSQL

### Installation

```bash
npm install
```

### Environment Configuration

Create a `.env` file in the project root and configure the required environment variables.

Refer to `.env.example` for the expected configuration.

### Database

Configure your PostgreSQL connection and Prisma environment before running database commands.

### Running the Application

```bash
# Development
npm run start

# Watch mode
npm run start:dev

# Production
npm run start:prod
```

## Testing

```bash
# Unit tests
npm run test

# End-to-end tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## Development Status

Under active development.

## Disclaimer

Developed as part of a proposed implementation for the MACRA Digital Innovation Challenge. Intellectual property and licensing arrangements are subject to the applicable competition terms.
