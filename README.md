# Playwright Automation of Personal Portfolio

![Playwright Tests](https://github.com/Mimansh707/playwright-automation/actions/workflows/playwright.yml/badge.svg)

## Overview

This repository contains a **production-grade Playwright automation framework** built using **Page Object Model (POM)** and a **smoke test strategy**, integrated with **GitHub Actions CI**.

The framework validates the availability and core stability of a **live production Next.js application deployed on Vercel**, without exposing any private application source code.

This project is designed to demonstrate **real-world SDET practices**, not tutorial examples.

## Goals of This Project

- Build a **clean, maintainable Playwright framework**
- Follow **Page Object Model (POM) structure**
- Implement **smoke test classification**
- Run tests automatically via **GitHub Actions CI**
- Generate **HTML reports, traces, screenshots, and videos**

## Tech Stack

- **Playwright** (TypeScript)
- **Page Object Model (POM)**
- **GitHub Actions** (CI)
- **Node.js**
- **Vercel (Production environment under test)**

## Continuous Integration (GitHub Actions)

- CI runs automatically on push and pull request
- Only smoke tests run in CI for speed and stability
- Tests execute against a live production URL
- Artifacts are uploaded when available:
    - HTML report
    - Traces
    - Screenshots
    - Videos
