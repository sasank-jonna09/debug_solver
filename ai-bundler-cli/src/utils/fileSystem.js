const fs = require('fs');

module.exports = {
    safeReadFile: (filePath) => {
        try {
            return fs.readFileSync(filePath, 'utf-8');
        } catch (err) {
            console.error(` ❌ Failed to read: ${filePath}`);
            return null;
        }
    },
    safeWriteFile: (filePath, data) => {
        fs.writeFileSync(filePath, data);
    }
};
