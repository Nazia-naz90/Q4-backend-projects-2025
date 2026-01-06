const ChatRoom = require('./chatroom');

const studyRoom = new ChatRoom("Study Group");

studyRoom.on("message",(userName)=>{
      console.log(`Hi! 🙋‍♀️ I am ${userName} from message event.`)
})


studyRoom.join("Nazia Naz")