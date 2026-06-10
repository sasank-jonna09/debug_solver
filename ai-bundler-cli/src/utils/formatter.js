module.exports = {
    createHeader: () => 'System Prompt: Analyze the following codebase context.\n\n',
    formatCodeBlock: (filePath, content, ext) => {
        const cleanExt = ext.replace('.', '');
        return `### File: ${filePath}\n\`\`\`${cleanExt}\n${content}\n\`\`\`\n\n`;
    }
};
