#!/usr/bin/env node

const Scanner = require('../src/core/scanner');

// Grab folder paths from the terminal command, default to current folder
const targetDirs = process.argv.slice(2).length ? process.argv.slice(2) : ['.'];

console.log('📦 Starting AI Context Bundler...\n');

const bundler = new Scanner();

// Run the scanner on every folder provided
targetDirs.forEach(dir => bundler.scan(dir));

// Save the final markdown file
bundler.save();
