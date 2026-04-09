---
description: Read this file to understand how to fetch data for the project.
---

# Data Fetching Instructions

This document outlines the best practices and guidelines for fetching data in our project. Follow these guidelines to ensure consistency, performance, and maintainability across the codebase.

## 1. Use Server components for Data Fetching

In next.js, it's recommended to use Server components for data fetching whenever possible. NEVER use client components for data fetching. This allows you to fetch data on the server side, which can improve performance and SEO.

## 2. Data Fetching Methods

ALWAYS use helpers functions in the /data directory to fetch data. This promotes code reusability and separation of concerns.
NEVER fetch data directly in your components.

ALL helper functions in the /data directory should use Drizzle ORM for database interactions. This ensures a consistent and efficient way to interact with the database.
