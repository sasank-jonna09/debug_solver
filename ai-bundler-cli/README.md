# AI Bundler CLI

**AI Bundler** is a lightweight, command-line tool designed to bundle your codebase context into a single Markdown file (`_ai_context.md`). This makes it incredibly easy to share your project context with Large Language Models (LLMs) like ChatGPT, Claude, or Gemini.

## Features

- Scans specific directories or your entire project.
- Automatically ignores common build and dependency folders (`node_modules`, `.git`, `dist`, `build`, `.next`).
- Bundles only relevant source code files (`.js`, `.ts`, `.jsx`, `.tsx`, `.json`, `.css`, `.md`).
- Generates a neat, formatted Markdown file ready to be copy-pasted or uploaded to an AI.

## Installation

### Install from Source
To use the `bundler` command anywhere on your system, you can link it globally. First, navigate to the root folder of this project in your terminal:

```bash
npm link
```
*(Note: You might need to run `npm install` first if you have dependencies to install in the future).*

Alternatively, you can install it globally from the local directory:
```bash
npm install -g .
```

## Usage

Once installed or linked, you can run the `bundler` command in your terminal from any project directory you want to scan.

```bash
# Bundle the current directory (default)
bundler

# Bundle specific directories
bundler ./src ./components
```

### Output
The CLI will generate an `_ai_context.md` file in the directory where you ran the command. This file will contain all the selected code blocks, formatted nicely with Markdown, ready to be provided to an AI assistant.

## Configuration

The default configuration is defined in `src/config/settings.js`. By default:
- **Ignored Directories**: `node_modules`, `.git`, `dist`, `build`, `.next`
- **Allowed Extensions**: `.js`, `.ts`, `.jsx`, `.tsx`, `.json`, `.css`, `.md`
- **Output File Name**: `_ai_context.md`
