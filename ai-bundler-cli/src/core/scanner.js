const fs = require('fs');
const path = require('path');
const SETTINGS = require('../config/settings');
const Formatter = require('../utils/formatter');
const FileSystem = require('../utils/fileSystem');

class Scanner {
    constructor() {
        this.buffer = Formatter.createHeader();
        this.fileCount = 0;
    }

    scan(currentPath) {
        if (!fs.existsSync(currentPath)) {
            console.log(`⚠️  Path not found: ${currentPath}`);
            return;
        }

        const stat = fs.statSync(currentPath);
        if (!stat.isDirectory()) {
            const ext = path.extname(currentPath);
            if (SETTINGS.ALLOWED_EXTENSIONS.includes(ext)) {
                const content = FileSystem.safeReadFile(currentPath);
                if (content) {
                    this.buffer += Formatter.formatCodeBlock(currentPath, content, ext);
                    this.fileCount++;
                    console.log(` ✅ Bundled: ${currentPath}`);
                }
            }
            return;
        }

        const items = fs.readdirSync(currentPath);

        for (const item of items) {
            const fullPath = path.join(currentPath, item);
            const stat = fs.statSync(fullPath);

            if (stat.isDirectory()) {
                if (!SETTINGS.IGNORE_DIRS.includes(item)) {
                    this.scan(fullPath); // Recursion!
                }
            } else {
                const ext = path.extname(item);
                if (SETTINGS.ALLOWED_EXTENSIONS.includes(ext)) {
                    const content = FileSystem.safeReadFile(fullPath);
                    if (content) {
                        this.buffer += Formatter.formatCodeBlock(fullPath, content, ext);
                        this.fileCount++;
                        console.log(` ✅ Bundled: ${fullPath}`);
                    }
                }
            }
        }
    }

    save() {
        if (this.fileCount > 0) {
            FileSystem.safeWriteFile(SETTINGS.OUTPUT_FILE, this.buffer);
            console.log(`\n🎉 Success! Bundled ${this.fileCount} files into ${SETTINGS.OUTPUT_FILE}`);
        } else {
            console.log('\n🤷 No valid code files found.');
        }
    }
}

module.exports = Scanner;
