const {testLogin} = require('../../js-tests/commands/login')

export async function artilleryScript(page) {
    await testLogin(page); 
}