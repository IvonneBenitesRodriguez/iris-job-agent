const { findSensitiveData } = require('./sensitive-data');

const input = require('fs').readFileSync(0, 'utf8');

const data = JSON.parse(input);

const text = data.tool_input.content || data.tool_input.new_string || data.tool_input.command || '';

const found = findSensitiveData(text);

if(found.length > 0){
    console.error('Blocked: sensitive data found (' + found.join(',') + ')');
    process.exit(2);
}
process.exit(0);
