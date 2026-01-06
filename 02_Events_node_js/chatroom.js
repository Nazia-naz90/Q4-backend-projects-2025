const eventEmitter = require('events');

class ChatRoom extends eventEmitter{
    constructor(name){
        super();
        this.name = name;
    }
    join(userName){
        console.log(`Welcome to Chat Room: Hi! 👋 ${userName}`);
        this.emit("message", userName);
    }
}

module.exports = ChatRoom;